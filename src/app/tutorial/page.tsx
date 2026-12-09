"use client";

import { useState } from "react";

import { TutorialRoundOne } from "./_components/round-one/tutorial-round-one";
import { TutorialRoundTwo } from "./_components/round-two/tutorial-round-two";
import { TutorialRoundThree } from "./_components/round-three/tutorial-round-three";
import { TutorialRoundFour } from "./_components/round-four/tutorial-round-four";
import { TutorialRoundFive } from "./_components/round-five/tutorial-round-five";
import { TutorialSummary } from "./_components/summary/tutorial-summary";
import type { TutorialRoundProps } from "./_types/tutorial-round-props";
import type { TutorialRoundResult } from "./_types/tutorial-round-result";

const rounds: ((props: TutorialRoundProps) => React.ReactNode)[] = [
  TutorialRoundOne,
  TutorialRoundTwo,
  TutorialRoundThree,
  TutorialRoundFour,
  TutorialRoundFive,
];

// Runs entirely client-side, without auth or API calls, so it works even when the backend
// is down. Cached user data is used when present, falling back to the stored demo avatar.
export default function TutorialPage() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [results, setResults] = useState<TutorialRoundResult[]>([]);

  if (roundIndex >= rounds.length) {
    return <TutorialSummary results={results} />;
  }

  const Round = rounds[roundIndex];
  const totalScore = results.reduce((total, result) => total + result.score, 0);

  function handleComplete(result: TutorialRoundResult) {
    setResults([...results, result]);
    setRoundIndex(roundIndex + 1);
  }

  return (
    <Round
      key={roundIndex}
      roundNumber={roundIndex + 1}
      totalScore={totalScore}
      onComplete={handleComplete}
    />
  );
}
