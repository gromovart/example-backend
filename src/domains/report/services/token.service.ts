import * as ethTokens from '../constants/available-tokens-eth.data.json';
import * as btcTokens from '../constants/available-tokens-btc.data.json';

export class TokenService {
  getAvailableTokens(network: string) {
    const availableTokens = {
      BITCOIN: btcTokens,
      ETHEREUM: ethTokens,
    };
    return availableTokens[network];
  }
}
