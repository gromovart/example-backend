import { IsDefined, IsEnum, IsOptional } from 'class-validator';
import {
  ENetworks,
  NetworkTypes,
} from '../../../shared/interfaces/network.types';
import { ApiProperty } from '@nestjs/swagger';

export class RequestWalletReportParamsDto {
  @IsEnum(ENetworks)
  @ApiProperty({
    enum: ENetworks,
  })
  network: NetworkTypes;

  @ApiProperty()
  @IsDefined()
  walletAddress: string;

  userId: string;

  token: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  traceId?: string;
}
