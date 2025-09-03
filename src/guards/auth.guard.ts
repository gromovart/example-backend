import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { AuthService } from '../domains/auth/services/auth.service';
import { ConfigService } from '@nestjs/config';
import { JWT_SECRET } from '../constants';
import { IncorrectAccessTokenError } from '../shared/ApiErrors/incorrect-access-token';
import { AccessTokenNotProvidedError } from '../shared/ApiErrors/access-token-not-provided.error';

export const PublicRoute = () => SetMetadata('isPublic', true);

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService
  ) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const isPublic = this.reflector.get<boolean>(
      'isPublic',
      context.getHandler()
    );
    if (isPublic) return true;
    const request = context.switchToHttp().getRequest();
    const token = request.headers['access-token'];
    if (!token) {
      throw new AccessTokenNotProvidedError();
    }
    return this.verifyUserToken(token);
  }

  private verifyUserToken(token: string) {
    try {
      AuthService.verifyToken(token, this.configService.get(JWT_SECRET));
      return true;
    } catch (err) {
      throw new IncorrectAccessTokenError();
    }
  }
}
