import { ApiProperty } from '@nestjs/swagger';

class TokenInfoData {
  @ApiProperty()
  issuer: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  symbol: string;

  @ApiProperty()
  token_id: number;

  @ApiProperty()
  unit: number;
}

export class GetTokensResponseDto {
  @ApiProperty({
    isArray: true,
  })
  data: TokenInfoData;
}
