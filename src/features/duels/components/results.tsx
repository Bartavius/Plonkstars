import { useEffect, useState } from "react";

import { DuelsMapResult } from "@/features/maps/components/duels-map-results";

import { DuelsUIOverlay } from "./map-ui-overlay";
import "@/app/game.css";
import "./duels.css";
import "./results.css";
import { GuessFooter } from "./team-guess-footer";
import type { DuelsGuess } from "../types/duels-guess";
import type { DuelsTeam } from "../types/duels-team";
import type { DuelsUser } from "../types/duels-user";
interface DuelsResultsProps {
  teamGuesses: Record<string, DuelsGuess[]>;
  location: { lat: number; lng: number };
  users: Record<string, DuelsUser>;
  teams: Record<string, DuelsTeam>;
  startHP: number;
  roundNumber: number;
  multi: number;
  thisUser: string;
  teamHP: { [key: string]: { hp: number; prev_hp: number } };
  timeOffset: number;
  nextRoundTime: Date;
}

function DuelsResults({
  teamGuesses,
  location,
  users,
  teams,
  startHP,
  roundNumber,
  multi,
  thisUser,
  teamHP,
  timeOffset,
  nextRoundTime,
}: DuelsResultsProps) {
  const [timeLeft, setTimeLeft] = useState<number>(
    Math.max(0, nextRoundTime.getTime() - (new Date().getTime() + timeOffset)),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime() + timeOffset;
      setTimeLeft(Math.max(0, nextRoundTime.getTime() - now) / 1000);
    }, 100);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only countdown; nextRoundTime is a Date that may be recreated every render
  }, []);

  const guesses = Object.keys(teamGuesses).reduce<Record<string, DuelsGuess[][]>>((acc, teamId) => {
    acc[teamId] = [teamGuesses[teamId]];
    return acc;
  }, {});

  Object.keys(users).forEach(
    (u) => (users[u].user_cosmetics.user_team_color = teams[users[u].team]?.color),
  );

  const thisTeam = users[thisUser]?.team;
  const bestGuess = Object.keys(teamGuesses).filter((t) => teamHP[t].hp == teamHP[t].prev_hp);
  const bestTeam = Object.keys(teamGuesses).sort((a, b) => teamHP[b].hp - teamHP[a].hp);

  const leftTeam = thisTeam ?? bestGuess[0];
  const rightTeam =
    leftTeam !== bestGuess[0] ? bestGuess[0] : leftTeam !== bestTeam[0] ? bestTeam[0] : bestTeam[1];

  function getColor(color: number) {
    return `#${color.toString(16).padStart(6, "0")}`;
  }

  function createTooltips(guess: DuelsGuess) {
    const user = users[guess.user];
    if (user) {
      return (
        <div>
          <div className="duels-results-tooltips-name">{user.username}</div>
          <hr />
          <div>
            <b>Team</b>:{" "}
            <span className="outlined-text" style={{ color: getColor(teams[user.team]?.color) }}>
              {teams[user.team]?.name}
            </span>
          </div>
          <div>
            <b>Score</b>: {guess.score}
          </div>
          <div>
            <b>Distance</b>: {distanceString(guess.distance)}
          </div>
          <div>
            <b>Time</b>: {timeString(guess.time)}
          </div>
        </div>
      );
    }
  }

  function distanceString(distance: number) {
    const m = distance === undefined ? -1 : Math.round(distance * 1000);
    const km = Math.round(m / 10) / 100;
    const userDistance = km > 1 ? km : m;
    const units = km > 1 ? "km" : "m";
    return `${userDistance}${units}`;
  }

  function timeString(time: number) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.round(time % 60);
    return minutes > 0
      ? `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      : `${seconds}s`;
  }

  return (
    <div>
      <DuelsUIOverlay
        roundNumber={roundNumber}
        multi={multi}
        maxHealth={startHP}
        teams={teams}
        teamHP={teamHP}
        leftTeam={leftTeam}
        rightTeam={rightTeam}
      />
      <div className="duels-results-map-container">
        <DuelsMapResult
          locations={[location]}
          teamGuesses={guesses}
          teams={teams}
          users={users}
          createTooltips={createTooltips}
        />
      </div>
      <div className="duels-results-footer-grid">
        <div className="duels-results-footer-item col-span-2">
          <GuessFooter
            team={teams[leftTeam]}
            bestGuess={teamGuesses[leftTeam][0]}
            bestGuessUserCosmetics={users[teamGuesses[leftTeam][0]?.user]?.user_cosmetics}
          />
        </div>
        <div className="duels-results-footer-item-center">
          <div className="duels-results-footer-timer-header">Next Round in:</div>
          <div className="duels-results-footer-timer">{Math.round(timeLeft)}</div>
        </div>
        <div className="duels-results-footer-item col-span-2">
          <GuessFooter
            team={teams[rightTeam]}
            bestGuess={teamGuesses[rightTeam][0]}
            bestGuessUserCosmetics={users[teamGuesses[rightTeam][0]?.user]?.user_cosmetics}
          />
        </div>
      </div>
    </div>
  );
}

export { DuelsResults };
