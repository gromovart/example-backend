import { Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ApiKeyService } from '../services/api-key.service';
import { CreateApiKeyDto } from '../dto/create-api-key.dto';
import { CreateApiKeyResponseDto } from '../dto/create-api-key-response.dto';
import { GetApiKeyDto } from '../dto/get-api-key.dto';
import { RevokeApiKeyRequestDto } from '../dto/revoke-api-key-request.dto';
import { GetApiKeyRequestDto } from '../dto/get-api-key-request.dto';

@ApiSecurity('jwt')
@ApiTags('ApiKey')
@Controller('api-key')
export class ApiKeyController {
  constructor(private readonly apiKeyService: ApiKeyService) {}

  @ApiResponse({
    status: 201,
    description: 'The token has been created',
    type: CreateApiKeyResponseDto,
  })
  @ApiResponse({
    status: 409,
    description: 'The User already has an API key!',
  })
  @Post()
  async createAPiKey(@Query() createApiKeyDto: CreateApiKeyDto) {
    return this.apiKeyService.createNewApiKey(createApiKeyDto);
  }

  @Delete()
  async revokeApiKey(@Query() revokeApiKeyDto: RevokeApiKeyRequestDto) {
    return this.apiKeyService.revokeApiKey(revokeApiKeyDto);
  }

  @ApiResponse({
    type: GetApiKeyDto,
    status: 200,
  })
  @ApiResponse({
    status: 404,
    description: 'Api key not found',
  })
  @Get()
  async getApiKeyByUserId(
    @Query() getApiKeyRequestDto: GetApiKeyRequestDto
  ): Promise<GetApiKeyDto> {
    return this.apiKeyService.getApiKeyByUserId(getApiKeyRequestDto);
  }
}
