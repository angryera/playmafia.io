import type Web3 from "web3";

// Extend Window interface for Web3
declare global {
  interface Window {
    provider?: object;
    web3?: Web3;
  }
}

export {};
