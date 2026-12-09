import { useEffect } from "react";

import "./tutorial-overlay.css";

interface TutorialOverlayProps {
  labelledBy: string;
  // Omit to keep the overlay up until the parent removes it.
  onContinue?: () => void;
  children: React.ReactNode;
}

function TutorialOverlay({ labelledBy, onContinue, children }: TutorialOverlayProps) {
  useEffect(() => {
    if (!onContinue) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.code === "Enter" || event.code === "Space") {
        // Capture phase + stopPropagation keeps the game screens' own Space shortcuts from firing.
        event.preventDefault();
        event.stopPropagation();
        onContinue!();
      }
    }

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [onContinue]);

  return (
    <div
      className={`tutorial-overlay ${onContinue ? "tutorial-overlay-dismissable" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={onContinue}
    >
      <div className="tutorial-overlay-content">
        {children}
        {onContinue && <p className="tutorial-overlay-continue">Click to continue</p>}
      </div>
    </div>
  );
}

export { TutorialOverlay };
