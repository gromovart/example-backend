import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { RequestWalletReportParamsDto } from '../dto/request-wallet-report-params.dto';
import { PublicRoute } from '../../../guards/auth.guard';
import { RequestService } from '../services/request.service';
import { ApiKeyGuard } from '../../../guards/api-key.guard';
import { ReportResponseDto } from '../dto/report-response.dto';
import { RateLimit, RateLimiterGuard } from 'nestjs-rate-limiter';
import { UserRequestResponseDto } from '../dto/user-request-response.dto';
import { RequestTxCheckDto } from '../dto/request-tx-check.dto';
import { CheckTxResponseDto } from '../dto/check-tx-response.dto';
import { BatchTxBodyDto } from '../dto/batch-tx-body.dto';
import { Request } from 'express';

@UseGuards(RateLimiterGuard)
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@ApiTags('Check')
@Controller('check')
export class CheckController {
  constructor(private readonly requestService: RequestService) {}

  @RateLimit({
    keyPrefix: 'check-wallet',
    points: 1,
    pointsConsumed: 1,
    duration: 1,
    errorMessage: "You can't use this endpoint more than 1 request per second",
  })
  @PublicRoute()
  @ApiOperation({
    summary: 'Get risk report by wallet address',
    description: `Return risk report. Available networks: \n 
    * BITCOIN \n 
    * BITCOIN_CASH \n 
    * BITCOIN_CV \n 
    * ETHEREUM \n 
    * ETHEREUM_CLASSIC \n 
    * LITECOIN`,
  })
  @ApiResponse({
    type: ReportResponseDto,
    status: 200,
  })
  @ApiBody({ type: RequestWalletReportParamsDto })
  @HttpCode(200)
  @Post('address')
  checkWallet(
    @Body() requestWalletReportQueryParams: RequestWalletReportParamsDto,
    @Headers() headers: string,
    @Req() req: Request
  ): Promise<ReportResponseDto> {
    return this.requestService.checkWallet({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...requestWalletReportQueryParams,
    });
  }

  @ApiOperation({
    summary: 'Get users reports history',
  })
  @ApiResponse({
    type: UserRequestResponseDto,
    isArray: true,
  })
  @PublicRoute()
  @Get('history')
  async getRequestsHistoryByUser(@Req() req: Request) {
    const userId = req['user'].userId;
    return this.requestService.getRequestHistoryByUserId(userId);
  }

  @RateLimit({
    keyPrefix: 'check-wallet',
    points: 1,
    pointsConsumed: 1,
    duration: 1,
    errorMessage: "You can't use this endpoint more than 1 request per second",
  })
  @ApiOperation({
    summary: 'Check transaction risk score',
    description: `Return risk report.\n
    walletAddress - receiver wallet address;\n
    tx - transaction hash;\n
    tokenId - use /token/{network} endpoint for getting available tokens ids (optional);\n
    direction -  withdrawal or deposit (default - withdrawal);\n
    Available networks: \n 
    * BITCOIN \n 
    * BITCOIN_CASH \n 
    * BITCOIN_CV \n 
    * ETHEREUM \n 
    * ETHEREUM_CLASSIC \n 
    * LITECOIN`,
  })
  @ApiResponse({
    type: CheckTxResponseDto,
    status: 200,
  })
  @ApiBody({ type: RequestTxCheckDto })
  @PublicRoute()
  @HttpCode(200)
  @Post('tx')
  async checkTransaction(
    @Body() checkTransactionDto: RequestTxCheckDto,
    @Req() req: Request,
    @Headers() headers
  ) {
    return this.requestService.checkWallet({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...checkTransactionDto,
    });
  }

  @ApiBody({
    type: BatchTxBodyDto,
  })
  @PublicRoute()
  @ApiOperation({
    summary: 'Check pending report',
    description:
      'If you have a report status of "pending", you can use this route to get updated data when it is calculated.',
  })
  @ApiResponse({
    isArray: true,
    type: CheckTxResponseDto,
    status: 200,
  })
  @HttpCode(200)
  @Post('batch')
  async batchTransactions(
    @Body() batchTransactionsDto: BatchTxBodyDto,
    @Headers() headers: string,
    @Req() req: Request
  ) {
    return this.requestService.batchTransactions({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...batchTransactionsDto,
    });
  }
}
