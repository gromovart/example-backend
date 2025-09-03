import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './shared/modules/database/database.module';
import { ConfigModule } from '@nestjs/config';
import { ReportModule } from './domains/report/report.module';
import { UserModule } from './domains/user/user.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { HttpModule } from '@nestjs/axios';
import { AuthModule } from './domains/auth/auth.module';
import { CompanyModule } from './domains/company/company.module';
import { LoggerModule } from './shared/modules/logger';
import { RateLimiterModule, RateLimiterGuard } from 'nestjs-rate-limiter';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`${process.cwd()}/.env`],
    }),
    HttpModule.register({}),
    EventEmitterModule.forRoot(),
    LoggerModule.register(),
    DatabaseModule,
    AuthModule,
    CompanyModule,
    ReportModule,
    UserModule,
    RateLimiterModule.register({
      for: 'Express',
      points: 10,
      pointsConsumed: 1,
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: RateLimiterGuard,
    },
  ],
})
export class AppModule {}
