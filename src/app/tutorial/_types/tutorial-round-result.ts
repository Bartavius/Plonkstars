import type { LatLng } from "@/features/maps/types/lat-lng";

// A missing guess means the player timed out without placing a pin.
export interface TutorialRoundResult {
  guess?: LatLng;
  score: number;
  distance?: number;
  // Seconds from closing the intro to guessing.
  time?: number;
}
