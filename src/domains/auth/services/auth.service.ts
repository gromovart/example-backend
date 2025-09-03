import { Inject, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from '../dto/login.dto';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { JWT_SECRET, USER_REPOSITORY } from '../../../constants';
import { User } from '../../../shared/models';
import { JwtPayload } from 'jsonwebtoken';
import { InvalidCredentialsError } from '../../../shared/ApiErrors/invalid-credentials.error';

@Injectable()
export class AuthService {
  private readonly accessTokenExpTime = 60 * 60 * 24 * 7; // 1 week

  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: typeof User,
    private readonly configService: ConfigService
  ) {}

  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  static verifyToken(token: string, secret: string): string | JwtPayload {
    return jwt.verify(token, secret);
  }

  async login(userData: LoginDto): Promise<string | void> {
    const { email, password } = userData;
    const user = await this.userRepository.findOne({ where: { email } });

    if (
      !user ||
      !(await AuthService.verifyHash(password, user.password_hash))
    ) {
      throw new InvalidCredentialsError();
    }

    return this.createUsersToken(user);
  }

  private createUsersToken(user, exp?): string {
    const data = {
      id: user.id,
      email: user.email,
    };

    return jwt.sign(
      {
        exp: exp ?? Math.floor(Date.now() / 1000) + this.accessTokenExpTime,
        data,
      },
      this.configService.get(JWT_SECRET)
    );
  }

  private static async verifyHash(password, passwordHash): Promise<boolean> {
    return bcrypt.compare(password, passwordHash);
  }
}
