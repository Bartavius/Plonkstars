import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

// Tower Bridge.
const roundThree: TutorialRound = {
  location: { lat: 51.5036562, lng: -0.0766508 },
  nmpz: false,
  mapBounds: { start: { lat: -90, lng: -180 }, end: { lat: 90, lng: 180 } },
  // Half the earth's circumference, the scoring scale for a world map.
  maxDistanceKm: 20015,
};

export { roundThree };
