import { IsDefined, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCompanyDto {
  @ApiProperty()
  @IsDefined()
  name: string;

  @ApiProperty()
  @IsNumber()
  balance?: number;
}
