import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

import { DragDemo } from "./drag-demo";

interface RoundTwoIntroOverlayProps {
  roundNumber: number;
  onContinue: () => void;
}

function RoundTwoIntroOverlay({ roundNumber, onContinue }: RoundTwoIntroOverlayProps) {
  return (
    <TutorialInfoOverlay
      eyebrow={`Round ${roundNumber}`}
      title="Look around"
      onContinue={onContinue}
    >
      <p>
        You aren&apos;t stuck facing one way. <strong>Click and drag</strong> the street view to
        turn the camera and look in every direction.
      </p>
      <p>The best clue might be right behind you!</p>
      <DragDemo />
      <p>The map is already in there, so once you know where it is you can submit a guess!</p>
    </TutorialInfoOverlay>
  );
}

export { RoundTwoIntroOverlay };
