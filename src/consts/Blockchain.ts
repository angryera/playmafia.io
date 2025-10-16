import { CHAIN_LOGOS_URL } from './Link';

// Blockchain types
export type BlockchainOption = {
  id: string;
  name: string;
  logo: string;
  disabled?: boolean;
};

// Blockchain options
export const BLOCKCHAIN_OPTIONS: BlockchainOption[] = [
  { id: 'bnb', name: 'BNB Chain', logo: `${CHAIN_LOGOS_URL}/bnb.png` },
  { id: 'pulsechain', name: 'Pulsechain', logo: `${CHAIN_LOGOS_URL}/pls.png` },
  { id: 'base', name: 'BASE (Coming Soon)', logo: `${CHAIN_LOGOS_URL}/base.png`, disabled: true },
  { id: 'monad', name: 'Monad (Coming Soon)', logo: `${CHAIN_LOGOS_URL}/monad.png`, disabled: true },
];

