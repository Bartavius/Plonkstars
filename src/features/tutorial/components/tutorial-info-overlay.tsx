import { Sigmar } from "next/font/google";

import { TutorialOverlay } from "./tutorial-overlay";
import "./tutorial-info-overlay.css";

const sigmar = Sigmar({ subsets: ["latin"], weight: "400" });

interface TutorialInfoOverlayProps {
  eyebrow: string;
  title: string;
  onContinue?: () => void;
  // Widens the body for content that needs room, like side-by-side cards.
  wide?: boolean;
  children: React.ReactNode;
}

function TutorialInfoOverlay({
  eyebrow,
  title,
  onContinue,
  wide = false,
  children,
}: TutorialInfoOverlayProps) {
  return (
    <TutorialOverlay labelledBy="tutorial-info-title" onContinue={onContinue}>
      <p className="tutorial-info-eyebrow">{eyebrow}</p>
      <h2 id="tutorial-info-title" className={`${sigmar.className} tutorial-info-title`}>
        {title}
      </h2>
      <div className={`tutorial-info-body ${wide ? "tutorial-info-body-wide" : ""}`}>
        {children}
      </div>
    </TutorialOverlay>
  );
}

export { TutorialInfoOverlay };
