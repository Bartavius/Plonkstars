import { formatDistance, formatTime } from "@/features/challenge/lib/format-guess";
import type { RoundResultUser } from "@/features/challenge/types/round-results";
import { UserIcon } from "@/features/user/components/user-icon";

import "./results.css";

interface ScoreAccordionProps {
  open: boolean;
  className?: string;
  guesses: RoundResultUser[];
  user?: string;
}

function ScoreAccordion({ open, className = "", guesses, user }: ScoreAccordionProps) {
  return (
    <div className={`${className} leaderboard-accordion`}>
      {open && (
        <div className="scoreboard">
          <div className="scoreboard-grid scoreboard-header" aria-hidden="true">
            <span />
            <span>Player</span>
            <span className="scoreboard-right">Round</span>
            <span className="scoreboard-right">Total</span>
          </div>
          <ol className="scoreboard-rows">
            {guesses.map((guess) => {
              const isSelf = guess.user.username === user;
              return (
                <li
                  key={guess.user.username}
                  className={`scoreboard-grid scoreboard-row${isSelf ? " scoreboard-row-self" : ""}`}
                >
                  <span className={`scoreboard-rank scoreboard-rank-${guess.rank}`}>
                    {guess.rank}
                  </span>
                  <div className="scoreboard-player">
                    <UserIcon data={guess.user.user_cosmetics} className="scoreboard-avatar" />
                    <span className="scoreboard-name" title={guess.user.username}>
                      {guess.user.username}
                    </span>
                    {isSelf && <span className="scoreboard-you">You</span>}
                  </div>
                  <div className="scoreboard-right">
                    <div className="scoreboard-round-score">
                      {guess.guess.score.toLocaleString()}
                    </div>
                    <div className="scoreboard-meta">
                      {formatDistance(guess.guess.distance)} · {formatTime(guess.guess.time)}
                    </div>
                  </div>
                  <div className="scoreboard-right scoreboard-total">
                    {guess.score.toLocaleString()}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}

export { ScoreAccordion };
