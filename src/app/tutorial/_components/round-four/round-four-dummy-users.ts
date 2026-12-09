import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import { roundThree } from "@/app/tutorial/_components/round-three/round-three-config";
import { roundThreeDummyUsers } from "@/app/tutorial/_components/round-three/round-three-dummy-users";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

// Round four guesses for the developers, keyed by username. No entry means they timed out.
const roundFourGuesses: Record<string, { guess?: LatLng; time?: number }> = {
  // Ran out of time. Clear the round three guess the spread below would otherwise keep.
  JapanVibes: { guess: undefined, time: undefined },
  // Washington, DC
  bartavius: { guess: { lat: 38.9072, lng: -77.0369 }, time: 27 },
  // Bollywood's "Walk of the Stars" on Bandra Bandstand, Mumbai (approximate)
  "1111111111": { guess: { lat: 19.0447, lng: 72.8197 }, time: 52 },
};

// Same developers and cosmetics as round three; totals carry their rounds one to three scores.
const roundFourDummyUsers: TutorialDummyUser[] = roundThreeDummyUsers.map((dummy) => ({
  ...dummy,
  ...roundFourGuesses[dummy.username],
  previousScore:
    (dummy.previousScore ?? 0) +
    (dummy.guess
      ? scoreGuess(dummy.guess, roundThree.location, roundThree.maxDistanceKm).score
      : 0),
}));

export { roundFourDummyUsers };
