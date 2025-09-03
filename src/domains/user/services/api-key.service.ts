import { Inject, Injectable } from '@nestjs/common';
import {
  API_KEY_REPOSITORY,
  JWT_SECRET,
  USER_REPOSITORY,
} from '../../../constants';
import { ApiKey, User } from '../../../shared/models';
import { CreateApiKeyDto } from '../dto/create-api-key.dto';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { CreateApiKeyResponseDto } from '../dto/create-api-key-response.dto';
import * as bcrypt from 'bcryptjs';
import { RevokeApiKeyRequestDto } from '../dto/revoke-api-key-request.dto';
import { GetApiKeyRequestDto } from '../dto/get-api-key-request.dto';
import { EntityNotFoundError } from '../../../shared/ApiErrors/entity-not-found.error';
import { UnprocessableEntityError } from '../../../shared/ApiErrors/unprocessable-entity.error';
import { EntityAlreadyExistsError } from '../../../shared/ApiErrors/entity-already-exists.error';

@Injectable()
export class ApiKeyService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: typeof User,
    private readonly configService: ConfigService,
    @Inject(API_KEY_REPOSITORY)
    private readonly apiKeyRepository: typeof ApiKey
  ) {}

  async createNewApiKey({
    userId,
  }: CreateApiKeyDto): Promise<CreateApiKeyResponseDto | unknown> {
    const user = await this.userRepository.findByPk(userId);
    if (!user) {
      throw new EntityNotFoundError();
    }
    if (!user.company_id) {
      throw new UnprocessableEntityError();
    }
    if (user.api_key_id) {
      throw new EntityAlreadyExistsError('Api key');
    }
    const salt = await bcrypt.genSalt(10);

    const apiKey = jwt.sign(
      { data: user.id, addInfo: salt },
      this.configService.get(JWT_SECRET)
    );
    return user.$create('apiKey', { value: apiKey });
  }

  async revokeApiKey({ userId }: RevokeApiKeyRequestDto) {
    const apiKey = await this.apiKeyRepository.findOne({
      include: [
        {
          model: User,
          attributes: ['id'],
          where: {
            id: userId,
          },
        },
      ],
    });
    const apiKeyId = apiKey.id;
    await apiKey.destroy();
    return {
      id: apiKeyId,
    };
  }

  async getApiKeyByUserId({ userId }: GetApiKeyRequestDto) {
    const data = await this.apiKeyRepository.findOne({
      include: [
        {
          model: User,
          where: {
            id: userId,
          },
        },
      ],
    });
    if (!data) {
      throw new EntityNotFoundError();
    }
    return {
      id: data.id,
      value: data.value,
    };
  }
}
