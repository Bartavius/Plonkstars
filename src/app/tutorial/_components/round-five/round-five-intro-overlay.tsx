import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

interface RoundFiveIntroOverlayProps {
  roundNumber: number;
  onContinue: () => void;
}

function RoundFiveIntroOverlay({ roundNumber, onContinue }: RoundFiveIntroOverlayProps) {
  return (
    <TutorialInfoOverlay
      eyebrow={`Round ${roundNumber}`}
      title="Final round"
      onContinue={onContinue}
    >
      <p>
        Now use everything you&apos;ve learned to figure out where this is: look around, walk
        around, and beat the clock.
      </p>
      <p>
        <strong>Good luck, have fun!</strong>
      </p>
    </TutorialInfoOverlay>
  );
}

export { RoundFiveIntroOverlay };
