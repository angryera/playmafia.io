import { CHAIN_LOGOS_URL } from "../configs/Link";

export const ROBINHOOD_CHAIN_LOGO = "/assets/imgs/chain-logos/robinhood-chain.jpg";

// Blockchain types
export type BlockchainOption = {
  id: string;
  chainId: number;
  name: string;
  logo: string;
  disabled?: boolean;
};

// Blockchain options
export const BLOCKCHAIN_OPTIONS: BlockchainOption[] = [
  {
    id: "bnb",
    chainId: 56,
    name: "BNB Chain",
    logo: "/assets/imgs/chain-logos/bnb.png",
  },
  {
    id: "pulsechain",
    chainId: 369,
    name: "Pulsechain",
    logo: "/assets/imgs/chain-logos/pls.png",
  },
  {
    id: "robinhood",
    chainId: 4663,
    name: "Robinhood Chain (Coming Soon)",
    logo: ROBINHOOD_CHAIN_LOGO,
    disabled: true,
  },
  {
    id: "monad",
    chainId: 1024,
    name: "Monad (Coming Soon)",
    logo: `${CHAIN_LOGOS_URL}/monad.png`,
    disabled: true,
  },
];

export const BLOCKCHAIN_PROVIDERS: Record<string, string[]> = {
  bnb: [
    "https://bsc-dataseed2.bnbchain.org	",
    "https://bsc-dataseed2.defibit.io",
    "https://bsc-dataseed4.ninicoin.io",
  ],
  pulsechain: ["https://rpc.pulsechain.com"],
};
