import type { TutorialRoundResult } from "./tutorial-round-result";

export interface TutorialRoundProps {
  roundNumber: number;
  totalScore: number;
  onComplete: (result: TutorialRoundResult) => void;
}
