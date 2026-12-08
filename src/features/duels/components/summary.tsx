"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { DuelsMapResult } from "@/features/maps/components/duels-map-results";
import type { DuelsGuess, DuelsSummaryGuess } from "@/features/duels/types/duels-guess";
import type { DuelsTeam } from "@/features/duels/types/duels-team";
import type { DuelsUser } from "@/features/duels/types/duels-user";

import { DuelsRoundSummary } from "./round-summary";
import "./summary.css";
import { DuelsTeamBox } from "./team-box";
import { DuelsTeamSummary } from "./team-summary";
interface DuelsSummaryProps {
  users: Record<string, DuelsUser>;
  thisUser: string;
  teams: Record<string, DuelsTeam>;
  teamHP: { [key: string]: number[] };
  startHP: number;
  teamGuesses: Record<string, DuelsSummaryGuess[][]>;
  locations: { lat: number; lng: number }[];
  view: "team" | "round";
  setView: (value: "team" | "round") => void;
  children?: React.ReactNode;
}

function DuelsSummary({
  users,
  thisUser,
  teams,
  teamHP,
  startHP,
  teamGuesses,
  locations,
  view,
  setView,
  children,
}: DuelsSummaryProps) {
  const router = useRouter();
  const teamPlacements = Object.keys(teams).sort((a, b) => {
    if (teamHP[b].length != teamHP[a].length) {
      return teamHP[b].length - teamHP[a].length;
    } else {
      let index = teamHP[a].length - 1;
      while (teamHP[a][index] === teamHP[b][index] && index >= 0) {
        index -= 1;
      }
      return teamHP[b][index] - teamHP[a][index];
    }
  });

  const winningTeam = teamPlacements[0];
  const thisTeam = users[thisUser]?.team ?? winningTeam;

  const numRounds = locations.length;
  const bestGuesses = Array(numRounds).fill(null);

  teamPlacements.forEach((teamId) => {
    teamGuesses[teamId].forEach((roundGuesses, roundIndex) => {
      roundGuesses.forEach((guess) => {
        if (bestGuesses[roundIndex] === null || guess.distance < bestGuesses[roundIndex].distance) {
          bestGuesses[roundIndex] = guess;
        }
      });
    });
  });

  const roundsWon = teamPlacements.reduce<Record<string, number[]>>((acc, teamId) => {
    acc[teamId] = teamHP[teamId].reduce<[number, number[]]>(
      (acc, hp, idx) => {
        if (hp == acc[0]) {
          acc[1].push(idx);
        }
        return [hp, acc[1]];
      },
      [startHP, []],
    )[1];
    return acc;
  }, {});

  const [displayedGuesses, setDisplayedGuesses] =
    useState<Record<string, DuelsSummaryGuess[][]>>(teamGuesses);
  const [displayedLocations, setDisplayedLocations] =
    useState<{ lat: number; lng: number }[]>(locations);
  const [displayRound, setDisplayRound] = useState<number>(1);

  function getColor(color: number) {
    return `#${color.toString(16).padStart(6, "0")}`;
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

  function selectRound(round: number | undefined) {
    if (round != displayRound) {
      router.push("#duels-map-summary");
    }
    if (round === undefined) {
      setDisplayedGuesses(teamGuesses);
      setDisplayedLocations(locations);
      setView("team");
    } else {
      const newGuesses: Record<string, DuelsSummaryGuess[][]> = {};
      Object.keys(teamGuesses).forEach((teamId) => {
        if (teamGuesses[teamId][round] !== undefined) {
          newGuesses[teamId] = [teamGuesses[teamId][round]];
        }
      });
      setDisplayedGuesses(newGuesses);
      setDisplayedLocations([locations[round]]);
      setDisplayRound(round);
      setView("round");
    }
  }

  useEffect(() => {
    selectRound(view === "team" ? undefined : displayRound);
  }, [view]);

  return (
    <div>
      <div className="w-full h-[90dvh]" id="duels-map-summary">
        <DuelsMapResult
          locations={displayedLocations}
          teamGuesses={displayedGuesses}
          teams={teams}
          users={users}
          createTooltips={createTooltips}
          showRound={view === "team"}
        />
      </div>
      <div className="relative">
        {children}
        {view === "team" ? (
          <DuelsTeamSummary
            users={users}
            thisUser={thisUser}
            teams={teams}
            teamHP={teamHP}
            startHP={startHP}
            teamGuesses={teamGuesses}
            locations={locations}
            router={router}
            setDisplayRound={selectRound}
          />
        ) : (
          <DuelsRoundSummary
            teamGuesses={teamGuesses}
            round={displayRound}
            setDisplayRound={selectRound}
          />
        )}
      </div>
    </div>
  );
}

export { DuelsSummary };
