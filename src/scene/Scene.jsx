import Atmosphere from '../world/Atmosphere.jsx';
import Terrain from '../world/Terrain.jsx';
import Border from '../world/Border.jsx';
import { Peaks, Places, Towns, RangeLabels } from '../world/Markers.jsx';
import Features from '../world/Features.jsx';
import CameraRig from './CameraRig.jsx';

// The real Nepal map. Terrain, border, ranges, peaks, towns and places all come from
// the same projected coordinates, so they line up exactly.
export default function Scene({ elev, satellite, activeId, focus, onSelect, lang, hour, style }) {
  return (
    <>
      <Atmosphere hour={hour} />
      {elev && satellite && (
        <>
          <Terrain elev={elev} satellite={satellite} style={style} />
          <Border elev={elev} />
          <RangeLabels elev={elev} lang={lang} />
          <Towns elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} />
          <Features elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} />
          <Peaks elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} />
          <Places elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} />
        </>
      )}
      <CameraRig focus={focus} />
    </>
  );
}
