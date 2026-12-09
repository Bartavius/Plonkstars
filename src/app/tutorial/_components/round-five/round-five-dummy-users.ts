import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import { roundFour } from "@/app/tutorial/_components/round-four/round-four-config";
import { roundFourDummyUsers } from "@/app/tutorial/_components/round-four/round-four-dummy-users";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

// Round five guesses for the developers, keyed by username. Each entry sets guess and time
// explicitly so nothing carries over from round four.
const roundFiveGuesses: Record<string, { guess?: LatLng; time?: number }> = {
  // Shanghai
  JapanVibes: { guess: { lat: 31.2304, lng: 121.4737 }, time: 41 },
  // Asakusa, nearly spot on
  bartavius: { guess: { lat: 35.7148, lng: 139.7967 }, time: 9 },
  // Kyoto
  "1111111111": { guess: { lat: 35.0116, lng: 135.7681 }, time: 55 },
};

// Same developers and cosmetics as round four; totals carry their rounds one to four scores.
const roundFiveDummyUsers: TutorialDummyUser[] = roundFourDummyUsers.map((dummy) => ({
  ...dummy,
  ...roundFiveGuesses[dummy.username],
  previousScore:
    (dummy.previousScore ?? 0) +
    (dummy.guess ? scoreGuess(dummy.guess, roundFour.location, roundFour.maxDistanceKm).score : 0),
}));

export { roundFiveDummyUsers };
