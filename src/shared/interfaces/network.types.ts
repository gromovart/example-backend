export type NetworkTypes =
  | 'BITCOIN'
  | 'ETHEREUM'
  // | 'RIPPLE'
  | 'BITCOIN_CASH'
  | 'BITCOIN_CV'
  | 'ETHEREUM_CLASSIC'
  | 'LITECOIN';
// | 'STELLAR';

export enum ENetworks {
  BITCOIN = 'BITCOIN',
  BITCOIN_CASH = 'BITCOIN_CASH',
  BITCOIN_CV = 'BITCOIN_CV',
  ETHEREUM = 'ETHEREUM',
  ETHEREUM_CLASSIC = 'ETHEREUM_CLASSIC',
  // RIPPLE = 'RIPPLE',
  LITECOIN = 'LITECOIN',
  // STELLAR = 'STELLAR',
}

export type TokenNetworks = 'BITCOIN' | 'ETHEREUM';

export enum ETokenNetworks {
  BITCOIN = 'BITCOIN',
  ETHEREUM = 'ETHEREUM',
}
