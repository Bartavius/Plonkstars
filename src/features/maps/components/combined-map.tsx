import { useState } from "react";

import { StreetView } from "./streetview";
import "./streetview.css";
import "./map.css";
interface CombinedMapProps {
  correctLat: number;
  correctLng: number;
  reload: number;
  NMPZ: boolean;
  map: React.ReactNode;
  pitch?: number;
  highlightMap?: boolean;
}

function CombinedMap({
  correctLat,
  correctLng,
  reload,
  NMPZ,
  map,
  pitch,
  highlightMap = false,
}: CombinedMapProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnterMap = () => {
    setIsHovered(true);
  };

  const handleMouseLeaveMap = () => {
    setTimeout(() => {
      setIsHovered(false);
    }, 1000);
  };

  return (
    <div className="relative select-none">
      <div className={`${NMPZ ? "NMPZ" : ""} street-view-container`} key={reload}>
        <StreetView lat={correctLat} lng={correctLng} pitch={pitch} />
      </div>
      {map && (
        <div
          className={highlightMap ? "game-map-highlighted" : ""}
          style={{ position: "absolute", bottom: "1.5%", right: "0.8%" }}
        >
          <div
            className={`game-map-wrapper ${isHovered ? "hovered" : ""}`}
            onMouseEnter={handleMouseEnterMap}
            onMouseLeave={handleMouseLeaveMap}
          >
            {map}
          </div>
        </div>
      )}
    </div>
  );
}

export { CombinedMap };
