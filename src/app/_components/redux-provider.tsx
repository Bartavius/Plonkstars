"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { NavBar } from "@/components/primitives/navbar";
import { persistor } from "@/store/store";
import { store } from "@/store/store";

import { UserLoader } from "./user-loader";

interface ReduxProviderProps {
  children: React.ReactNode;
}

function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <UserLoader />
        <div className="fixed top-0 left-0 w-full z-20">
          <NavBar />
        </div>
        {children}
      </PersistGate>
    </Provider>
  );
}

export { ReduxProvider };
