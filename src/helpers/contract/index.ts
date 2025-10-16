import { ethers } from "ethers";
import Web3 from "web3";

import { BLOCKCHAIN_PROVIDERS } from "../../consts/Blockchain";

export const getWeb3 = (selectedBlockchain: string) => {
  const providerEndpoint =
    BLOCKCHAIN_PROVIDERS[selectedBlockchain][
      Math.floor(
        Math.random() * BLOCKCHAIN_PROVIDERS[selectedBlockchain].length
      )
    ];

  return new Web3(providerEndpoint);
};

export const getProvider = () => {
  const provider = (window as Window & { provider?: unknown }).provider;
  if (!provider) {
    throw new Error("Provider not found");
  }
  return new Web3(provider);
};

export const signMessage = async (message: string) => {
  // Wait for wallet to be available
  const waitForWallet = () => {
    return new Promise<void>((resolve) => {
      const checkWallet = () => {
        // Use a more precise type for window
        const wnd = window as Window & { wallet?: { provider?: unknown } };
        if (wnd.wallet && wnd.wallet.provider) {
          resolve();
        } else {
          setTimeout(checkWallet, 100); // Check every 100ms
        }
      };
      checkWallet();
    });
  };

  await waitForWallet();

  const provider = (window as Window & { wallet?: { provider?: unknown } })
    .wallet?.provider;
  if (!provider) {
    throw new Error("Wallet provider not found");
  }

  const ethersProvider = new ethers.providers.Web3Provider(provider, "any");

  const signer = ethersProvider.getSigner();

  return await signer.signMessage(JSON.stringify(message));
};

export const waitForConfirmation = async (txHash: string) => {
  let receipt = null;
  const web3 = getProvider();

  while (receipt === null) {
    try {
      receipt = await web3.eth.getTransactionReceipt(txHash);
      if (receipt === null) {
        // Receipt not found, wait 1 second before the next poll
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    } catch (err) {
      console.error("Error fetching transaction receipt:", err);
      // Wait 1 second after an error before trying again
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  console.log("Transaction confirmed:", receipt);
};
