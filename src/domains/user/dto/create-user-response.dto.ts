import { UserDto } from './user.dto';
import { GetCompanyDto } from '../../company/dto/get-company.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserResponseDto extends UserDto {
  @ApiProperty({
    type: GetCompanyDto,
  })
  company: GetCompanyDto;

  @ApiProperty()
  tg_id: string;
}
