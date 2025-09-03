import { CreateUserDto } from '../dto/create-user.dto';
import { Inject, Injectable } from '@nestjs/common';
import { AuthService } from '../../auth/services/auth.service';
import { USER_REPOSITORY } from '../../../constants';
import { ApiKey, Company, User } from '../../../shared/models';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { AddUserToCompanyResponseDto } from '../dto/add-user-to-company-response.dto';
import { CreateTgUserDto } from '../dto/create-tg-user.dto';
import { ERoles } from '../../../shared/interfaces/role.types';
import { EntityAlreadyExistsError } from '../../../shared/ApiErrors/entity-already-exists.error';
import { EntityNotFoundError } from '../../../shared/ApiErrors/entity-not-found.error';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: typeof User
  ) {}

  async create(createUserDto: CreateUserDto | CreateAdminDto): Promise<User> {
    const { password, email, role, companyId, name } = createUserDto;

    const isUserExist = await this.findUserByEmail(email);
    if (isUserExist) {
      const errorMessage = `User with email: ${email}`;
      throw new EntityAlreadyExistsError(errorMessage);
    }
    let passwordHash = null;
    if (password) {
      passwordHash = await AuthService.hashPassword(password);
    }
    const newUser = await this.userRepository.create({
      email,
      name,
      role: role ?? ERoles.USER,
      password_hash: passwordHash,
      company_id: companyId ?? null,
    });
    return this.userRepository.findByPk(newUser.id, {
      include: [
        {
          model: Company,
        },
      ],
    });
  }

  findAll(): Promise<User[] | void> {
    return this.userRepository.findAll({
      attributes: ['id', 'email', 'name', 'role', 'company_id', 'api_key_id'],
      include: [
        {
          model: Company,
          attributes: ['name'],
        },
      ],
    });
  }

  findUserById(id: string): Promise<User> {
    return this.userRepository.findByPk(id, {
      include: {
        model: ApiKey,
        attributes: ['value'],
      },
    });
  }

  findUserByEmail(email: string): Promise<User> {
    return this.userRepository.findOne({
      where: {
        email,
      },
    });
  }

  async addUserToCompany(
    userId,
    companyId
  ): Promise<AddUserToCompanyResponseDto> {
    const user = await this.userRepository.findByPk(userId);
    if (!user) {
      throw new EntityNotFoundError();
    }

    await user.$set('company', companyId);
    return {
      userId,
      companyId,
    };
  }

  remove(id: string): Promise<number> {
    return this.userRepository.destroy({ where: { id } });
  }

  async updateUser(userId, updateUserDto): Promise<User[]> {
    return (
      await this.userRepository.update(updateUserDto, {
        where: {
          id: userId,
        },
        returning: true,
      })
    )[1]; // res -> [numberOfUpdatedRecords, updatedRecords[]]. [1] - array of updated records
  }

  async createTgUser(createTgUserDto: CreateTgUserDto) {
    const { name, tgId, username } = createTgUserDto;
    const isUserExist = await this.userRepository.findOne({
      where: {
        tg_id: createTgUserDto.tgId,
      },
    });
    if (isUserExist) {
      throw new EntityAlreadyExistsError('User');
    }
    return this.userRepository.create(
      {
        name: name,
        tg_id: tgId,
        role: ERoles.USER,
        company: {
          balance: 1,
          name: username,
        },
      },
      {
        include: [
          {
            model: Company,
          },
        ],
        returning: ['id', 'company_id', 'name', 'tg_id', 'role', 'email'],
      }
    );
  }
}
