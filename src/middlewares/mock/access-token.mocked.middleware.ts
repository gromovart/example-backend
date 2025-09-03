import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class AccessTokenMockedMiddleware implements NestMiddleware {
  async use(req: any, res: any, next: () => void) {
    req.user = {
      adminId: 'mockedId',
    };
    next();
  }
}
