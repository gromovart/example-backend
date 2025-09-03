import { Injectable, NestMiddleware } from '@nestjs/common';
import { ApiKeyNotProvidedError } from '../shared/ApiErrors/api-key-not-provided.error';
import { ApiKey, User } from '../shared/models';

@Injectable()
export class UserIdMiddleware implements NestMiddleware {
  async use(req: any, res: any, next: () => void) {
    const apiKey = req.headers['api-key'];
    const userData = await ApiKey.findOne({
      where: { value: apiKey },
      include: [{ model: User }],
    });

    if (!userData) {
      throw new ApiKeyNotProvidedError();
    }

    req.user = { userId: userData.user.id }; // ToDo: else: throw exception invalid access key
    next();
  }
}
