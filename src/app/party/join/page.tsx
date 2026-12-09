"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { Loading } from "@/components/primitives/loading";
import { ProtectedRoutes } from "@/features/auth/components/protected-routes";
import { joinParty } from "@/features/party/services/join-party";
import { setError } from "@/store/error-slice";

export default function JoinParty() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const dispatch = useDispatch();
  const router = useRouter();
  useEffect(() => {
    joinParty({
      code,
      setError: (error: string) => {
        dispatch(setError(error));
        router.push("/game");
      },
      router,
      dispatch,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- join the party once on mount; re-running would rejoin
  }, []);

  return (
    <ProtectedRoutes>
      <Loading />
    </ProtectedRoutes>
  );
}
