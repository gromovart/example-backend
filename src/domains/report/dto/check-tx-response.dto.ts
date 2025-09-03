import { ReportResponseDto } from './report-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CheckTxResponseDto extends ReportResponseDto {
  @ApiProperty()
  tx: string;

  @ApiProperty()
  token_id: string;
}
