import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

interface RoundOneIntroOverlayProps {
  roundNumber: number;
  onContinue: () => void;
}

function RoundOneIntroOverlay({ roundNumber, onContinue }: RoundOneIntroOverlayProps) {
  return (
    <TutorialInfoOverlay
      eyebrow={`Round ${roundNumber}`}
      title="Look for clues"
      onContinue={onContinue}
    >
      <p>
        Study the street view for anything that hints at where you are: signs, architecture,
        landmarks, landscape, vegetation, and more.
      </p>
      <p>
        You think you know where you are? Great, hit <strong>I&apos;m Ready to Guess</strong>!
      </p>
    </TutorialInfoOverlay>
  );
}

export { RoundOneIntroOverlay };
