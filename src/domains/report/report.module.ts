import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CheckController } from './controllers/check.controller';
import { RequestService } from './services/request.service';
import { reportProviders } from './providers/report.providers';
import { CbcApiModule } from '../../libs/cbc-api/cbc-api.module';
import { CbcApiService } from '../../libs/cbc-api/cbc-api.service';
import { ReportService } from './services/report.service';
import { RateLimiterModule } from 'nestjs-rate-limiter';
import { DevCheckController } from './controllers/dev-check.controller';
import { TokenController } from './controllers/token.controller';
import { TokenService } from './services/token.service';
import { UserIdMiddleware } from '../../middlewares/user-id.middleware';

@Module({
  imports: [HttpModule, CbcApiModule, RateLimiterModule],
  controllers: [CheckController, DevCheckController, TokenController],
  providers: [
    RequestService,
    ReportService,
    CbcApiService,
    TokenService,
    ...reportProviders,
  ],
})
export class ReportModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserIdMiddleware)
      .forRoutes(CheckController, DevCheckController);
  }
}
