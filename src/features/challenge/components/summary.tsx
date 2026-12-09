"use client";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { UserIcon } from "@/features/user/components/user-icon";
import "./summary.css";
import { Table } from "@/components/primitives/table";
import type { SummaryUser } from "@/features/challenge/types/game-summary";

import { ScoreBox } from "./score-box";

const BasicMapResult = dynamic(
  () => import("@/features/maps/components/basic-map-result").then((m) => m.BasicMapResult),
  {
    ssr: false,
  },
);

interface Location {
  lat: number;
  lng: number;
}
interface SummaryProps {
  locations: Location[];
  data: SummaryUser[];
  user: string;
  children?: React.ReactNode;
  mapHeight?: number;
  leaderboard?: boolean;
}

function Summary({
  locations,
  data,
  user,
  children,
  mapHeight = 70,
  leaderboard = false,
}: SummaryProps) {
  //will need to set total number of rounds that pop up (click more at the bottom), limit of...10 per?
  const guesses = [...Array(locations.length).keys()].map((index) => {
    return data.map((u) => {
      return { ...u.guesses[index], user: u.user };
    });
  });

  const [displayedLocation, setDisplayedLocation] = useState<Location[]>(locations);
  const [displayedGuesses, setDisplayedGuesses] = useState(guesses);
  const [highlighted, setHighlighted] = useState<number>(0);
  const router = useRouter();

  const userStats = guesses.map((round) => {
    return round.find((guess) => guess.user.username === user)!;
  });
  const userDisplay = displayedGuesses.map((round) => {
    return round.find((guess) => guess.user.username === user)!;
  });

  const overallStats = data.find((score) => score.user.username === user)!;
  function distanceString(distance: number) {
    if (distance === undefined) {
      return "N/A";
    }
    const m = Math.round(distance * 1000);
    const km = Math.round(m / 10) / 100;
    const num = km > 1 ? km : m;
    const unit = km > 1 ? "km" : "m";
    return `${num}${unit}`;
  }

  function timeString(time: number) {
    if (time === undefined) {
      return "Timed Out";
    }
    const minutes = Math.floor(time / 60);
    const seconds = Math.round(time % 60);
    return minutes > 0
      ? `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      : `${seconds}s`;
  }

  const keys: Record<string, React.ReactNode> = {
    total: <div className={highlighted === 0 ? "text-white" : ""}>Total</div>,
  };
  const leaderboardHTML =
    leaderboard &&
    data.map((scores, index) => {
      const map = scores.guesses.reduce<Record<string, React.ReactNode>>((acc, guess, index) => {
        acc[`Round ${index + 1}`] = <ScoreBox data={guess} />;
        keys[`Round ${index + 1}`] = (
          <div className={highlighted === index + 1 ? "text-white" : ""}>Round {index + 1}</div>
        );
        return acc;
      }, {});
      const rank = scores.rank ? scores.rank : index + 1;
      map.total = <ScoreBox data={scores} />;
      map.heading = (
        <div className="summary-rank-box">
          <div className="rank-number-text">
            #{rank}
            <UserIcon data={scores.user.user_cosmetics} className="summary-leaderboard-avatar" />
          </div>
          <div className="user-name-text">{scores.user.username}</div>
        </div>
      );
      if (scores.user.username === user) {
        map.style = "summary-highlight-self-row";
      }
      return map;
    });

  function clickHeader(column: number) {
    setHighlighted(column);
    const round = column - 1;
    router.push("#map-summary");
    if (round < 0) {
      setDisplayedGuesses(guesses);
      setDisplayedLocation(locations);
    } else {
      setDisplayedGuesses([guesses[round]]);
      setDisplayedLocation([locations[round]]);
    }
  }

  useEffect(() => {
    setHighlighted(0);
    setDisplayedGuesses(guesses);
    setDisplayedLocation(locations);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset the view only when the leaderboard changes, not when guesses/locations get new array identities
  }, [leaderboard]);
  return (
    <div>
      <div id="map-summary" className="map-container absolute">
        <BasicMapResult
          markers={displayedLocation.map((location, index) => {
            return {
              correct: location,
              users: leaderboard ? displayedGuesses[index] : [userDisplay[index]],
            };
          })}
          user={user}
          height={mapHeight}
        />
      </div>
      <div className="mx-auto p-6 bg-main-dark shadow-lg rounded-lg">
        {children}
        {leaderboard ? (
          <Table
            data={leaderboardHTML || []}
            onClickHeader={clickHeader}
            headers={keys}
            rowHeader="heading"
            className="table-leaderboard-style"
          />
        ) : (
          <div>
            <div className="mt-5">
              <a
                href="#map-summary"
                className="flex mx-20 justify-between items-center bg-accent1 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200"
                onClick={() => {
                  setDisplayedGuesses(guesses);
                  setDisplayedLocation(locations);
                }}
              >
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-dark">Overall Stats</span>
                  <span className="text-dark text-sm">⏳ {timeString(overallStats.time)}</span>
                </div>
                <div className="text-right">
                  <span className="block text-lg font-bold text-red">{overallStats.score} pts</span>
                  <span className="text-dark text-sm">
                    {overallStats.distance && `📍 ${distanceString(overallStats.distance)} away`}
                  </span>
                </div>
              </a>
            </div>
            <ul className="space-y-4 my-5">
              {userStats.map((guess, index) => (
                <li key={index}>
                  <a
                    href="#map-summary"
                    className="flex mx-20 justify-between items-center bg-accent1 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200"
                    onClick={() => {
                      setDisplayedGuesses([guesses[index]]);
                      setDisplayedLocation([locations[index]]);
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="text-lg font-semibold text-dark">Round {index + 1}</span>
                      <span className="text-dark text-sm">
                        ⏳ {guess.time ? timeString(guess.time) : "Timed Out"}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-lg font-bold text-red">{guess.score} pts</span>
                      <span className="text-dark text-sm">
                        {guess.distance && `📍 ${distanceString(guess.distance)} away`}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export { Summary };
