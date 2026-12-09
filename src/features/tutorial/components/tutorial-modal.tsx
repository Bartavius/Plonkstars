"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import "@/app/game.css";
import { Modal } from "@/components/primitives/modal";
import { isDemo } from "@/features/auth/services/session";
import { api } from "@/services/api";
import { useAppSelector } from "@/store/use-app-selector";
import { setIsNew } from "@/store/user-slice";

import "./tutorial-modal.css";

function TutorialModal() {
  const router = useRouter();
  const dispatch = useDispatch();
  const isNew = useAppSelector((state) => state.user.isNew);

  const [dismissed, setDismissed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [guestFirstLoad] = useState(() => isDemo() && isNew === null);
  useEffect(() => {
    if (guestFirstLoad) {
      dispatch(setIsNew(false));
    }
  }, [guestFirstLoad, dispatch]);

  async function handleSkip() {
    if (isDemo()) {
      dispatch(setIsNew(false));
      setDismissed(true);
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/account/new");
      dispatch(setIsNew(false));
    } catch (err) {
      console.error("Failed to skip tutorial:", err);
    } finally {
      setDismissed(true);
      setSubmitting(false);
    }
  }

  return (
    <Modal
      isOpen={(isNew === true || guestFirstLoad) && !dismissed}
      onClose={() => setDismissed(true)}
      className="tutorial-modal-window"
    >
      <div className="tutorial-modal">
        <h2 className="tutorial-title">Looks like you&apos;re new here!</h2>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF from public/; next/image not configured */}
        <img
          className="tutorial-img"
          src="/HowToPlay/lookAround.gif"
          alt="Looking around a street view to find clues"
        />
        <p className="tutorial-description">
          Take a short tutorial game to learn the basics: <br />
          Look around, make a plonk, and see how you do!
        </p>
        <div className="tutorial-actions">
          <button
            className="game-setup-btn py-2 rounded-lg font-semibold"
            disabled={submitting}
            onClick={() => router.push("/tutorial")}
          >
            Play Tutorial
          </button>
          <button
            className="game-setup-btn tutorial-skip-btn py-2 rounded-lg font-semibold"
            disabled={submitting}
            onClick={handleSkip}
          >
            Nah, I got it
          </button>
        </div>
      </div>
    </Modal>
  );
}

export { TutorialModal };
