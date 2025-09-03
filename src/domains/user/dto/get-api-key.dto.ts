import { ApiKey } from './create-api-key-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class GetApiKeyDto extends ApiKey {
  @ApiProperty()
  id: string;
}
