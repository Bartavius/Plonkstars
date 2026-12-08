import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import api from '@/utils/api';
import { isAuthenticated, isDemo } from '@/utils/auth';
import { UserIconCosmetics } from '@/types/userIconCosmetics';

export interface DemoColor {
  hue: number;
  saturation: number;
  brightness: number;
}

export interface UserState {
  demoColor: DemoColor;
  username: string | null;
  cosmetics: UserIconCosmetics | null;
  coins: number | null;
  isNew: boolean | null;
  status: 'idle' | 'loading' | 'loaded' | 'error';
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
  status: 'idle',
};

export const fetchCurrentUser = createAsyncThunk(
  'user/fetchCurrentUser',
  async () => {
    const { data } = await api.get('/account/me');
    return data as {
      username: string;
      user_cosmetics: UserIconCosmetics | null;
      coins: number;
      is_new: boolean;
    };
  },
  {
    condition: (_arg, { getState }) => {
      if (!isAuthenticated() || isDemo()) return false;
      const state = getState() as { user: UserState };
      return state.user.status !== 'loading';
    },
  }
);

const userSlice = createSlice({
  name: 'user',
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
      state.demoColor = {
        hue: action.payload.hue,
        saturation: action.payload.saturation,
        brightness: action.payload.brightness,
      };
    },
    clearUser(state) {
      return { ...initialState, demoColor: state.demoColor };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.username = payload.username;
        state.cosmetics = payload.user_cosmetics;
        state.coins = payload.coins;
        state.isNew = payload.is_new;
        state.status = 'loaded';
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.status = 'error';
      });
  },
});

export const { setCosmetics, setCoins, setIsNew, setDemoColor, clearUser } = userSlice.actions;

export default userSlice.reducer;
