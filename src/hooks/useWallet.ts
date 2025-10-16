import { useConnectModal } from "@rainbow-me/rainbowkit";
import { useEffect, useState } from "react";
import { useAccount, useDisconnect, useWalletClient } from "wagmi";
import Web3 from "web3";

// Extend Window interface
declare global {
  interface Window {
    provider?: Web3;
    web3?: Web3;
  }
}

export function useWallet() {
  const { address, isConnected, isConnecting, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();
  const { data: walletClient } = useWalletClient();
  const [web3, setWeb3] = useState<Web3 | null>(null);

  // Initialize Web3 instance when wallet connects
  useEffect(() => {
    const initWeb3 = async () => {
      if (walletClient && connector && isConnected) {
        try {
          // Get the EIP-1193 provider from the connector
          const provider = await connector.getProvider();
          if (provider) {
            // Create Web3 instance from the provider
            const web3Instance = new Web3(provider);
            setWeb3(web3Instance);

            // Set on window object
            window.provider = web3Instance;
            window.web3 = web3Instance;
          }
        } catch (error) {
          console.error("Error creating Web3 instance:", error);
          setWeb3(null);
        }
      } else {
        // Clear web3 when disconnected
        setWeb3(null);
        window.provider = undefined;
        window.web3 = undefined;
      }
    };

    initWeb3();
  }, [walletClient, connector, isConnected]);

  const connectWallet = async () => {
    if (openConnectModal) {
      openConnectModal();
    }
  };

  const disconnectWallet = () => {
    disconnect();
  };

  return {
    address,
    isConnected,
    isConnecting,
    connectWallet,
    disconnectWallet,
    web3,
    connector,
  };
}
