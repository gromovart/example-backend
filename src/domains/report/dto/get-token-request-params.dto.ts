import { ETokenNetworks } from '../../../shared/interfaces/network.types';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export class GetTokenRequestParamsDto {
  @ApiProperty({
    enum: ETokenNetworks,
  })
  @IsEnum(ETokenNetworks)
  network: string;
}
