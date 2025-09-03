import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../dto/login.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PublicRoute } from '../../../guards/auth.guard';
import { RateLimit, RateLimiterGuard } from 'nestjs-rate-limiter';

@UseGuards(RateLimiterGuard)
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @RateLimit({
    keyPrefix: 'check-wallet',
    points: 1,
    pointsConsumed: 1,
    duration: 1,
    errorMessage: "You can't use this endpoint more than 1 request per second",
  })
  @ApiOperation({
    summary: 'ADMIN and SUPERADMIN login',
    description: 'This action will return admin access key',
  })
  @ApiResponse({
    status: 200,
    description: 'Admin access-token',
  })
  @ApiResponse({
    status: 403,
    description: 'Wrong credentials',
  })
  @PublicRoute()
  @Get('login')
  async login(@Query() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
