import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import { roundOne } from "@/app/tutorial/_components/round-one/round-one-config";
import { roundOneDummyUsers } from "@/app/tutorial/_components/round-one/round-one-dummy-users";
import type { LatLng } from "@/features/maps/types/lat-lng";
import { scoreGuess } from "@/features/tutorial/lib/score-guess";

// Round two guesses for the developers, keyed by username.
const roundTwoGuesses: Record<string, { guess: LatLng; time: number }> = {
  // Nagoya TV Tower
  JapanVibes: { guess: { lat: 35.1724, lng: 136.9087 }, time: 25 },
  // Eiffel Tower replica at the Paris Las Vegas hotel
  bartavius: { guess: { lat: 36.1125, lng: -115.1707 }, time: 47 },
  // Fake Eiffel Tower in Tianducheng, Hangzhou (approximate)
  "1111111111": { guess: { lat: 30.3896, lng: 120.2826 }, time: 33 },
};

// Same developers and cosmetics as round one; totals carry their round one scores.
const roundTwoDummyUsers: TutorialDummyUser[] = roundOneDummyUsers.map((dummy) => ({
  ...dummy,
  ...roundTwoGuesses[dummy.username],
  previousScore: dummy.guess
    ? scoreGuess(dummy.guess, roundOne.location, roundOne.maxDistanceKm).score
    : 0,
}));

export { roundTwoDummyUsers };
