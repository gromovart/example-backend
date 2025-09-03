import { IsDefined } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BaseApiKeyRequestDto {
  @ApiProperty()
  @IsDefined()
  userId: string;
}
