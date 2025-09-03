import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { AuthService } from '../domains/auth/services/auth.service';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { JWT_SECRET } from '../constants';
import { TokenPyaload } from '../shared/interfaces/token.types';
import { User } from '../shared/models';
import { ERoles } from '../shared/interfaces/role.types';
import { IncorrectAccessTokenError } from '../shared/ApiErrors/incorrect-access-token';

export const AdminRoute = (role: string) => SetMetadata('role', role);

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService
  ) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const role = this.reflector.get<string>('role', context.getHandler());
    if (!role) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const token = request.headers['access-token'];
    return this.verifyUserRole(token, role);
  }

  async verifyUserRole(token: string, role: string) {
    try {
      const tokenPayload: TokenPyaload = <TokenPyaload>(
        AuthService.verifyToken(token, this.configService.get(JWT_SECRET))
      );
      const userId = tokenPayload.data.id;
      const userRecord = await User.findByPk(userId, {
        attributes: ['role'],
      });
      return userRecord.role === ERoles.SUPERADMIN || userRecord.role === role;
    } catch (e) {
      throw new IncorrectAccessTokenError();
    }
  }
}
