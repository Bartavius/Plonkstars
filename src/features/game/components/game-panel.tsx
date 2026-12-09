import { Timer } from "./timer";
import { ScoreDisplay } from "./score-display";
import "./game-panel.css";
interface GamePanelProps {
  time?: Date;
  timeLimit?: number;
  timeoutFunction?: () => void;
  display: [{ key: string; value: string }, { key: string; value: string }];
  offset?: number;
  // Shows the timer at its full limit, not counting down.
  timerPaused?: boolean;
  // Lifts the timer above a page overlay to point it out.
  highlightTimer?: boolean;
}

function GamePanel({
  time,
  timeLimit,
  timeoutFunction,
  display,
  offset = 0,
  timerPaused = false,
  highlightTimer = false,
}: GamePanelProps) {
  return (
    <div className="game-panel">
      <div className="score-wrapper">
        <ScoreDisplay display={display} />
      </div>
      <div>
        {(time || timerPaused) && timeLimit && (
          <div className={highlightTimer ? "relative game-lifted" : undefined}>
            <Timer
              time={time}
              timeLimit={timeLimit}
              timeoutFunction={timeoutFunction}
              offset={offset}
              paused={timerPaused}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export { GamePanel };
