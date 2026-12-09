import { tutorialDummyProfiles } from "@/app/tutorial/_components/common/tutorial-dummy-profiles";
import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import type { LatLng } from "@/features/maps/types/lat-lng";

// Round one guesses for the developers, keyed by username.
const roundOneGuesses: Record<string, { guess: LatLng; time: number }> = {
  // Jerusalem
  JapanVibes: { guess: { lat: 31.7683, lng: 35.2137 }, time: 38 },
  // Bangkok
  bartavius: { guess: { lat: 13.7563, lng: 100.5018 }, time: 21 },
  // Wenzhou
  "1111111111": { guess: { lat: 27.9938, lng: 120.6994 }, time: 64 },
};

const roundOneDummyUsers: TutorialDummyUser[] = tutorialDummyProfiles.map((profile) => ({
  ...profile,
  ...roundOneGuesses[profile.username],
}));

export { roundOneDummyUsers };
