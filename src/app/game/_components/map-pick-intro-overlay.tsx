import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";

function MapPickIntroOverlay() {
  return (
    <TutorialInfoOverlay eyebrow="Before you play" title="Pick a map">
      <p>
        Every game takes place on a <strong>map</strong>, a collection of locations from around the
        world. The map you choose decides where you could end up!
      </p>
      <p>
        Click the <strong>Map Name</strong> button to browse the available maps.
      </p>
    </TutorialInfoOverlay>
  );
}

export { MapPickIntroOverlay };
