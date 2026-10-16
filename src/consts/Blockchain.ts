import { CHAIN_LOGOS_URL } from "../configs/Link";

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
    id: "base",
    chainId: 8453,
    name: "BASE (Coming Soon)",
    logo: `${CHAIN_LOGOS_URL}/base.png`,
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
