import { RequestWalletReportParamsDto } from './request-wallet-report-params.dto';
import { ApiProperty } from '@nestjs/swagger';
import { TCheckTransactionDirection } from '../../../shared/interfaces/cbc-lib.types';
import { IsDefined } from 'class-validator';

export class RequestTxCheckDto extends RequestWalletReportParamsDto {
  @IsDefined()
  @ApiProperty()
  tx: string;

  @ApiProperty()
  direction?: TCheckTransactionDirection;

  @ApiProperty()
  tokenId?: string;
}
