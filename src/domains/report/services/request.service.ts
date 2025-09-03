import { EventEmitter2 } from '@nestjs/event-emitter';
import { RequestCreatedEvent } from '../events/request-created.event';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { REQUEST_PROVIDERS } from '../../../constants';
import { Report, Request } from '../../../shared/models';
import Logger from 'winston';
import { CbcApiService } from '../../../libs/cbc-api/cbc-api.service';
import { RequestWalletReportParamsDto } from '../dto/request-wallet-report-params.dto';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { ReportService } from './report.service';
import { ReportResponseDto } from '../dto/report-response.dto';
import { CreateRequestDto } from '../dto/createRequest.dto';
import { reportMockedData } from '../mock-data/report-moked-data.mock';
import { RequestTxCheckDto } from '../dto/request-tx-check.dto';
import { ICheckWalletData } from '../../../shared/interfaces/cbc-lib.types';
import { CheckTxResponseDto } from '../dto/check-tx-response.dto';
import { batchResponseMockedData } from '../mock-data/batch-report-data.mocked';
import { CbcProcessingError } from '../../../shared/ApiErrors/ cbc-processing.error';
import { ELoggerLevels } from '../../../shared/interfaces/logger.types';

@Injectable()
export class RequestService {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    @Inject(REQUEST_PROVIDERS)
    private readonly requestRepository: typeof Request,
    private readonly reportService: ReportService,
    private readonly cbcApiService: CbcApiService,
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly logger: Logger.Logger
  ) {}

  // This event will reduce company balance after users request
  public async handle(userId, requestId) {
    this.eventEmitter.emit(
      RequestCreatedEvent.name,
      new RequestCreatedEvent(RequestCreatedEvent.name, {
        userId,
        requestId,
      })
    );
  }

  async checkWallet(
    checkTransactionDto: RequestWalletReportParamsDto | RequestTxCheckDto
  ): Promise<ReportResponseDto | any> {
    try {
      const { walletAddress, userId, network, token } = checkTransactionDto;
      const traceId = checkTransactionDto.traceId ?? null;

      const cbcCheckData: ICheckWalletData = {
        walletAddress,
        userId,
        network,
      };

      if (checkTransactionDto['tx']) {
        cbcCheckData.tx = checkTransactionDto['tx'];
      }
      if (checkTransactionDto['tokenId']) {
        cbcCheckData.tokenId = checkTransactionDto['tokenId'];
      }

      if (checkTransactionDto['direction']) {
        cbcCheckData.direction = checkTransactionDto['direction'];
      }

      const data = await this.cbcApiService.baseCheck(cbcCheckData);

      const request = await this.createNewRequest({
        walletAddress,
        userId,
        traceId,
      });

      const parsedData = CbcApiService.parseResponseData({
        token,
        traceId,
        ...data,
      });

      await this.reportService.createReport({
        data: parsedData,
        userId,
        requestId: request['id'],
        traceId,
      });
      /* Reduce company balance
       * The Balance is reduced after the user's request to the CBC.
       * This may lead to an incorrect balance reduction when many users
       * from the same company are requesting at the same time.
       * We accept this fact, at the moment we believe that it can be ignored and save this
       * implementation for the sake of work speed
       * */
      await this.handle(userId, walletAddress);
      return parsedData;
    } catch (error) {
      this.logger.error(error?.message, error);
      throw error;
    }
  }

  createNewRequest(createRequestDto: CreateRequestDto) {
    const { walletAddress, userId, traceId } = createRequestDto;
    return this.requestRepository.create(
      {
        target_wallet: walletAddress,
        user_id: userId,
        trace_id: traceId,
      },
      {
        returning: true,
      }
    );
  }

  // ToDo: вынести в cbc lib?
  public getMockedReport(
    requestWalletReportQueryParams:
      | RequestWalletReportParamsDto
      | RequestTxCheckDto
  ): ReportResponseDto | CheckTxResponseDto {
    const { walletAddress, network, token, traceId } =
      requestWalletReportQueryParams;
    const reportData = JSON.parse(JSON.stringify(reportMockedData));
    const updatedMocked = CbcApiService.parseResponseData(reportData.data);
    const result = {
      ...updatedMocked,
      address: walletAddress,
      network,
      token,
      traceId,
    };

    // ToDo: delete if hell
    if (requestWalletReportQueryParams['tx']) {
      result['tx'] = requestWalletReportQueryParams['tx'];
    }
    if (requestWalletReportQueryParams['tokenId']) {
      result['tokenId'] = requestWalletReportQueryParams['tokenId'];
    }

    if (requestWalletReportQueryParams['direction']) {
      result['direction'] = requestWalletReportQueryParams['direction'];
    }
    return result;
  }

  async getRequestHistoryByUserId(userId: string) {
    return await this.requestRepository.findAll({
      where: {
        user_id: userId,
      },
      include: [
        {
          model: Report,
          attributes: ['data'],
        },
      ],
    });
  }

  // @ts-ignore
  public async batchTransactions(batchTransactionsDto) {
    try {
      const cbcResult = await this.cbcApiService.batchTransactions(
        batchTransactionsDto
      );
      const result = [];
      for (const reportKey in cbcResult) {
        result.push(CbcApiService.parseResponseData(cbcResult[reportKey]));
      }
      await this.reportService.updateReports(result);
      return result;
    } catch (error) {
      if (error instanceof CbcProcessingError) {
        this.logger.log({
          level: ELoggerLevels.ERROR,
          errorPayload: error.payload.requestData,
          message: `CBC batch error`,
        });
        throw new InternalServerErrorException();
      }
    }
  }

  public getMockedBatchReport(batchTransactionsDto) {
    const batchReportData = JSON.parse(JSON.stringify(batchResponseMockedData));
    let result;
    for (const reportKey in batchReportData) {
      result.push(batchReportData[reportKey]);
    }
    return result;
  }
}
