"use client";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { GamePanel } from "@/features/game/components/game-panel";
import "@/app/game.css";
import { BasicMapWithMarker } from "@/features/maps/components/basic-map-with-marker";
import { api } from "@/services/api";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import type { MapBounds } from "@/features/maps/types/map-bounds";

const CombinedMap = dynamic(
  () => import("@/features/maps/components/combined-map").then((m) => m.CombinedMap),
  {
    ssr: false,
  },
);
interface GamePlayProps {
  correctLat: number;
  correctLng: number;
  time?: Date;
  timeLimit?: number;
  roundNumber: number;
  totalScore: number;
  NMPZ: boolean;
  mapBounds: MapBounds;
  cosmetics?: UserIconCosmetics;
  userLat?: number;
  userLng?: number;
  canGuess?: boolean;
  onTimeout?: () => void;
  onGuess?: () => void;
  rightFooter?: React.ReactNode;
  onPlonk?: (lat: number, lng: number) => void;
  offset?: number;
  pitch?: number;
  hideMap?: boolean;
  // Lifts the map and submit button above a page overlay to point them out.
  highlightGuessControls?: boolean;
  // Lifts the Back To Start button above a page overlay, with a bouncing arrow pointing at it.
  highlightBackToStart?: boolean;
  timerPaused?: boolean;
  highlightTimer?: boolean;
  hideBackToStart?: boolean;
  saveGuess?: (lat: number, lng: number) => Promise<void> | void;
  savePlonk?: (lat: number, lng: number) => Promise<void> | void;
}

function GamePlay({
  correctLat,
  correctLng,
  time,
  timeLimit,
  roundNumber,
  totalScore,
  NMPZ,
  mapBounds,
  canGuess = true,
  userLat,
  userLng,
  onTimeout,
  onGuess,
  rightFooter,
  onPlonk,
  offset = 0,
  cosmetics,
  saveGuess,
  savePlonk,
  pitch,
  hideMap = false,
  highlightGuessControls = false,
  highlightBackToStart = false,
  timerPaused = false,
  highlightTimer = false,
  hideBackToStart = false,
}: GamePlayProps) {
  const [lat, setLat] = useState<number | undefined>(userLat);
  const [lng, setLng] = useState<number | undefined>(userLng);
  const [submitted, setSubmitted] = useState<boolean>(!canGuess);
  const [reload, setReload] = useState<number>(0);

  const params = useParams();
  const matchId = Array.isArray(params.id) ? params.id[0] : params.id;

  function normalizeLng(lng: number) {
    return (((lng % 360) + 540) % 360) - 180;
  }

  function backToStart() {
    setReload((prev) => prev + 1);
  }

  async function submitGuess() {
    if (lat !== undefined && lng !== undefined && !submitted) {
      setSubmitted(true);
      try {
        if (saveGuess) {
          await saveGuess(lat, normalizeLng(lng));
        } else {
          await api.post("/game/guess", { lat: lat, lng: normalizeLng(lng), id: matchId });
        }
      } catch {}
      if (onGuess) {
        onGuess();
      }
    }
  }

  async function setPos(lat: number, lng: number) {
    if (!submitted) {
      const boundedLat = Math.max(-90, Math.min(90, lat));
      if (savePlonk) {
        await savePlonk(boundedLat, normalizeLng(lng));
      } else {
        await api.post("/game/plonk", {
          id: matchId,
          lng: normalizeLng(lng),
          lat: boundedLat,
        });
      }
      setLat(boundedLat);
      setLng(lng);
      if (onPlonk) {
        onPlonk(boundedLat, lng);
      }
    }
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lat !== undefined && lng !== undefined && event.code === "Space") {
        event.preventDefault();
        submitGuess();
      }
      if (event.code === "KeyR") {
        setReload((prev) => prev + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- submitGuess is recreated every render; the listener is rebound only when the guess changes
  }, [lat, lng]);

  return (
    <div color="bg-dark">
      <div className="absolute w-full">
        <GamePanel
          time={time}
          timeLimit={timeLimit}
          timeoutFunction={onTimeout}
          offset={offset}
          timerPaused={timerPaused}
          highlightTimer={highlightTimer}
          display={[
            { key: "SCORE", value: totalScore.toString() },
            { key: "ROUND", value: roundNumber.toString() },
          ]}
        />
      </div>
      <div className="streetview-map-container">
        <CombinedMap
          correctLat={correctLat}
          correctLng={correctLng}
          reload={reload}
          NMPZ={NMPZ}
          pitch={pitch}
          highlightMap={highlightGuessControls}
          map={
            hideMap ? null : (
              <BasicMapWithMarker
                lat={lat}
                lng={lng}
                setPos={setPos}
                mapBounds={mapBounds}
                cosmetics={cosmetics}
              />
            )
          }
        />
      </div>
      <div className="game-footer">
        <div className="footer-grid">
          <div className="footer-grid-left-elements">
            {!NMPZ && !hideBackToStart && (
              <button
                className={`back-to-start-button dark-hover-button ${highlightBackToStart ? "game-button-highlighted" : ""}`}
                onClick={backToStart}
              >
                {highlightBackToStart && (
                  // A long diagonal arrow, tip at the bottom left, so it reaches from the
                  // overlay text down to the button.
                  <svg className="back-to-start-pointer" viewBox="0 0 100 100" aria-hidden="true">
                    <path
                      d="M92 8 L12 88 M12 88 L12 56 M12 88 L44 88"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                Back To Start
              </button>
            )}
          </div>
          <div className="footer-grid-center-elements"></div>
          <div className="footer-grid-right-elements">
            {rightFooter ? (
              rightFooter
            ) : (
              <button
                onClick={submitGuess}
                disabled={lat !== undefined && lng !== undefined && !submitted ? false : true}
                className={`game-button ${highlightGuessControls ? "game-button-highlighted" : ""}`}
              >
                <b className="block">Submit</b>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export { GamePlay };
