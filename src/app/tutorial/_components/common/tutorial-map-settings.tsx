import { useDispatch } from "react-redux";

import { tileLayers } from "@/features/maps/lib/tile-layers";
import { setMapType, setMiniMapResolution } from "@/store/settings-slice";
import { useAppSelector } from "@/store/use-app-selector";

import "./tutorial-map-settings.css";

// Writes straight to the settings store, so the guessing map updates as the player changes them.
function TutorialMapSettings() {
  const dispatch = useDispatch();
  const mapNumber = useAppSelector((state) => state.settings.mapNumber);
  const miniMapResolution = useAppSelector((state) => state.settings.miniMapResolution);
  const resolution = Math.log2(miniMapResolution) - 8;

  return (
    <div className="tutorial-map-settings">
      <label htmlFor="tutorial-map-type">Map type</label>
      <select
        id="tutorial-map-type"
        value={mapNumber}
        onChange={(e) => dispatch(setMapType({ mapNumber: Number(e.target.value) }))}
      >
        {tileLayers.map((layer, index) => (
          <option key={layer.name} value={index}>
            {layer.name}
          </option>
        ))}
      </select>
      <label htmlFor="tutorial-map-resolution">Map detail</label>
      <input
        id="tutorial-map-resolution"
        type="range"
        min={-2}
        max={1}
        step={1}
        value={resolution}
        onChange={(e) =>
          dispatch(setMiniMapResolution({ miniMapResolution: 2 ** Number(e.target.value) * 256 }))
        }
      />
    </div>
  );
}

export { TutorialMapSettings };
