import { useRef, useState } from "react";

import { TutorialGuessing } from "@/app/tutorial/_components/common/tutorial-guessing";
import { TutorialResults } from "@/app/tutorial/_components/common/tutorial-results";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import type { TutorialRoundProps } from "@/app/tutorial/_types/tutorial-round-props";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import { roundTwo } from "./round-two-config";
import { roundTwoDummyUsers } from "./round-two-dummy-users";
import { RoundTwoIntroOverlay } from "./round-two-intro-overlay";

interface Guessed {
  guess: LatLng;
  distance: number;
  score: number;
  // Seconds from closing the intro to guessing.
  time: number;
}

// Round 2 teaches turning the camera by dragging the street view.
function TutorialRoundTwo({ roundNumber, totalScore, onComplete }: TutorialRoundProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [guessed, setGuessed] = useState<Guessed>();
  const dummyUsers = useDummyCosmetics(roundTwoDummyUsers);
  // The guess timer starts once the intro closes.
  const startedAt = useRef<number>(undefined);

  if (!guessed) {
    return (
      <>
        <TutorialGuessing
          round={roundTwo}
          roundNumber={roundNumber}
          totalScore={totalScore}
          onGuess={(guess) =>
            setGuessed({
              guess,
              ...scoreGuess(guess, roundTwo.location, roundTwo.maxDistanceKm),
              time: (Date.now() - (startedAt.current ?? Date.now())) / 1000,
            })
          }
        />
        {showIntro && (
          <RoundTwoIntroOverlay
            roundNumber={roundNumber}
            onContinue={() => {
              startedAt.current = Date.now();
              setShowIntro(false);
            }}
          />
        )}
      </>
    );
  }

  return (
    <TutorialResults
      round={roundTwo}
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

export { TutorialRoundTwo };
