import { useEffect, useState } from "react";

import { CombinedMap } from "@/features/maps/components/combined-map";
import { TeamGuessingMap } from "@/features/maps/components/team-guessing-map";
import "@/app/game.css";
import { api } from "@/services/api";
import type { RoundInfo } from "@/features/game/types/round-info";

import { DuelsUIOverlay } from "./map-ui-overlay";
import type { DuelsStateTeam } from "../types/duels-state-team";
import type { DuelsUser } from "../types/duels-user";
import type { TeamMarker } from "../types/team-marker";
interface DuelsGameplayProps {
  id: string;
  users: Record<string, DuelsUser>;
  thisUser: string;
  teams: Record<string, DuelsStateTeam>;
  teamPlonks: Record<string, TeamMarker>;
  teamGuesses: Record<string, TeamMarker>;
  // The backend sends `nmpz`; this spelling never matches, so duels ignores NMPZ. Kept as-is to avoid a behavior change.
  roundInfo: RoundInfo & { NMPZ?: boolean };
  spectator?: boolean;
  canGuess?: boolean;
  guesses: number;
  maxGuesses: number;
  multi: number;
  maxHealth: number;
  endTime?: Date;
  timeLimit?: number;
  timeOffset?: number;
}

function DuelsGameplay({
  id,
  users,
  thisUser,
  teams,
  teamPlonks,
  teamGuesses,
  roundInfo,
  spectator,
  canGuess,
  guesses,
  maxGuesses,
  multi,
  maxHealth,
  endTime,
  timeLimit,
  timeOffset = 0,
}: DuelsGameplayProps) {
  const [guessed, setGuessed] = useState<boolean>(canGuess === false);
  const [reload, setReload] = useState<number>(0);
  const [rightTeamIndex, setrightTeamIndex] = useState<number>(0);

  const thisTeam =
    users[thisUser]?.team ??
    Object.keys(teams).reduce((bestTeam: string | undefined, team) => {
      if (!bestTeam) {
        return team;
      }
      if (teams[bestTeam].hp < teams[team].hp) {
        return team;
      }
    }, Object.keys(teams)[0]);
  const teamsToDisplay = Object.keys(teams).filter((t) => t != thisTeam && teams[t].hp > 0);

  useEffect(() => {}, []);

  function backToStart() {
    setReload((prev) => prev + 1);
  }

  function mapPlonk(lat: number, lng: number) {
    api.post("/game/plonk", {
      id,
      lng: (((lng % 360) + 540) % 360) - 180,
      lat: Math.max(-90, Math.min(90, lat)),
    });
  }

  function submitGuess() {
    api.post("/game/guess", {
      id,
    });
    setGuessed(true);
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        submitGuess();
      }
      if (event.code === "KeyR") {
        setReload((prev) => prev + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    function rotateTeam() {
      setrightTeamIndex((prev) => (prev + 1) % Math.max(teamsToDisplay.length, 1));
    }
    const intervalId = setInterval(rotateTeam, 5000);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only: bind keys and start the rotation interval once; submitGuess is recreated every render
  }, []);

  return (
    <div color="bg-dark">
      <DuelsUIOverlay
        time={endTime}
        timeLimit={timeLimit}
        timeOffset={timeOffset}
        roundNumber={roundInfo.round}
        multi={multi}
        maxHealth={maxHealth}
        teams={teams}
        leftTeam={thisTeam}
        rightTeam={teamsToDisplay[rightTeamIndex]}
      />
      <div className="streetview-map-container">
        <CombinedMap
          correctLat={roundInfo.lat}
          correctLng={roundInfo.lng}
          reload={reload}
          NMPZ={roundInfo.NMPZ!}
          map={
            spectator ? null : (
              <TeamGuessingMap
                users={users}
                plonks={teamPlonks}
                guesses={teamGuesses}
                mapBounds={roundInfo.map_bounds}
                onClick={mapPlonk}
              />
            )
          }
        />
      </div>
      <div className="game-footer">
        <div className="footer-grid">
          <div className="footer-grid-left-elements">
            {!roundInfo.NMPZ && (
              <button className="back-to-start-button dark-hover-button" onClick={backToStart}>
                Back To Start
              </button>
            )}
          </div>
          <div className="footer-grid-center-elements"></div>
          <div className="footer-grid-right-elements">
            {guessed ? (
              <div className="border border-gray-300 bg-white shadow-md rounded-full text-base font-semibold text-gray-800 mr-4 flex justify-center items-center px-5 py-1.5">
                {guesses}/{maxGuesses} guesses
              </div>
            ) : (
              <button onClick={submitGuess} disabled={!canGuess} className="game-button">
                <b className="block">Submit</b>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export { DuelsGameplay };
