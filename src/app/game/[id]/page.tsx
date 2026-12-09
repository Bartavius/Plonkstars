"use client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";

import { ProtectedRoutes } from "@/features/auth/components/protected-routes";
import { GamePlay } from "@/features/challenge/components/gameplay";
import { Loading } from "@/components/primitives/loading";
import { useCurrentUser } from "@/features/user/lib/use-current-user";
import { calculateOffset } from "@/lib/clock-offset";
import { api } from "@/services/api";
import { getErrorResponse } from "@/services/api-error";
import type { ChallengeState } from "@/app/game/_types/challenge-state";
import type { RoundInfo } from "@/features/game/types/round-info";

export default function Page() {
  const [data, setData] = useState<RoundInfo>();
  const [offset, setOffset] = useState<number>();
  const [loading, setLoading] = useState<boolean>(true);
  const [userLat, setUserLat] = useState<number | undefined>(undefined);
  const [userLng, setUserLng] = useState<number | undefined>(undefined);
  const { cosmetics, loaded: userLoaded } = useCurrentUser();
  const [score, setScore] = useState<number>(0);

  const router = useRouter();
  const params = useParams();
  const id = params.id;

  async function pushCorrect(data: ChallengeState) {
    if (data.state === "RESULTS") {
      router.push(`/game/${id}/result?round=${data.round}`);
      return true;
    } else if (data.state === "FINISHED") {
      router.push(`/game/${id}/summary`);
      return true;
    } else if (data.state === "RESTRICTED") {
      router.push(`/game`);
      return true;
    } else if (data.state === "NOT_STARTED") {
      await api.post("/game/play", { id }).catch(() => {});
      await api.post("/game/next", { id });
    }

    return false;
  }

  async function getRound() {
    const response = await api.get<RoundInfo>(`/game/round?id=${id}`);
    setData(response.data);
    return response;
  }
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const state = await api.get<ChallengeState>(`/game/state?id=${id}`);
        if (await pushCorrect(state.data)) {
          return;
        }
        setUserLat(state.data.lat);
        setUserLng(state.data.lng);
        setScore(state.data.score!);
        const offset = await calculateOffset(getRound);
        setOffset(offset);

        setLoading(false);
      } catch (err) {
        console.error(err);
        if (getErrorResponse(err)?.data?.error == "No more rounds are available") {
          router.push(`/game/${id}/summary`);
          return;
        }

        router.push("/game");
      }
    };
    fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial load runs once; the helpers are recreated every render
  }, []);

  if (loading || !userLoaded) {
    return (
      <ProtectedRoutes allowDemo={true}>
        <Loading />
      </ProtectedRoutes>
    );
  }

  return (
    <ProtectedRoutes allowDemo={true}>
      <GamePlay
        userLat={userLat}
        userLng={userLng}
        correctLat={data!.lat}
        correctLng={data!.lng}
        time={new Date(data!.time!)}
        timeLimit={data!.time_limit}
        roundNumber={data!.round}
        totalScore={score}
        NMPZ={data!.nmpz}
        mapBounds={data!.map_bounds}
        offset={offset}
        onTimeout={() => router.push(`/game/${id}/result?round=${data!.round}`)}
        onGuess={() => router.push(`/game/${id}/result?round=${data!.round}`)}
        cosmetics={cosmetics ?? undefined}
      />
    </ProtectedRoutes>
  );
}
