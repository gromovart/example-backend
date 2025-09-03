import { NetworkTypes } from './network.types';

export interface ICbcCheckData {
  direction: string;
  address: string;
  name: string;
  tx?: string;
  token_id?: string;
}

export interface ICheckWalletData {
  walletAddress: string;
  userId: string;
  network: NetworkTypes;
  tx?: string;
  tokenId?: string;
  direction?: TCheckTransactionDirection;
}

export type TCheckTransactionDirection = 'withdrawal' | 'deposit';

export type TCbcStatus =
  | 'ready'
  | 'pending'
  | 'update'
  | 'missed'
  | 'failed'
  | 'new';

export enum ECbcStatuses {
  READY = 'ready',
  PENDING = 'pending',
  UPDATE = 'update',
  MISSED = 'missed',
  FAILED = 'failed',
  NEW = 'new',
}
