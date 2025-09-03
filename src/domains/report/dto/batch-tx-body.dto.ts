import { ApiProperty } from '@nestjs/swagger';
import { ENetworks } from '../../../shared/interfaces/network.types';

export class BatchTxBodyDto {
  @ApiProperty({ isArray: true, type: 'string' })
  reportIds: Array<string>;

  @ApiProperty()
  network: ENetworks;
}
