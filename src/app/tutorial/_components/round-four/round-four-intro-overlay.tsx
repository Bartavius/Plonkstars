import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

import { ROUND_FOUR_TIME_LIMIT } from "./round-four-config";

interface RoundFourIntroOverlayProps {
  roundNumber: number;
  onContinue: () => void;
}

function RoundFourIntroOverlay({ roundNumber, onContinue }: RoundFourIntroOverlayProps) {
  return (
    <TutorialInfoOverlay
      eyebrow={`Round ${roundNumber}`}
      title="Beat the clock"
      onContinue={onContinue}
    >
      <p>
        From here on, rounds have a <strong>time limit</strong>, shown by the timer at the top.
        Collect clues fast, and make your guess before time runs out!
      </p>
      <p>
        The timer up there is just a preview. Your <strong>{ROUND_FOUR_TIME_LIMIT} seconds</strong>{" "}
        start when you click continue.
      </p>
      <p>
        When time runs out, your pin is gets submitted wherever it is. No pin means no points, so
        drop one early and move it as you learn more!
      </p>
    </TutorialInfoOverlay>
  );
}

export { RoundFourIntroOverlay };
