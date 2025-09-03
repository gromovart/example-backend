import { Module } from '@nestjs/common';
import { userProviders } from '../user/providers/user.providers';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { RateLimiterModule } from 'nestjs-rate-limiter';

@Module({
  imports: [RateLimiterModule],
  controllers: [AuthController],
  providers: [AuthService, ...userProviders],
})
export class AuthModule {}
