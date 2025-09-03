import { ApiProperty } from '@nestjs/swagger';
import { ERolesAvailable } from '../../../constants';
import { IsEnum } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty()
  name: string;

  @IsEnum(ERolesAvailable)
  @ApiProperty()
  role: ERolesAvailable;
}
