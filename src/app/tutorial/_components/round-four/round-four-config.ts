import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

// Hollywood Walk of Fame.
const roundFour: TutorialRound = {
  location: { lat: 34.1015754, lng: -118.3419244 },
  nmpz: false,
  mapBounds: { start: { lat: -90, lng: -180 }, end: { lat: 90, lng: 180 } },
  // Half the earth's circumference, the scoring scale for a world map.
  maxDistanceKm: 20015,
};

// Seconds the player gets once the intro closes.
const ROUND_FOUR_TIME_LIMIT = 60;

// Under the intro, a preview timer counts down from 0:40 to 0:30 on a loop to show it ticking.
const ROUND_FOUR_DEMO_START = 40;
const ROUND_FOUR_DEMO_SECONDS = 10;

export { roundFour, ROUND_FOUR_DEMO_SECONDS, ROUND_FOUR_DEMO_START, ROUND_FOUR_TIME_LIMIT };
