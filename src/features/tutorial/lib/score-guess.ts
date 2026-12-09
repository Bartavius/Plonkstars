import type { LatLng } from "@/features/maps/types/lat-lng";

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

export function scoreGuess(
  guess: LatLng,
  correct: LatLng,
  maxDistanceKm: number,
): { distance: number; score: number } {
  const dLat = toRadians(correct.lat - guess.lat);
  const dLng = toRadians(correct.lng - guess.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(guess.lat)) * Math.cos(toRadians(correct.lat)) * Math.sin(dLng / 2) ** 2;
  const distance = 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
  const score = Math.floor(5000 * Math.exp((-10 * Math.max(0, distance - 0.05)) / maxDistanceKm));

  return { distance, score };
}
