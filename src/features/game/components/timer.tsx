import { useEffect, useState } from "react";

import { colorGradient } from "@/lib/color-gradient";
import "./timer.css";
interface TimerProps {
  time?: Date;
  timeLimit: number;
  offset?: number;
  timeoutFunction?: () => void;
  // Shows the full time limit without counting down or timing out.
  paused?: boolean;
}

function Timer({ time, timeLimit, offset = 0, timeoutFunction, paused = false }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [percentRemaining, setPercentRemaining] = useState<number>(1);
  useEffect(() => {
    if (paused || !time) {
      setTimeLeft(timeLimit);
      setPercentRemaining(1);
      return;
    }

    function updateTimer() {
      if (!time) {
        return;
      }
      const now = new Date().getTime() + offset;
      const remaining = (time.getTime() - now) / 1000;
      setTimeLeft(Math.max(remaining, 0));
      setPercentRemaining(Math.max(remaining, 0) / timeLimit);
      if (remaining < -1) {
        if (timeoutFunction) {
          timeoutFunction();
        }
        clearInterval(intervalId);
      }
    }
    const intervalId = setInterval(updateTimer, 100);
    updateTimer();
    return () => clearInterval(intervalId);
  }, [time, timeLimit, timeoutFunction, paused, offset]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = Math.floor(timeLeft % 60);

  return (
    <div className="timer-container">
      <div
        className="timer-fill"
        style={{
          maxWidth: `${percentRemaining * 100}%`,
          background: colorGradient({ percent: percentRemaining }),
          zIndex: 1,
        }}
      />

      <div className="timer-box relative">
        {timeLeft >= 0 && (
          <div className="timer-text">
            {hours != 0 && <label>{hours}:</label>}
            {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
          </div>
        )}
        {timeLeft < 0 && <b className="timer-text">00:00</b>}
      </div>
    </div>
  );
}

export { Timer };
