import { Injectable, NestMiddleware, SetMetadata } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JWT_SECRET } from '../constants';
import { AuthService } from '../domains/auth/services/auth.service';
import { IncorrectAccessTokenError } from '../shared/ApiErrors/incorrect-access-token';

@Injectable()
export class AccessTokenMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}
  async use(req: any, res: any, next: () => void) {
    try {
      const accessToken = req.headers['access-token'];
      const adminData = await AuthService.verifyToken(
        accessToken,
        this.configService.get(JWT_SECRET)
      );

      if (!adminData) {
        throw new IncorrectAccessTokenError();
      }

      req.user = { adminId: adminData['data'].id }; // ToDo: else: throw exception invalid access key
      next();
    } catch (err) {
      throw new IncorrectAccessTokenError();
    }
  }
}
