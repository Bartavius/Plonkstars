import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

// Eiffel Tower.
const roundTwo: TutorialRound = {
  location: { lat: 48.858963, lng: 2.2935138 },
  // The street view embed is all-or-nothing: NMPZ blocks dragging too, so moving is allowed here.
  nmpz: false,
  mapBounds: { start: { lat: -90, lng: -180 }, end: { lat: 90, lng: 180 } },
  // Half the earth's circumference, the scoring scale for a world map.
  maxDistanceKm: 20015,
};

export { roundTwo };
