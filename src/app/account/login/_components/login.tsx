"use client";

import { motion } from "framer-motion";
import { Sigmar } from "next/font/google";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { isAuthenticated, isDemo, login } from "@/features/auth/services/session";
import { api } from "@/services/api";
import { clearBlockedURL, clearError } from "@/store/error-slice";
import type { AppDispatch } from "@/store/store";
import { clearUser, fetchCurrentUser } from "@/store/user-slice";
import { useAppSelector } from "@/store/use-app-selector";
import { getErrorResponse } from "@/services/api-error";

const sigmar = Sigmar({ subsets: ["latin"], weight: "400" });

function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const isAuth = isAuthenticated();
  const demo = isDemo();
  const reduxError = useAppSelector((state) => state.error);
  const blockedURL = reduxError.loginRequiredUrl ?? "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [buttonEnabled, setButtonEnabled] = useState(true);
  const [error, setError] = useState<string | undefined>(reduxError.error);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuth && !demo) {
      dispatch(clearBlockedURL());
      router.push(blockedURL);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- blockedURL changes once the blocked URL is cleared, which would push again
  }, [isAuth, demo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      {
        if (buttonEnabled) {
          setButtonEnabled(false);
        }
        const response = await api.post("/account/login", {
          username,
          password,
        });

        const token = response.data.token;
        login(token);
        dispatch(clearUser());
        dispatch(fetchCurrentUser());
        router.push(blockedURL);
      }
    } catch (err) {
      setError(getErrorResponse(err)?.data?.error || "Login failed");
      setButtonEnabled(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md p-6 form-window shadow-lg rounded-2xl border border-white/10"
      >
        <div className="text-center mb-6">
          <h2 className={`${sigmar.className} text-white text-4xl`}>Login</h2>
        </div>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`mb-4 ${sigmar.className} text-center text-red-600 bg-red-200 p-2 rounded-lg border border-red-400`}
            aria-live="polite"
          >
            {error}
          </motion.div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col justify-center">
          <div>
            <label htmlFor="username" className={`block ${sigmar.className} text-white`}></label>
            <input
              type="username"
              id="username"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`input-field ${sigmar.className}`}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-green-900"></label>
            <input
              type="password"
              id="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`input-field ${sigmar.className}`}
            />
          </div>
          <div className={`${sigmar.className} text-white`}>
            To create an account:{" "}
            <a
              onClick={(e) => {
                e.preventDefault();
                router.push("/account/register");
              }}
              className="link"
            >
              Register here
            </a>
          </div>
          <button
            type="submit"
            disabled={!buttonEnabled}
            className={`${buttonEnabled ? `form-button-selected` : `form-button-not-selected`} ${sigmar.className} py-2 form-button-general`}
          >
            Sign In
          </button>
        </form>
        <div className={`${sigmar.className} text-center text-xl`}>OR</div>
        <div className="text-center">
          <button
            onClick={(e) => {
              e.preventDefault();
              login("demo");
              dispatch(clearUser());
              router.push("/");
            }}
            className={`${sigmar.className} form-button-general ${buttonEnabled ? `form-button-selected` : `form-button-not-selected`} w-full`}
          >
            Play without an account
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export { Login };
