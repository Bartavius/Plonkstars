import { useEffect, useState } from "react";

import { MapCard } from "@/features/maps/components/map-card";
import type { MapSearchResponse } from "@/features/maps/types/map-search-response";
import type { MapSummary } from "@/features/maps/types/map-summary";
import { TutorialInfoOverlay } from "@/features/tutorial/components/tutorial-info-overlay";
import { api } from "@/services/api";

const STARTER_MAP_NAMES = ["Famous Places", "Cities"];
const CHALLENGE_MAP_NAME = "World";
const RECOMMENDED_MAP_CREATOR = "The PlonkStars Team";

async function findRecommendedMap(name: string) {
  const response = await api.get<MapSearchResponse>(
    `/map/search?name=${encodeURIComponent(name)}&page=1&per_page=12`,
  );
  return response.data.maps.find(
    (map) => map.name === name && map.creator === RECOMMENDED_MAP_CREATOR,
  );
}

interface MapRecommendIntroOverlayProps {
  onContinue: () => void;
  onSelect: (id: string, name: string) => void;
}

function MapRecommendIntroOverlay({ onContinue, onSelect }: MapRecommendIntroOverlayProps) {
  const [maps, setMaps] = useState<MapSummary[]>([]);

  useEffect(() => {
    Promise.all(
      [...STARTER_MAP_NAMES, CHALLENGE_MAP_NAME].map((name) =>
        findRecommendedMap(name).catch(() => undefined),
      ),
    )
      .then((found) => setMaps(found.filter((map) => map !== undefined)))
      .catch(() => undefined);
  }, []);

  const starterMaps = maps.filter((map) => map.name !== CHALLENGE_MAP_NAME);
  const challengeMaps = maps.filter((map) => map.name === CHALLENGE_MAP_NAME);

  // Cards stop propagation so picking one doesn't also trigger the overlay's click-to-continue.
  function renderCards(cards: MapSummary[], layout: string) {
    return (
      cards.length > 0 && (
        <div className={`${layout} gap-3 my-4`} onClick={(e) => e.stopPropagation()}>
          {cards.map((map) => (
            <MapCard key={map.id} map={map} onClick={() => onSelect(map.id, map.name)} />
          ))}
        </div>
      )
    );
  }

  return (
    <TutorialInfoOverlay
      eyebrow="Tip"
      title="Start with the famous stuff"
      onContinue={onContinue}
      wide
    >
      <p>
        New players do best on maps of <strong>famous places</strong> and{" "}
        <strong>big cities</strong>, since landmarks, signs and skylines are much easier to
        recognize. Pick one of these to get started, or click anywhere to browse all maps yourself.
      </p>
      {renderCards(starterMaps, "grid grid-cols-1 sm:grid-cols-2")}
      <p>
        Want a challenge? Try <strong>World</strong>, where you could end up anywhere on the planet!
      </p>
      {renderCards(challengeMaps, "flex flex-col")}
      <p>
        The <strong>search bar</strong> finds other maps too.
      </p>
    </TutorialInfoOverlay>
  );
}

export { MapRecommendIntroOverlay };
