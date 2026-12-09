import { useEffect } from "react";
import { useMap } from "react-leaflet";

interface Location {
  lat: number;
  lng: number;
}
interface FitBoundsProps {
  locations: Location[];
  options?: L.FitBoundsOptions;
  summary?: boolean;
}

export function FitBounds({ locations, options, summary }: FitBoundsProps) {
  const map = useMap();

  let topLeftLat = 90;
  let topLeftLng = 180;
  let bottomRightLat = -90;
  let bottomRightLng = -180;

  for (let i = 0; i < locations.length; i++) {
    if (locations[i].lat === undefined || locations[i].lng === undefined) {
      continue;
    }
    topLeftLat = Math.min(topLeftLat, locations[i].lat);
    topLeftLng = Math.min(topLeftLng, locations[i].lng);
    bottomRightLat = Math.max(bottomRightLat, locations[i].lat);
    bottomRightLng = Math.max(bottomRightLng, locations[i].lng);
  }

  const dependencies = summary ? locations : [];
  const string = dependencies.map((loc) => `${loc.lat},${loc.lng}`).join(",");

  useEffect(() => {
    if (map && locations.length > 0) {
      const bounds: L.LatLngBoundsExpression = [
        [topLeftLat, topLeftLng],
        [bottomRightLat, bottomRightLng],
      ];
      map.fitBounds(bounds, options);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refit only when the serialized locations change (summary mode); options/bounds are recomputed every render
  }, [string]);

  return null;
}
