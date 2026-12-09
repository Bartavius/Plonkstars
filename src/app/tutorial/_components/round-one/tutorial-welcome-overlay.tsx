import { Sigmar } from "next/font/google";

import { TutorialOverlay } from "@/features/tutorial/components/tutorial-overlay";
import "./tutorial-welcome-overlay.css";

const sigmar = Sigmar({ subsets: ["latin"], weight: "400" });

interface TutorialWelcomeOverlayProps {
  onContinue: () => void;
}

function TutorialWelcomeOverlay({ onContinue }: TutorialWelcomeOverlayProps) {
  return (
    <TutorialOverlay labelledBy="tutorial-welcome-title" onContinue={onContinue}>
      <h1 id="tutorial-welcome-title" className={`${sigmar.className} tutorial-welcome-title`}>
        Welcome to <span className="text-red">Plonk</span>Stars!
      </h1>
      <div className="tutorial-welcome-divider" />
      <p className="tutorial-welcome-subtitle">A geolocation guessing game</p>
    </TutorialOverlay>
  );
}

export { TutorialWelcomeOverlay };
