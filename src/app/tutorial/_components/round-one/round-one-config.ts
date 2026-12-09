import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

// Statue of Liberty.
const roundOne: TutorialRound = {
  location: { lat: 40.6885367, lng: -74.0444231 },
  nmpz: true,
  pitch: 15,
  mapBounds: { start: { lat: -90, lng: -180 }, end: { lat: 90, lng: 180 } },
  // Half the earth's circumference, the scoring scale for a world map.
  maxDistanceKm: 20015,
};

export { roundOne };
