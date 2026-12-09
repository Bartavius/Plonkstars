import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

import { ClickDemo } from "./click-demo";

interface RoundThreeIntroOverlayProps {
  roundNumber: number;
  onContinue: () => void;
}

function RoundThreeIntroOverlay({ roundNumber, onContinue }: RoundThreeIntroOverlayProps) {
  return (
    <TutorialInfoOverlay
      eyebrow={`Round ${roundNumber}`}
      title="Take a walk"
      onContinue={onContinue}
    >
      <p>
        Clues aren&apos;t always in view. <strong>Click the forward arrow</strong>, or{" "}
        <strong>anywhere on the road ahead</strong>, to walk forward.
      </p>
      <p>Keep going forward a few steps and see what you find!</p>
      <ClickDemo />
    </TutorialInfoOverlay>
  );
}

export { RoundThreeIntroOverlay };
