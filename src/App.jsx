import { useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './scene/Scene.jsx';
import Hud from './hud/Hud.jsx';
import { HELP_TEXT, parseCommand } from './hud/commands.js';
import { GRID, project } from './nepal/geo.js';
import { loadElevation, groundAt } from './nepal/dem.js';
import { loadSatellite } from './nepal/imagery.js';
import { OVERVIEW } from './nepal/overview.js';
import { findSpot } from './nepal/data.js';
import { t, nameOf } from './i18n.js';

// Camera framing for a spot: a close view from the south-east, lifted above the ground.
function spotFocus(spot, elev) {
  const ground = groundAt(elev, spot.lon, spot.lat);
  const target = project(spot.lon, spot.lat, ground + 1200);
  const offset = [40, 40, 58];
  return { target, offset, duration: 3.6, lift: 14 };
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('orbit-lang') === 'ja' ? 'ja' : 'en';
    } catch {
      return 'en';
    }
  });
  const [elev, setElev] = useState(null);
  const [satellite, setSatellite] = useState(null);
  const [status, setStatus] = useState(t(lang, 'loading'));
  const [activeId, setActiveId] = useState(null);
  const [hour, setHour] = useState(11); // 0–24, the time-of-day dimension
  const [style, setStyle] = useState('earth'); // 'earth' (natural) or 'paper' (printed map)
  const [focus, setFocus] = useState({
    target: OVERVIEW.target,
    offset: OVERVIEW.offset,
    duration: 7,
    lift: 260,
  });
  const [notice, setNotice] = useState(null); // { key, text } so it can re-translate

  // Keep the document language in step with the UI.
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('orbit-lang', lang);
    } catch {
      /* private mode: language just won't persist */
    }
  }, [lang]);

  // Real elevation and satellite photos are loaded once, then the scene is built from them.
  useEffect(() => {
    let alive = true;
    let elevP = 0;
    let imgP = 0;
    const show = () => {
      if (alive) setStatus(`${t(lang, 'loading')} ${Math.round(((elevP + imgP) / 2) * 100)}%`);
    };
    show();
    Promise.all([
      loadElevation((p) => {
        elevP = p;
        show();
      }),
      loadSatellite(GRID, (p) => {
        imgP = p;
        show();
      }),
    ])
      .then(([e, s]) => {
        if (!alive) return;
        setElev(e);
        setSatellite(s);
        setStatus('');
      })
      .catch(() => {
        if (alive) setStatus(t(lang, 'loadError'));
      });
    return () => {
      alive = false;
    };
    // Loaded once; language changes only re-label the status text.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = useCallback(
    (id) => {
      if (id === 'overview') {
        setActiveId(null);
        setFocus({ target: OVERVIEW.target, offset: OVERVIEW.offset, duration: 3.2, lift: 120 });
        setNotice({ key: 'nepalOverview' });
        return;
      }
      const spot = findSpot(id);
      if (!spot || !elev) return;
      setActiveId(id);
      setFocus(spotFocus(spot, elev));
      setNotice({ spot: id });
    },
    [elev],
  );

  // Escape returns to the whole-country view (the place row is gone, so this is the way back).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') goTo('overview');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo]);

  const handleCommand = useCallback(
    (text) => {
      const result = parseCommand(text);
      if (!result) return;
      if (result.type === 'help') setNotice({ text: HELP_TEXT });
      else if (result.type === 'goto') goTo(result.id);
      else setNotice({ key: 'cantDo' });
    },
    [goTo],
  );

  const handleOpenApp = useCallback((spot) => {
    setNotice({ app: spot.id });
  }, []);

  return (
    <div className="app">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        camera={{ position: OVERVIEW.introPosition, fov: 40, near: 1, far: 8000 }}
        gl={{ antialias: true }}
      >
        <Scene elev={elev} satellite={satellite} activeId={activeId} focus={focus} onSelect={goTo} lang={lang} hour={hour} style={style} />
      </Canvas>
      <Hud
        lang={lang}
        onLang={setLang}
        hour={hour}
        onHour={setHour}
        style={style}
        onStyle={setStyle}
        activeId={activeId}
        status={status || noticeText(notice, lang)}
        onNavigate={goTo}
        onCommand={handleCommand}
        onOpenApp={handleOpenApp}
      />
    </div>
  );
}

// Turns the stored notice into text in the current language.
function noticeText(notice, lang) {
  if (!notice) return t(lang, 'dragHint');
  if (notice.text) return notice.text;
  if (notice.key) return t(lang, notice.key);
  if (notice.app) {
    const spot = findSpot(notice.app);
    return `${spot ? spot.app : ''} ${t(lang, 'notHere')}`;
  }
  if (notice.spot) {
    const spot = findSpot(notice.spot);
    if (!spot) return '';
    const detail = spot.range
      ? `${spot.range} · ${spot.elev.toLocaleString()} m`
      : spot.app
        ? `${t(lang, 'opens')}: ${spot.app}`
        : '';
    return `${nameOf(lang, spot)}${detail ? ` · ${detail}` : ''}`;
  }
  return t(lang, 'dragHint');
}
