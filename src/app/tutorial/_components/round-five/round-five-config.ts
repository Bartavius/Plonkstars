import { ROUND_FOUR_TIME_LIMIT } from "@/app/tutorial/_components/round-four/round-four-config";
import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

// Asakusa, Tokyo.
const roundFive: TutorialRound = {
  location: { lat: 35.7110053, lng: 139.795687 },
  nmpz: false,
  mapBounds: { start: { lat: -90, lng: -180 }, end: { lat: 90, lng: 180 } },
  // Half the earth's circumference, the scoring scale for a world map.
  maxDistanceKm: 20015,
};

// Same limit as round four.
const ROUND_FIVE_TIME_LIMIT = ROUND_FOUR_TIME_LIMIT;

export { roundFive, ROUND_FIVE_TIME_LIMIT };
