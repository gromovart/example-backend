import { ApiProperty } from '@nestjs/swagger';

class Counterparty {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  type: string;
}

class Signals {
  @ApiProperty()
  atm: number;

  @ApiProperty()
  child_exploitation: number;

  @ApiProperty()
  dark_market: number;

  @ApiProperty()
  dark_service: number;

  @ApiProperty()
  exchange_fraudulent: number;

  @ApiProperty()
  exchange_mlrisk_high: number;

  @ApiProperty()
  exchange_mlrisk_low: number;

  @ApiProperty()
  exchange_mlrisk_moderate: number;

  @ApiProperty()
  exchange_mlrisk_veryhigh: number;

  @ApiProperty()
  gambling: number;

  @ApiProperty()
  illegal_service: number;

  @ApiProperty()
  liquidity_pools: number;

  @ApiProperty()
  marketplace: number;

  @ApiProperty()
  miner: number;

  @ApiProperty()
  mixer: number;

  @ApiProperty()
  other: number;

  @ApiProperty()
  p2p_exchange_mlrisk_high: number;

  @ApiProperty()
  p2p_exchange_mlrisk_low: number;

  @ApiProperty()
  payment: number;

  @ApiProperty()
  ransom: number;

  @ApiProperty()
  sanctions: number;

  @ApiProperty()
  scam: number;

  @ApiProperty()
  seized_assets: number;

  @ApiProperty()
  stolen_coins: number;

  @ApiProperty()
  terrorism_financing: number;

  @ApiProperty()
  wallet: number;
}

export class ReportResponseDto {
  @ApiProperty()
  address: string;

  @ApiProperty()
  network: string;

  @ApiProperty()
  token: string;

  @ApiProperty()
  status: string;

  @ApiProperty()
  reportId: string;

  @ApiProperty()
  traceId?: string;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  riskscore: number;

  @ApiProperty()
  signals: Signals;

  @ApiProperty()
  counterparty: Counterparty;
}
