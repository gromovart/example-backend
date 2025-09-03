import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { ApiKeyGuard } from '../../../guards/api-key.guard';
import { PublicRoute } from '../../../guards/auth.guard';
import { TokenService } from '../services/token.service';
import { GetTokensResponseDto } from '../dto/get-tokens-response.dto';
import { GetTokenRequestParamsDto } from '../dto/get-token-request-params.dto';

@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@ApiTags('Tokens')
@Controller('token')
export class TokenController {
  constructor(private readonly tokenService: TokenService) {}

  @ApiResponse({
    type: GetTokensResponseDto,
  })
  @ApiOperation({
    summary: 'Get available tokens by network',
    description: `Available networks:\n
    * BITCOIN\n
    * ETHEREUM\n
    For other networks - available only default tokens`,
  })
  @PublicRoute()
  @Get(':network')
  getAvailableTokens(@Param() networksParams: GetTokenRequestParamsDto) {
    return this.tokenService.getAvailableTokens(networksParams.network);
  }
}
