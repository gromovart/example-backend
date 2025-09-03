import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UserService } from './services/user.service';
import { UserController } from './controllers/user.controller';
import { userProviders } from './providers/user.providers';
import { ApiKeyController } from './controllers/api-key.controller';
import { ApiKeyService } from './services/api-key.service';
import { apiKeyProviders } from './providers/api-key.providers';
import { AccessTokenMiddleware } from '../../middlewares/access-token.middleware';

@Module({
  controllers: [UserController, ApiKeyController],
  providers: [UserService, ApiKeyService, ...apiKeyProviders, ...userProviders],
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AccessTokenMiddleware).forRoutes('/user/me');
  }
}
