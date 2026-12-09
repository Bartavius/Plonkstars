import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { isAuthenticated, isDemo } from "@/features/auth/services/session";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import { api } from "@/services/api";

interface DemoColor {
  hue: number;
  saturation: number;
  brightness: number;
}

interface UserState {
  demoColor: DemoColor;
  username: string | null;
  cosmetics: UserIconCosmetics | null;
  coins: number | null;
  isNew: boolean | null;
  status: "idle" | "loading" | "loaded" | "error";
}

interface CurrentUserResponse {
  username: string;
  user_cosmetics: UserIconCosmetics | null;
  coins: number;
  is_new: boolean;
}

const initialState: UserState = {
  demoColor: {
    hue: Math.floor(Math.random() * 360),
    saturation: 90 + Math.floor(Math.random() * 60),
    brightness: 90 + Math.floor(Math.random() * 60),
  },
  username: null,
  cosmetics: null,
  coins: null,
  isNew: null,
  status: "idle",
};

export const fetchCurrentUser = createAsyncThunk(
  "user/fetchCurrentUser",
  async () => {
    const { data } = await api.get<CurrentUserResponse>("/account/me");
    return data;
  },
  {
    // Guests have no account, and a fetch already in flight needn't be repeated.
    condition: (_arg, { getState }) => {
      if (!isAuthenticated() || isDemo()) {
        return false;
      }
      return (getState() as { user: UserState }).user.status !== "loading";
    },
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCosmetics(state, action: PayloadAction<UserIconCosmetics | null>) {
      state.cosmetics = action.payload;
    },
    setCoins(state, action: PayloadAction<number>) {
      state.coins = action.payload;
    },
    setIsNew(state, action: PayloadAction<boolean>) {
      state.isNew = action.payload;
    },
    setDemoColor(state, action: PayloadAction<DemoColor>) {
      const { hue, saturation, brightness } = action.payload;
      state.demoColor = { hue, saturation, brightness };
    },
    clearUser(state) {
      return { ...initialState, demoColor: state.demoColor };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.username = payload.username;
        state.cosmetics = payload.user_cosmetics;
        state.coins = payload.coins;
        state.isNew = payload.is_new;
        state.status = "loaded";
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.status = "error";
      });
  },
});

export const { setCosmetics, setCoins, setIsNew, setDemoColor, clearUser } = userSlice.actions;

export const userReducer = userSlice.reducer;

export type { DemoColor, UserState };
