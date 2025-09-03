import { ApiProperty } from '@nestjs/swagger';

export class ApiKey {
  @ApiProperty()
  value: string;
}

export class CreateApiKeyResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  value: string;

  @ApiProperty({
    type: ApiKey,
  })
  apiKey: ApiKey;
}
