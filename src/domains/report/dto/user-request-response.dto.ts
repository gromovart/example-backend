import { ReportResponseDto } from './report-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UserRequestResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  target_wallet: string;

  @ApiProperty()
  trace_id: string;

  @ApiProperty()
  user_id: string;

  @ApiProperty({
    isArray: true,
    type: ReportResponseDto,
  })
  report: ReportResponseDto;
}
