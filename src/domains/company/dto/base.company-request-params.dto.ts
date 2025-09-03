import { IsDefined, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BaseCompanyRequestParamsDto {
  @ApiProperty()
  @IsDefined()
  @IsUUID()
  companyId: string;
}
