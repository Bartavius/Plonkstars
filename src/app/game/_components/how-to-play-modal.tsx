import { useRouter } from "next/navigation";

import { Modal } from "@/components/primitives/modal";

import "./how-to-play-modal.css";

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  const router = useRouter();

  return (
    <Modal onClose={onClose} isOpen={open}>
      <div className="how-to-play-modal">
        <h2 className="how-to-play-title">How to Play</h2>
        <div className="how-to-play-grid">
          <div className="how-to-play-step">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated/static asset served as-is from public/ */}
            <img
              className="how-to-play-step-img"
              src="HowToPlay/lookAround.gif"
              alt="Looking around a street view panorama"
            />
            <div className="how-to-play-step-title">1. Look Around</div>
            <div className="how-to-play-step-description">
              Look at your surroundings to get clues about your location. Identify landmarks, signs,
              vegetation, and other features that can help you figure out where you are. Text too
              small to read? No worries! Scroll to change the zoom level. There is a time limit for
              each round, so try to gather information quickly!
            </div>
          </div>
          <div className="how-to-play-step">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated/static asset served as-is from public/ */}
            <img
              className="how-to-play-step-img"
              src="HowToPlay/plonkingGuess.gif"
              alt="Placing a guess on the map"
            />
            <div className="how-to-play-step-title">2. Make a Plonk</div>
            <div className="how-to-play-step-description">
              You know where you are? Great! Now hover over the map and click on the location you
              want to guess. When you&apos;re ready, press the &quot;Submit&quot; button to lock in
              your answer. If you change your mind, you can always adjust your guess before
              submitting.
            </div>
          </div>
          <div className="how-to-play-step">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated/static asset served as-is from public/ */}
            <img
              className="how-to-play-step-img"
              src="HowToPlay/results.png"
              alt="Round results showing the distance and score"
            />
            <div className="how-to-play-step-title">3. Get the Results</div>
            <div className="how-to-play-step-description">
              After you make your guess, you&apos;ll see how far off you were from the real
              location. The closer you are, the more points you get! Try to get the highest score
              within the set amount of rounds. Compete with friends or other players to see who has
              the best geographical knowledge!
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 mt-6">
          <p className="font-bold">Rather learn by doing? Play a short tutorial game.</p>
          <button
            className="game-setup-btn px-6 py-2 rounded-lg font-semibold"
            onClick={() => router.push("/tutorial")}
          >
            Play Tutorial
          </button>
        </div>
      </div>
    </Modal>
  );
}

export { HowToPlayModal };
