import { ApiProperty } from '@nestjs/swagger';
import { ERoles } from '../../../shared/interfaces/role.types';

export class UserDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  role: ERoles;

  @ApiProperty()
  company_id: string;

  @ApiProperty()
  api_key_id: string;
}
