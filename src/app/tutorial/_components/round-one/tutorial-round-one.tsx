import { useRef, useState } from "react";

import { TutorialGuessing } from "@/app/tutorial/_components/common/tutorial-guessing";
import { TutorialResults } from "@/app/tutorial/_components/common/tutorial-results";
import type { TutorialRoundProps } from "@/app/tutorial/_types/tutorial-round-props";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { useDummyCosmetics } from "@/app/tutorial/_hooks/use-dummy-cosmetics";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

import { roundOne } from "./round-one-config";
import { roundOneDummyUsers } from "./round-one-dummy-users";
import { RoundOneIntroOverlay } from "./round-one-intro-overlay";
import { RoundOneMapOverlay } from "./round-one-map-overlay";
import {
  RESULTS_DONE_STEP,
  RESULTS_FREE_STEPS,
  RESULTS_SCORES_STEP,
  RoundOneResultsOverlays,
  stepHighlights,
} from "./round-one-results-overlays";
import { TutorialWelcomeOverlay } from "./tutorial-welcome-overlay";

const round = roundOne;

interface Guessed {
  guess: LatLng;
  distance: number;
  score: number;
  // Seconds from closing the intro to guessing.
  time: number;
}

// Round 1 opens the tutorial, so it shows the welcome screen before its own intro.
function TutorialRoundOne({ roundNumber, totalScore, onComplete }: TutorialRoundProps) {
  const [overlay, setOverlay] = useState<"welcome" | "intro" | "map" | null>("welcome");
  const [guessed, setGuessed] = useState<Guessed>();
  const [resultsStep, setResultsStep] = useState(0);
  const dummyUsers = useDummyCosmetics(roundOneDummyUsers);
  // The guess timer starts once the intro closes and the player can look around.
  const startedAt = useRef<number>(undefined);

  if (!guessed) {
    return (
      <>
        <TutorialGuessing
          round={round}
          roundNumber={roundNumber}
          totalScore={totalScore}
          startLocked={true}
          onReady={() => setOverlay("map")}
          highlightGuessControls={overlay === "map"}
          onGuess={(guess) =>
            setGuessed({
              guess,
              ...scoreGuess(guess, round.location, round.maxDistanceKm),
              time: (Date.now() - (startedAt.current ?? Date.now())) / 1000,
            })
          }
        />
        {overlay === "welcome" && <TutorialWelcomeOverlay onContinue={() => setOverlay("intro")} />}
        {overlay === "intro" && (
          <RoundOneIntroOverlay
            roundNumber={roundNumber}
            onContinue={() => {
              startedAt.current = Date.now();
              setOverlay(null);
            }}
          />
        )}
        {overlay === "map" && <RoundOneMapOverlay />}
      </>
    );
  }

  return (
    <>
      <TutorialResults
        round={round}
        roundNumber={roundNumber}
        previousScore={totalScore}
        guess={guessed.guess}
        distance={guessed.distance}
        score={guessed.score}
        time={guessed.time}
        // The scoreboard step's overlay has no Continue, so it lets Space through; ignore it
        // until the results intro is done.
        onNext={() => resultsStep >= RESULTS_DONE_STEP && onComplete(guessed)}
        dummyUsers={dummyUsers}
        highlight={stepHighlights[resultsStep]}
        onNextStep={
          RESULTS_FREE_STEPS.includes(resultsStep)
            ? () => setResultsStep(resultsStep + 1)
            : undefined
        }
        // Locked until the scoreboard step asks for it.
        scoresDisabled={resultsStep < RESULTS_SCORES_STEP}
        onToggleScores={(open) => {
          if (open && resultsStep === RESULTS_SCORES_STEP) {
            setResultsStep(resultsStep + 1);
          }
        }}
      />
      <RoundOneResultsOverlays
        step={resultsStep}
        onContinue={() => setResultsStep(resultsStep + 1)}
      />
    </>
  );
}

export { TutorialRoundOne };
