import 'dotenv/config';
import { wallet, WalletConnection } from './lib/wallet.js';
import { ContractService } from './lib/contract.js';
import { CHAINS, DEFAULT_CHAIN } from './config/chains.js';

export {
  wallet,
  WalletConnection,
  ContractService,
  CHAINS,
  DEFAULT_CHAIN
};
