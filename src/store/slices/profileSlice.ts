import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getBackendUrl } from "../../configs/Endpoint";
import {
  boughtTicket,
  createProfile,
  userTicketId,
} from "../../helpers/contract/MafiaProfile";
import { signMessage } from "../../helpers/contract";

// Types
export interface Profile {
  id: number;
  name: string;
  address: string;
  imageId: number;
}

interface ProfileState {
  profiles: Profile[];
  loading: boolean;
  error: string | null;
  creatingProfile: boolean;
  registeringProfile: boolean;
  signingProfile: boolean;
  gettingReferralAddress: boolean;
}

// Initial state
const initialState: ProfileState = {
  profiles: [],
  loading: false,
  error: null,
  creatingProfile: false,
  registeringProfile: false,
  signingProfile: false,
  gettingReferralAddress: false,
};

export const getAddressFromReferralCode = createAsyncThunk(
  "profile/getAddressFromReferralCode",
  async ({
    chainId,
    referralCode,
  }: {
    chainId: string;
    referralCode: string;
  }) => {
    const response = await axios.get(
      `${getBackendUrl(chainId)}/referral/address/${referralCode}`
    );
    return response.data.data;
  }
);

// Async thunk for fetching profile names
export const getProfileNames = createAsyncThunk(
  "profile/getProfileNames",
  async (chainId: string) => {
    const backendUrl = getBackendUrl(chainId);
    const response = await axios.get(`${backendUrl}/profile/names`);
    return response.data;
  }
);

export const getUserTicketId = createAsyncThunk(
  "profile/getUserTicketId",
  async ({ chain, account }: { chain: string; account: string }) => {
    const data = await userTicketId(chain, account);

    return Number(data);
  }
);

export const getUserBoughtTicket = createAsyncThunk(
  "profile/getUserTicketId",
  async ({ chain, account }: { chain: string; account: string }) => {
    const data: boolean = await boughtTicket(chain, account);

    return data;
  }
);

export const createProfileAction = createAsyncThunk(
  "profile/createProfileAction",
  async ({
    chain,
    name,
    account,
    referralAddress,
    gender,
    country,
    avatarNumber,
  }: {
    chain: string;
    name: string;
    account: string;
    referralAddress: string;
    gender: number;
    country: string;
    avatarNumber: number;
  }) => {
    await createProfile(chain, name, account, referralAddress, gender, country, avatarNumber);
  }
);

export const registerProfile = createAsyncThunk(
  "profile/registerProfile",
  async ({
    signature,
    signMsg,
    chain,
  }: {
    signature: string;
    signMsg: {
      ticketId: number;
      country: string;
      gender: string;
      domain: string;
      uri: string;
    };
    chain: string;
  }) => {
    const response = await axios.put(`${getBackendUrl(chain)}/profile`, {
      signature,
      signMsg,
    });

    return response.data.name;
  }
);

export const signProfile = createAsyncThunk(
  "profile/signProfile",
  async ({ signMsg }: { signMsg: string }) => {
    const signature = await signMessage(signMsg);

    return signature;
  }
);

// Profile slice
const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearProfiles: (state) => {
      state.profiles = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProfileNames.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfileNames.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = action.payload;
        state.error = null;
      })
      .addCase(getProfileNames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch profile names";
      });

    builder
      .addCase(createProfileAction.pending, (state) => {
        state.creatingProfile = true;
        state.error = null;
      })
      .addCase(createProfileAction.fulfilled, (state) => {
        state.creatingProfile = false;
        state.error = null;
      })
      .addCase(createProfileAction.rejected, (state, action) => {
        state.creatingProfile = false;
        state.error = action.error.message || "Failed to create profile";
      });

    builder
      .addCase(registerProfile.pending, (state) => {
        state.registeringProfile = true;
        state.error = null;
      })
      .addCase(registerProfile.fulfilled, (state) => {
        state.registeringProfile = false;
        state.error = null;
      })
      .addCase(registerProfile.rejected, (state, action) => {
        state.registeringProfile = false;
        state.error = action.error.message || "Failed to register profile";
      });

    builder
      .addCase(signProfile.pending, (state) => {
        state.signingProfile = true;
        state.error = null;
      })
      .addCase(signProfile.fulfilled, (state) => {
        state.signingProfile = false;
        state.error = null;
      })
      .addCase(signProfile.rejected, (state, action) => {
        state.signingProfile = false;
        state.error = action.error.message || "Failed to sign profile";
      });

    builder
      .addCase(getAddressFromReferralCode.pending, (state) => {
        state.gettingReferralAddress = true;
        state.error = null;
      })
      .addCase(getAddressFromReferralCode.fulfilled, (state) => {
        state.gettingReferralAddress = false;
      })
      .addCase(getAddressFromReferralCode.rejected, (state, action) => {
        state.gettingReferralAddress = false;
        state.error = action.error.message || "Failed to get referral address";
      });
  },
});

export const { clearError, clearProfiles } = profileSlice.actions;
export default profileSlice.reducer;
