import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, ValidateIf } from 'class-validator';
import { ERolesAvailable } from '../../../constants';

export class CreateUserDto {
  @IsEmail()
  @ApiProperty()
  email: string;

  @ValidateIf((data) => data.role !== 'user')
  @IsNotEmpty()
  @ApiProperty()
  password?: string;

  @ApiProperty()
  @IsNotEmpty()
  name: string;

  @IsEnum(ERolesAvailable)
  @ApiProperty()
  role?: ERolesAvailable;

  @ApiProperty()
  companyId?: string;
}
