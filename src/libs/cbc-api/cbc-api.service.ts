import { Injectable } from '@nestjs/common';
import { catchError, lastValueFrom, throwError } from 'rxjs';
import { ENetworksAddresses } from '../../domains/report/report.constants';
import { map } from 'rxjs/operators';
import { AxiosResponse } from 'axios';
import { HttpService } from '@nestjs/axios';
import {
  ICbcCheckData,
  ICheckWalletData,
} from '../../shared/interfaces/cbc-lib.types';
import { ConfigService } from '@nestjs/config';
import { CRYSTAL_API_TOKEN } from '../../constants';
import { InvalidRequestDataError } from '../../shared/ApiErrors/invalid-request-data.error';
import { CbcProcessingError } from '../../shared/ApiErrors/ cbc-processing.error';

@Injectable()
export class CbcApiService {
  private readonly axiosConfig = {
    headers: {
      'X-Auth-Apikey': this.configService.get(CRYSTAL_API_TOKEN),
    },
  };

  public constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService
  ) {}

  public baseCheck(checkWalletData: ICheckWalletData): Promise<any> {
    const { userId, walletAddress, network } = checkWalletData;
    const axiosData: ICbcCheckData = {
      direction: checkWalletData.direction ?? 'withdrawal', // "deposit"
      address: walletAddress,
      name: userId || 'testCustomer',
    };

    if (checkWalletData.tx) {
      axiosData.tx = checkWalletData.tx;
    }

    if (checkWalletData.tokenId) {
      axiosData.token_id = checkWalletData.tokenId;
    }
    return lastValueFrom(
      this.httpService
        .post(
          `${ENetworksAddresses[network]}/monitor/tx/add`,
          axiosData,
          this.axiosConfig
        )
        .pipe(
          catchError((err) => {
            if (err.response.status === 400) {
              const badRequestMessage = err.response.data.meta.error_message;
              return throwError(
                () => new InvalidRequestDataError(badRequestMessage)
              );
            } else {
              const requestData = {
                userId,
                fullError: err,
                walletAddress,
                network,
                tx: axiosData.tx ?? null,
              };
              throw new CbcProcessingError({
                message: err.message,
                status: err.response.status,
                requestData,
              });
            }
          }),
          map((axiosResponse: AxiosResponse) => ({
            network,
            ...axiosResponse.data.data,
          }))
        )
    );
  }

  public static parseResponseData(data) {
    const result = {
      address: data.address,
      network: data.network,
      token: data.token,
      status: data.status, // ????
      currency: data.currency,
      reportId: data.reportId,
      traceId: data.traceId,
      riskscore: data.riskscore
        ? +(data.riskscore * 100).toFixed(1) + '%'
        : data.riskscore,
      signals: data.signals,
      counterparty: data.counterparty,
      tx: data.tx,
      token_id: data.token_id,
      id: data.id,
    };
    const signals = result.signals;
    for (const key in signals) {
      signals[key] = (signals[key] * 100).toFixed(1) + '%';
    }

    return result;
  }

  public batchTransactions(batchTransactionDto) {
    const { network, userId, reportIds } = batchTransactionDto;

    const axiosData = {
      filter: {
        id: reportIds,
      },
    };

    return lastValueFrom(
      this.httpService
        .post(
          `${ENetworksAddresses[network]}/monitor/batch/txs`,
          axiosData,
          this.axiosConfig
        )
        .pipe(
          catchError((err) => {
            if (err.response.status === 400) {
              const badRequestMessage = err.response.data.meta.error_message;
              throw new InvalidRequestDataError(badRequestMessage);
            } else {
              const requestData = {
                userId,
                fullError: err,
                network,
                reportsIds: reportIds,
              };
              throw new CbcProcessingError({
                message: err.message,
                status: err.response.status,
                requestData,
              });
            }
          }),
          map((axiosResponse: AxiosResponse) => ({
            network,
            ...axiosResponse.data.data,
          }))
        )
    );
  }
}
