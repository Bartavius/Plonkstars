import { useRef, useState } from "react";

import { TutorialGuessing } from "@/app/tutorial/_components/common/tutorial-guessing";
import { TutorialResults } from "@/app/tutorial/_components/common/tutorial-results";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import type { TutorialRoundProps } from "@/app/tutorial/_types/tutorial-round-props";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import { roundFive, ROUND_FIVE_TIME_LIMIT } from "./round-five-config";
import { roundFiveDummyUsers } from "./round-five-dummy-users";
import { RoundFiveIntroOverlay } from "./round-five-intro-overlay";

// A missing guess means the player timed out without placing a pin.
interface Guessed {
  guess?: LatLng;
  distance?: number;
  score: number;
  // Seconds from closing the intro to guessing.
  time?: number;
}

// Round 5 is the final round: no new mechanics, just the 60s timer from round 4.
function TutorialRoundFive({ roundNumber, totalScore, onComplete }: TutorialRoundProps) {
  const [introOpen, setIntroOpen] = useState(true);
  const [guessed, setGuessed] = useState<Guessed>();
  const [deadline, setDeadline] = useState<Date>();
  const dummyUsers = useDummyCosmetics(roundFiveDummyUsers);
  // The guess timer starts once the intro overlay closes.
  const startedAt = useRef<number>(undefined);
  const lastPlonk = useRef<LatLng>(undefined);
  // Blocks a timeout firing after a guess, or a guess landing after the timeout.
  const submitted = useRef(false);

  function submit(guess: LatLng | undefined, time: number) {
    if (submitted.current) {
      return;
    }
    submitted.current = true;
    setGuessed(
      guess
        ? {
            guess,
            ...scoreGuess(guess, roundFive.location, roundFive.maxDistanceKm),
            time,
          }
        : { score: 0 },
    );
  }

  // Like the real game, a timeout submits the last plonk, if any.
  function handleTimeout() {
    submit(lastPlonk.current, ROUND_FIVE_TIME_LIMIT);
  }

  if (!guessed) {
    return (
      <>
        <TutorialGuessing
          round={roundFive}
          roundNumber={roundNumber}
          totalScore={totalScore}
          showBackToStart={true}
          time={deadline}
          timeLimit={ROUND_FIVE_TIME_LIMIT}
          // Under the intro the timer shows full, then counts down once it closes.
          timerPaused={introOpen}
          onTimeout={handleTimeout}
          onPlonk={(lat, lng) => {
            lastPlonk.current = { lat, lng };
          }}
          onGuess={(guess) =>
            submit(guess, (Date.now() - (startedAt.current ?? Date.now())) / 1000)
          }
        />
        {introOpen && (
          <RoundFiveIntroOverlay
            roundNumber={roundNumber}
            onContinue={() => {
              startedAt.current = Date.now();
              setDeadline(new Date(startedAt.current + ROUND_FIVE_TIME_LIMIT * 1000));
              setIntroOpen(false);
            }}
          />
        )}
      </>
    );
  }

  return (
    <TutorialResults
      round={roundFive}
      roundNumber={roundNumber}
      previousScore={totalScore}
      guess={guessed.guess}
      distance={guessed.distance}
      score={guessed.score}
      time={guessed.time}
      onNext={() => onComplete(guessed)}
      dummyUsers={dummyUsers}
    />
  );
}

export { TutorialRoundFive };
