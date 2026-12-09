import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

interface SummaryIntroOverlayProps {
  onContinue: () => void;
}

function SummaryIntroOverlay({ onContinue }: SummaryIntroOverlayProps) {
  return (
    <TutorialInfoOverlay eyebrow="Game over" title="Game summary" onContinue={onContinue}>
      <p>
        This is the <strong>summary page</strong>. Here you can look back at every round of the game
        and see how well everyone did.
      </p>
      <p>
        The <strong>leaderboard</strong> ranks players by total score. Switch to{" "}
        <strong>Your Stats</strong> for a round-by-round look at your own guesses.
      </p>
      <p>
        When you&apos;re ready, hit <strong>Play</strong> to start your first game!
      </p>
    </TutorialInfoOverlay>
  );
}

export { SummaryIntroOverlay };
