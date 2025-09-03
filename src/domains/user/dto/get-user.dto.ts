import { ApiProperty } from '@nestjs/swagger';
import { UserDto } from './user.dto';

class UsersCompany {
  @ApiProperty()
  name: string;
}

export class GetUserDto extends UserDto {
  @ApiProperty({
    type: UsersCompany,
  })
  company: UsersCompany;
}
