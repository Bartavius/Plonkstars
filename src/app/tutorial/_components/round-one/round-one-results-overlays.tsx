import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

type ResultsHighlight = "score" | "scores" | "next" | undefined;

// Step 1 has no overlay: the screen is free to explore, and the center button reads Next Step
// instead of Next Round. Step 3 has no Continue: opening the scoreboard finishes the results
// intro (step 4), leaving the normal Next Round button.
const RESULTS_FREE_STEPS = [1];
const RESULTS_SCORES_STEP = 3;
const RESULTS_DONE_STEP = 4;
const stepHighlights: ResultsHighlight[] = [undefined, undefined, "score", "scores"];

interface RoundOneResultsOverlaysProps {
  step: number;
  onContinue: () => void;
}

function RoundOneResultsOverlays({ step, onContinue }: RoundOneResultsOverlaysProps) {
  if (step === 0) {
    return (
      <TutorialInfoOverlay eyebrow="Results" title="How did you do?" onContinue={onContinue}>
        <p>
          After every round, the map shows your pin and the real location, so you can see exactly
          how close you got. Clicking on the pin will show you the street view coverage again, so
          you can review what clues you missed! You will also be able to see other players&apos;
          guesses, hover over their avatar to see their names.
        </p>
        <p>
          Once you are done exploring, click <strong>Next Step</strong>.
        </p>
      </TutorialInfoOverlay>
    );
  }

  if (RESULTS_FREE_STEPS.includes(step) || step >= RESULTS_DONE_STEP) {
    return null;
  }

  if (step === 2) {
    return (
      <TutorialInfoOverlay eyebrow="Results" title="Score and distance" onContinue={onContinue}>
        <p>
          Along the bottom you&apos;ll see how far off you were and the points you earned this
          round. A perfect guess is worth <strong>5,000</strong> points.
        </p>
        <p>The total at the top adds up your score across every round.</p>
      </TutorialInfoOverlay>
    );
  }

  if (step === RESULTS_SCORES_STEP) {
    return (
      <TutorialInfoOverlay eyebrow="Results" title="See the scoreboard">
        <p>
          Click <strong>Show Scores</strong> to see how everyone did. Players are ranked by their
          total score, next to their score, distance and time for this round.
        </p>
        <p>
          Once you&apos;re ready, click <strong>Next Round</strong> (or press <strong>Space</strong>
          ) to start the next one.
        </p>
      </TutorialInfoOverlay>
    );
  }

  return null;
}

export {
  RoundOneResultsOverlays,
  RESULTS_DONE_STEP,
  RESULTS_FREE_STEPS,
  RESULTS_SCORES_STEP,
  stepHighlights,
  type ResultsHighlight,
};
