"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { logout } from "@/features/auth/services/session";
import { setError } from "@/store/error-slice";
import { clearUser } from "@/store/user-slice";

export default function Logout() {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const router = useRouter();

  const error = searchParams.get("error");
  const redirectLink = searchParams.get("redirect");

  useEffect(() => {
    logout();
    dispatch(clearUser());
    if (error) {
      dispatch(setError(error));
    }
    if (redirectLink) {
      router.push(redirectLink);
    } else {
      router.push("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- logout must run once on mount
  }, [dispatch]);

  return (
    <div className="flex items-center justify-center min-h-screen text-white">
      Logging you out...
    </div>
  );
}
