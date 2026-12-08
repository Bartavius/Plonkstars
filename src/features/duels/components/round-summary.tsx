import type { DuelsSummaryGuess } from "@/features/duels/types/duels-guess";

interface DuelsRoundSummaryProps {
  teamGuesses: Record<string, DuelsSummaryGuess[][]>;
  round: number;
  setDisplayRound: (round: number | undefined) => void;
}

function DuelsRoundSummary({ round }: DuelsRoundSummaryProps) {
  return <div>Round {round}</div>;
}

export { DuelsRoundSummary };
