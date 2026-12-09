import { useState } from "react";

import { GamePlay } from "@/features/challenge/components/gameplay";
import type { LatLng } from "@/features/maps/types/lat-lng";
import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";
import { useTutorialPlayer } from "@/app/tutorial/_hooks/use-tutorial-player";

interface TutorialGuessingProps {
  round: TutorialRound;
  roundNumber: number;
  totalScore: number;
  onGuess: (guess: LatLng) => void;
  // Hide the guessing map until the player clicks the ready button.
  startLocked?: boolean;
  onReady?: () => void;
  highlightGuessControls?: boolean;
  highlightBackToStart?: boolean;
  // Back To Start stays hidden until the round that teaches it.
  showBackToStart?: boolean;
  // Countdown passthrough: `time` is the deadline and `timeLimit` the total seconds.
  time?: Date;
  timeLimit?: number;
  onTimeout?: () => void;
  // Shows the timer full and not counting down, e.g. under an intro overlay.
  timerPaused?: boolean;
  highlightTimer?: boolean;
  onPlonk?: (lat: number, lng: number) => void;
}

function TutorialGuessing({
  round,
  roundNumber,
  totalScore,
  onGuess,
  startLocked = false,
  onReady,
  highlightGuessControls = false,
  highlightBackToStart = false,
  showBackToStart = false,
  time,
  timeLimit,
  onTimeout,
  timerPaused = false,
  highlightTimer = false,
  onPlonk,
}: TutorialGuessingProps) {
  const { cosmetics } = useTutorialPlayer();
  const [locked, setLocked] = useState(startLocked);

  return (
    <GamePlay
      correctLat={round.location.lat}
      correctLng={round.location.lng}
      roundNumber={roundNumber}
      totalScore={totalScore}
      NMPZ={round.nmpz}
      pitch={round.pitch}
      mapBounds={round.mapBounds}
      cosmetics={cosmetics}
      savePlonk={() => {}}
      saveGuess={(lat, lng) => onGuess({ lat, lng })}
      hideMap={locked}
      highlightGuessControls={highlightGuessControls}
      highlightBackToStart={highlightBackToStart}
      hideBackToStart={!showBackToStart}
      time={time}
      timeLimit={timeLimit}
      onTimeout={onTimeout}
      timerPaused={timerPaused}
      highlightTimer={highlightTimer}
      onPlonk={onPlonk}
      rightFooter={
        locked ? (
          <button
            onClick={() => {
              setLocked(false);
              onReady?.();
            }}
            className="game-button"
          >
            <b className="block">I&apos;m Ready to Guess</b>
          </button>
        ) : undefined
      }
    />
  );
}

export { TutorialGuessing };
