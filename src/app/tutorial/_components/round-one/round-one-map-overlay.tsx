import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";
import { TutorialMapSettings } from "@/app/tutorial/_components/common/tutorial-map-settings";

// Stays up until the guess is submitted; the map and submit button are lifted above it.
function RoundOneMapOverlay() {
  return (
    <TutorialInfoOverlay eyebrow="The map" title="Make your guess">
      <p>Here is the map! Hover over it to make it bigger.</p>
      <ul>
        <li>Scroll to zoom, and drag to move around.</li>
        <li>
          Click to drop your pin. Misclicked? No worries, you can always click again to edit your
          guess.
        </li>
        <li>
          Hit <strong>Submit</strong> (or press <strong>Space</strong>) to lock in your guess.
        </li>
      </ul>
      <p>
        The closer your pin is to the real spot, the more points you will get, so make sure to be as
        accurate as possible!
      </p>
      <p>
        Don&apos;t like how your map looks? You can change it here, or anytime later on the
        Customizations page.
      </p>
      <TutorialMapSettings />
    </TutorialInfoOverlay>
  );
}

export { RoundOneMapOverlay };
