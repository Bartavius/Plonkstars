import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import { roundTwo } from "@/app/tutorial/_components/round-two/round-two-config";
import { roundTwoDummyUsers } from "@/app/tutorial/_components/round-two/round-two-dummy-users";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

// Round three guesses for the developers, keyed by username.
const roundThreeGuesses: Record<string, { guess: LatLng; time: number }> = {
  // Westminster
  JapanVibes: { guess: { lat: 51.5007, lng: -0.1246 }, time: 21 },
  // Golden Gate Bridge, San Francisco
  bartavius: { guess: { lat: 37.8199, lng: -122.4783 }, time: 58 },
  // Tower Bridge replica in Suzhou, China (approximate)
  "1111111111": { guess: { lat: 31.3, lng: 120.62 }, time: 36 },
};

// Same developers and cosmetics as round two; totals carry their round one and two scores.
const roundThreeDummyUsers: TutorialDummyUser[] = roundTwoDummyUsers.map((dummy) => ({
  ...dummy,
  ...roundThreeGuesses[dummy.username],
  previousScore:
    (dummy.previousScore ?? 0) +
    (dummy.guess ? scoreGuess(dummy.guess, roundTwo.location, roundTwo.maxDistanceKm).score : 0),
}));

export { roundThreeDummyUsers };
