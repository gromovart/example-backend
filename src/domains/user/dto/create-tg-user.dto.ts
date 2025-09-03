import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateUserResponseDto } from './create-user-response.dto';

export class CreateTgUserDto {
  @ApiProperty()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  companyId?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  tgId: string;

  @ApiProperty()
  username: string;
}

export class CreateTgUserResponseDto extends CreateUserResponseDto {}
