import { GetCompanyDto } from './get-company.dto';
import { ApiProperty } from '@nestjs/swagger';

export class GetCompanyFullInfoDto extends GetCompanyDto {
  @ApiProperty()
  balance: number;
}
