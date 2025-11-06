import { getProvider, getWeb3 } from ".";
import MafiaProfileTicketAbi from "../../abis/MafiaProfile.json";
import { CONTRACT_ADDRESS } from "../../configs/Contract";

export const getProfileContract = (
  selectedBlockchain: string,
  provider = false
) => {
  const web3 = provider ? getProvider() : getWeb3(selectedBlockchain);
  const contractAddress = CONTRACT_ADDRESS[selectedBlockchain].profile;
  const ProfileContract = new web3.eth.Contract(
    MafiaProfileTicketAbi,
    contractAddress
  );
  return ProfileContract;
};

export const createProfile = async (
  chain: string,
  name: string,
  account: string,
  referralAddress: string
) => {
  const ProfileContract = getProfileContract(chain, true);

  const gas = await ProfileContract.methods
    .createProfile(name, 0, referralAddress)
    .estimateGas({ from: account });

  await ProfileContract.methods
    .createProfile(name, 0, referralAddress)
    .send({ from: account, gas: (Number(gas) * 2).toString() });
};

export const userTicketId = async (chain: string, account: string) => {
  const ProfileContract = getProfileContract(chain, false);

  const ticketId = await ProfileContract.methods.userTicketId(account).call();

  return ticketId;
};

export const boughtTicket = async (chain: string, account: string) => {
  const ProfileContract = getProfileContract(chain, false);

  const bought: boolean = await ProfileContract.methods
    .boughtTicket(account)
    .call();

  return bought;
};
