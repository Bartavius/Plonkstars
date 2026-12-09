import type { LatLng } from "@/features/maps/types/lat-lng";
import type { MapBounds } from "@/features/maps/types/map-bounds";

export interface TutorialRound {
  location: LatLng;
  nmpz: boolean;
  // Initial street view camera tilt in degrees, -90 (down) to 90 (up).
  pitch?: number;
  mapBounds: MapBounds;
  maxDistanceKm: number;
}
