import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

interface RoundThreeLostOverlayProps {
  onContinue: () => void;
}

// Shown after the intro; the Back To Start button is lifted above it.
function RoundThreeLostOverlay({ onContinue }: RoundThreeLostOverlayProps) {
  return (
    <TutorialInfoOverlay eyebrow="Got lost?" title="Back to start" onContinue={onContinue}>
      <p>
        Wandered too far? Click <strong>Back To Start</strong> in the bottom left to jump back to
        where you began.
      </p>
      <p>
        Your score is based on the <strong>starting location</strong>, not where you walked to, so
        guess where you began!
      </p>
    </TutorialInfoOverlay>
  );
}

export { RoundThreeLostOverlay };
