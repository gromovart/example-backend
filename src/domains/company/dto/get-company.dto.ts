import { ApiProperty } from '@nestjs/swagger';

export class GetCompanyDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  balance: number;
}
