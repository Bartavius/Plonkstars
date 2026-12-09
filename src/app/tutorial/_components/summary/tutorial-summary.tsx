import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaMedal } from "react-icons/fa";
import { IoIosStats } from "react-icons/io";

import { tutorialDummyProfiles } from "@/app/tutorial/_components/common/tutorial-dummy-profiles";
import { tutorialRounds } from "@/app/tutorial/_components/common/tutorial-rounds";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import { useTutorialPlayer } from "@/app/tutorial/_hooks/use-tutorial-player";
import type { TutorialRoundResult } from "@/app/tutorial/_types/tutorial-round-result";
import { Summary } from "@/features/challenge/components/summary";
import type { GuessResult } from "@/features/challenge/types/guess-result";
import type { SummaryUser } from "@/features/challenge/types/game-summary";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import "./tutorial-summary.css";
import { SummaryIntroOverlay } from "./summary-intro-overlay";

interface TutorialSummaryProps {
  results: TutorialRoundResult[];
}

const locations = tutorialRounds.map(({ round }) => round.location);

// Dummies have no previous-round scores here, so the summed guesses carry the totals.
function buildSummaryUser(
  username: string,
  cosmetics: UserIconCosmetics,
  guesses: GuessResult[],
): SummaryUser {
  const sum = (pick: (guess: GuessResult) => number | undefined) =>
    guesses.reduce((total, guess) => total + (pick(guess) ?? 0), 0);

  return {
    user: { username, user_cosmetics: cosmetics },
    score: sum((guess) => guess.score),
    distance: sum((guess) => guess.distance),
    time: sum((guess) => guess.time),
    guesses,
  };
}

function TutorialSummary({ results }: TutorialSummaryProps) {
  const router = useRouter();
  const { name, cosmetics } = useTutorialPlayer();
  const dummies = useDummyCosmetics(tutorialDummyProfiles);
  const [leaderboard, setLeaderboard] = useState(true);
  const [introOpen, setIntroOpen] = useState(true);

  const playerGuesses: GuessResult[] = results.map(({ guess, ...rest }) =>
    guess ? { lat: guess.lat, lng: guess.lng, ...rest } : { score: 0 },
  );

  const dummyUsers = dummies.map((dummy) => {
    const guesses = tutorialRounds.map(({ round, dummies: roundDummies }): GuessResult => {
      const entry = roundDummies.find((d) => d.username === dummy.username);
      if (!entry?.guess) {
        return { score: 0 };
      }
      const result = scoreGuess(entry.guess, round.location, round.maxDistanceKm);
      return { ...entry.guess, ...result, time: entry.time };
    });
    return buildSummaryUser(dummy.username, dummy.cosmetics, guesses);
  });

  const data = [buildSummaryUser(name, cosmetics, playerGuesses), ...dummyUsers]
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));

  return (
    <div className="summary-container">
      <Summary locations={locations} data={data} user={name} leaderboard={leaderboard}>
        <div className="grid grid-cols-3 gap-4 w-full">
          <div className="flex justify-right">
            <button
              className="summary-leaderboard-button"
              onClick={() => setLeaderboard(!leaderboard)}
            >
              {leaderboard ? (
                <>
                  <IoIosStats className="button-icon" />
                  Your Stats
                </>
              ) : (
                <>
                  <FaMedal className="button-icon" />
                  Leaderboard
                </>
              )}
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-center text-dark flex-1">Game Summary</h2>
          </div>
          <div className="flex justify-end">
            <button className="ml-1 btn-primary" onClick={() => router.push("/game?intro=maps")}>
              Play
            </button>
          </div>
        </div>
      </Summary>
      {introOpen && <SummaryIntroOverlay onContinue={() => setIntroOpen(false)} />}
    </div>
  );
}

export { TutorialSummary };
