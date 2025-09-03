import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateCompanyBalanceBodyDto {
  @ApiProperty()
  @IsDefined()
  @Type(() => Number)
  @IsNumber()
  balance: number;

  @ApiProperty()
  name?: string;
}
