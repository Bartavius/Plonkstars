import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import sessionStorage from "redux-persist/lib/storage/session";

import { errorReducer } from "./error-slice";
import { gameReducer } from "./game-slice";
import { partyReducer } from "./party-slice";
import { settingsReducer } from "./settings-slice";
import { userReducer } from "./user-slice";

const gamePersistConfig = {
  key: "game",
  storage: sessionStorage,
};

const settingsPersistConfig = {
  key: "settings",
  storage: storage,
};

const userPersistConfig = {
  key: "user",
  storage: storage,
  blacklist: ["status"],
};

const partyPersistConfig = {
  key: "party",
  storage: sessionStorage,
};

const rootReducer = combineReducers({
  game: persistReducer(gamePersistConfig, gameReducer),
  settings: persistReducer(settingsPersistConfig, settingsReducer),
  user: persistReducer(userPersistConfig, userReducer),
  party: persistReducer(partyPersistConfig, partyReducer),
  error: errorReducer,
});

export const store = configureStore({
  reducer: rootReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
