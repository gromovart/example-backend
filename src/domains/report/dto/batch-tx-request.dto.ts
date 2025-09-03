import { ApiProperty } from '@nestjs/swagger';
import { BatchTxBodyDto } from './batch-tx-body.dto';

export class BatchTxRequestDto extends BatchTxBodyDto {
  @ApiProperty()
  userId: string;
}
