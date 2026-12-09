import { useRef, useState } from "react";

import { TutorialGuessing } from "@/app/tutorial/_components/common/tutorial-guessing";
import { TutorialResults } from "@/app/tutorial/_components/common/tutorial-results";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import type { TutorialRoundProps } from "@/app/tutorial/_types/tutorial-round-props";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import { roundThree } from "./round-three-config";
import { roundThreeDummyUsers } from "./round-three-dummy-users";
import { RoundThreeIntroOverlay } from "./round-three-intro-overlay";
import { RoundThreeLostOverlay } from "./round-three-lost-overlay";

interface Guessed {
  guess: LatLng;
  distance: number;
  score: number;
  // Seconds from closing the intro to guessing.
  time: number;
}

// Round 3 teaches moving around the street view.
function TutorialRoundThree({ roundNumber, totalScore, onComplete }: TutorialRoundProps) {
  const [overlay, setOverlay] = useState<"intro" | "lost" | null>("intro");
  const [guessed, setGuessed] = useState<Guessed>();
  const dummyUsers = useDummyCosmetics(roundThreeDummyUsers);
  // The guess timer starts once the intro overlays close.
  const startedAt = useRef<number>(undefined);

  if (!guessed) {
    return (
      <>
        <TutorialGuessing
          round={roundThree}
          roundNumber={roundNumber}
          totalScore={totalScore}
          showBackToStart={true}
          highlightBackToStart={overlay === "lost"}
          onGuess={(guess) =>
            setGuessed({
              guess,
              ...scoreGuess(guess, roundThree.location, roundThree.maxDistanceKm),
              time: (Date.now() - (startedAt.current ?? Date.now())) / 1000,
            })
          }
        />
        {overlay === "intro" && (
          <RoundThreeIntroOverlay roundNumber={roundNumber} onContinue={() => setOverlay("lost")} />
        )}
        {overlay === "lost" && (
          <RoundThreeLostOverlay
            onContinue={() => {
              startedAt.current = Date.now();
              setOverlay(null);
            }}
          />
        )}
      </>
    );
  }

  return (
    <TutorialResults
      round={roundThree}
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

export { TutorialRoundThree };
