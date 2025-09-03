import {
  Body,
  Controller,
  Headers,
  HttpCode,
  Post,
  Query,
  Req,
  UseGuards,
  UseInterceptors,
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
import { RequestTxCheckDto } from '../dto/request-tx-check.dto';
import { CheckTxResponseDto } from '../dto/check-tx-response.dto';
import { BatchTxBodyDto } from '../dto/batch-tx-body.dto';
import { Request } from 'express';

// @UseGuards(RateLimiterGuard) Только для проведения нагрузочного тестирования на stage
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@ApiTags('Dev')
@Controller('dev')
export class DevCheckController {
  constructor(private readonly requestService: RequestService) {}

  // @RateLimit({
  //   keyPrefix: 'check-wallet',
  //   points: 1,
  //   pointsConsumed: 1,
  //   duration: 1,
  //   errorMessage: "You can't use this endpoint more than 1 request per second",
  // })
  @PublicRoute()
  @ApiOperation({
    summary: 'Get mocked report',
    description: `Available networks: \n 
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
  getMockedReport(
    @Body() requestWalletReportQueryParams: RequestWalletReportParamsDto,
    @Headers() headers: string,
    @Req() req: Request
  ) {
    return this.requestService.getMockedReport({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...requestWalletReportQueryParams,
    });
  }

  // @RateLimit({
  //   keyPrefix: 'check-wallet',
  //   points: 1,
  //   pointsConsumed: 1,
  //   duration: 1,
  //   errorMessage: "You can't use this endpoint more than 1 request per second",
  // })
  @PublicRoute()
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
  @HttpCode(200)
  @Post('tx')
  getMockedTxCheck(
    @Body()
    requestWalletReportQueryParams: RequestTxCheckDto,
    @Headers() headers: string,
    @Req() req: Request
  ) {
    return this.requestService.getMockedReport({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...requestWalletReportQueryParams,
    });
  }

  @ApiBody({
    type: BatchTxBodyDto,
  })
  @PublicRoute()
  @HttpCode(200)
  @Post('batch')
  async batchTransactions(
    @Body() batchTransactionsDto: BatchTxBodyDto,
    @Headers() headers: string,
    @Req() req: Request
  ) {
    return this.requestService.getMockedBatchReport({
      userId: req['user'].userId,
      token: headers['api-key'],
      ...batchTransactionsDto,
    });
  }
}
