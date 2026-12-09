import dynamic from "next/dynamic";
import { Suspense, useRef } from "react";

import { Loading } from "@/components/primitives/loading";
import type { RoundResultUser } from "@/features/challenge/types/round-results";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";
import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";
import { useTutorialPlayer } from "@/app/tutorial/_hooks/use-tutorial-player";

const Results = dynamic(
  () => import("@/features/challenge/components/results").then((m) => m.Results),
  {
    ssr: false,
  },
);

interface TutorialResultsProps {
  round: TutorialRound;
  roundNumber: number;
  previousScore: number;
  // Without a guess the player timed out: no marker, 0 points, "Timed Out".
  guess?: LatLng;
  distance?: number;
  score: number;
  // Seconds the player took to guess this round.
  time?: number;
  onNext: () => void;
  highlight?: "score" | "scores" | "next";
  // When set, the center button reads Next Step and calls this instead of onNext.
  onNextStep?: () => void;
  // Called after the Show/Hide Scores button toggles, with the new open state.
  onToggleScores?: (open: boolean) => void;
  // Grays out the Show/Hide Scores button.
  scoresDisabled?: boolean;
  // Fake opponents to show alongside the player; scored and ranked like real guesses.
  dummyUsers?: TutorialDummyUser[];
}

interface TutorialDummyUser {
  username: string;
  cosmetics: UserIconCosmetics;
  // Omit for a dummy that timed out.
  guess?: LatLng;
  // Seconds taken to guess.
  time?: number;
  // Total score from earlier rounds.
  previousScore?: number;
}

function TutorialResults({
  round,
  roundNumber,
  previousScore,
  guess,
  distance,
  score,
  time,
  onNext,
  highlight,
  onNextStep,
  onToggleScores,
  scoresDisabled,
  dummyUsers = [],
}: TutorialResultsProps) {
  const { name, cosmetics } = useTutorialPlayer();
  // Results binds its Space shortcut once on mount, so route it through a ref to stay current.
  const actions = useRef({ onNext, onNextStep });
  actions.current = { onNext, onNextStep };

  function handleCenterClick() {
    const { onNext, onNextStep } = actions.current;
    if (onNextStep) {
      onNextStep();
    } else {
      onNext();
    }
  }

  const user: RoundResultUser = {
    user: { username: name, user_cosmetics: cosmetics },
    score: previousScore + score,
    distance: distance ?? 0,
    // Only round times are tracked, so the total time shows this round's.
    time: time ?? 0,
    rank: 1,
    // A timed-out guess has only a score; the scoreboard reads "Timed Out" without a time.
    guess: guess ? { lat: guess.lat, lng: guess.lng, score, distance, time } : { score },
  };

  const dummies: RoundResultUser[] = dummyUsers.map((dummy) => {
    if (!dummy.guess) {
      return {
        user: { username: dummy.username, user_cosmetics: dummy.cosmetics },
        score: dummy.previousScore ?? 0,
        distance: 0,
        time: 0,
        rank: 1,
        guess: { score: 0 },
      };
    }
    const result = scoreGuess(dummy.guess, round.location, round.maxDistanceKm);
    return {
      user: { username: dummy.username, user_cosmetics: dummy.cosmetics },
      score: (dummy.previousScore ?? 0) + result.score,
      distance: result.distance,
      time: dummy.time ?? 0,
      rank: 1,
      guess: { ...dummy.guess, ...result, time: dummy.time },
    };
  });

  const users = [user, ...dummies]
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));

  return (
    <Suspense fallback={<Loading />}>
      <Results
        onClick={handleCenterClick}
        this_user={name}
        users={users}
        roundNumber={roundNumber}
        correct={round.location}
        allowAddLocation={false}
        highlight={highlight}
        onToggleScores={onToggleScores}
        scoresDisabled={scoresDisabled}
        centerText={
          onNextStep && (
            <button onClick={handleCenterClick} style={{ zIndex: 2 }} className="game-button">
              <b>Next Step</b>
            </button>
          )
        }
      />
    </Suspense>
  );
}

export { TutorialResults };
export type { TutorialDummyUser };
