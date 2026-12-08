import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import gameReducer from './gameSlice';
import settingsReducer from './settingsSlice';
import errorReducer from './errorSlice';
import PartyReducer from './partySlice';
import userReducer from './userSlice';
import sessionStorage from 'redux-persist/lib/storage/session';

const gamePersistConfig = {
  key: 'game',
  storage: sessionStorage,
};

const settingsPersistConfig = {
  key: 'settings',
  storage: storage,
};

const userPersistConfig = {
  key: 'user',
  storage: storage,
  blacklist: ['status'],
};

const partyPersistConfig = {
  key: 'party',
  storage: sessionStorage,
};

export const store = configureStore({
  reducer: {
    game: persistReducer<any>(gamePersistConfig, gameReducer),
    settings: persistReducer<any>(settingsPersistConfig, settingsReducer),
    user: persistReducer<any>(userPersistConfig, userReducer),
    party: persistReducer<any>(partyPersistConfig, PartyReducer),
    error: errorReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
  }),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
