import { useEffect, useRef, useState } from "react";

import { TutorialGuessing } from "@/app/tutorial/_components/common/tutorial-guessing";
import { TutorialResults } from "@/app/tutorial/_components/common/tutorial-results";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import type { TutorialRoundProps } from "@/app/tutorial/_types/tutorial-round-props";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import {
  roundFour,
  ROUND_FOUR_DEMO_SECONDS,
  ROUND_FOUR_DEMO_START,
  ROUND_FOUR_TIME_LIMIT,
} from "./round-four-config";
import { roundFourDummyUsers } from "./round-four-dummy-users";
import { RoundFourIntroOverlay } from "./round-four-intro-overlay";

// A missing guess means the player timed out without placing a pin.
interface Guessed {
  guess?: LatLng;
  distance?: number;
  score: number;
  // Seconds from closing the intro to guessing.
  time?: number;
}

// Round 4 teaches the time limit.
function TutorialRoundFour({ roundNumber, totalScore, onComplete }: TutorialRoundProps) {
  const [introOpen, setIntroOpen] = useState(true);
  const [guessed, setGuessed] = useState<Guessed>();
  const [deadline, setDeadline] = useState<Date>();
  const dummyUsers = useDummyCosmetics(roundFourDummyUsers);
  // The guess timer starts once the intro overlay closes.
  const startedAt = useRef<number>(undefined);
  const lastPlonk = useRef<LatLng>(undefined);
  // Blocks a timeout firing after a guess, or a guess landing after the timeout.
  const submitted = useRef(false);

  // Under the intro, the timer previews a countdown on a loop; the real one starts on continue.
  useEffect(() => {
    if (!introOpen) {
      return;
    }
    function restartDemo() {
      setDeadline(new Date(Date.now() + ROUND_FOUR_DEMO_START * 1000));
    }
    restartDemo();
    const intervalId = setInterval(restartDemo, ROUND_FOUR_DEMO_SECONDS * 1000);
    return () => clearInterval(intervalId);
  }, [introOpen]);

  function submit(guess: LatLng | undefined, time: number) {
    if (submitted.current) {
      return;
    }
    submitted.current = true;
    setGuessed(
      guess
        ? {
            guess,
            ...scoreGuess(guess, roundFour.location, roundFour.maxDistanceKm),
            time,
          }
        : { score: 0 },
    );
  }

  // Like the real game, a timeout submits the last plonk, if any.
  function handleTimeout() {
    submit(lastPlonk.current, ROUND_FOUR_TIME_LIMIT);
  }

  if (!guessed) {
    return (
      <>
        <TutorialGuessing
          round={roundFour}
          roundNumber={roundNumber}
          totalScore={totalScore}
          showBackToStart={true}
          time={deadline}
          timeLimit={ROUND_FOUR_TIME_LIMIT}
          highlightTimer={introOpen}
          onTimeout={handleTimeout}
          onPlonk={(lat, lng) => {
            lastPlonk.current = { lat, lng };
          }}
          onGuess={(guess) =>
            submit(guess, (Date.now() - (startedAt.current ?? Date.now())) / 1000)
          }
        />
        {introOpen && (
          <RoundFourIntroOverlay
            roundNumber={roundNumber}
            onContinue={() => {
              startedAt.current = Date.now();
              setDeadline(new Date(startedAt.current + ROUND_FOUR_TIME_LIMIT * 1000));
              setIntroOpen(false);
            }}
          />
        )}
      </>
    );
  }

  return (
    <TutorialResults
      round={roundFour}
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

export { TutorialRoundFour };
