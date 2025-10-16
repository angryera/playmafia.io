import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getBackendUrl } from "../../consts/Api";

// Types
export interface Profile {
  id: number;
  name: string;
  address: string;
}

interface ProfileState {
  profiles: Profile[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: ProfileState = {
  profiles: [],
  loading: false,
  error: null,
};

// Async thunk for fetching profile names
export const getProfileNames = createAsyncThunk(
  "profile/getProfileNames",
  async (chainId: string) => {
    const backendUrl = getBackendUrl(chainId);
    const response = await axios.get(`${backendUrl}/profile/names`);
    return response.data;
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
  },
});

export const { clearError, clearProfiles } = profileSlice.actions;
export default profileSlice.reducer;
