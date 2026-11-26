import { useEffect, useState } from 'react';
import { PEAKS, PLACES, findSpot } from '../nepal/data.js';
import { CITIES } from '../nepal/towns.js';
import { infoFor } from '../nepal/info.js';
import { t, nameOf, LANGS } from '../i18n.js';
import CommandBar from './CommandBar.jsx';
import InfoPanel from './InfoPanel.jsx';

function formatHour(h) {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function useClock(lang) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString(lang === 'ja' ? 'ja-JP' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// Minimal overlay: brand, language switch, current spot, clock, peak / place / town chips, command bar.
export default function Hud({ lang, onLang, hour, onHour, style, onStyle, activeId, status, onNavigate, onCommand, onOpenApp }) {
  const clock = useClock(lang);
  const current = activeId ? findSpot(activeId) : null;
  const topPeaks = PEAKS.filter((p) => p.elev >= 7500);
  const L = (key) => t(lang, key);
  const [showInfo, setShowInfo] = useState(false);

  // Each new selection starts with its info panel closed.
  useEffect(() => setShowInfo(false), [activeId]);
  const info = current ? infoFor(current, lang, { elevation: L('elevation'), range: L('range'), coords: L('coords') }) : null;

  const commandLabels = {
    ask: L('ask'),
    run: L('run'),
    placeholder: L('placeholder'),
  };

  return (
    <div className="hud">
      <header className="hud-brand glass">
        <div className="logo">
          NEP<span>-MAP</span>
        </div>
        <div className="sub">{L('brand')}</div>
      </header>

      <div className="hud-top-right">
        <div className="lang-switch glass" role="group" aria-label={L('styleLabel')}>
          {['earth', 'paper'].map((s) => (
            <button
              key={s}
              type="button"
              className={`lang-btn ${style === s ? 'active' : ''}`}
              onClick={() => onStyle(s)}
              aria-pressed={style === s}
            >
              {L(s === 'earth' ? 'styleEarth' : 'stylePaper')}
            </button>
          ))}
        </div>
        <div className="lang-switch glass" role="group" aria-label={L('langLabel')}>
          {LANGS.map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-btn ${lang === code ? 'active' : ''}`}
              onClick={() => onLang(code)}
              aria-pressed={lang === code}
            >
              {code === 'en' ? 'EN' : '日本語'}
            </button>
          ))}
        </div>
        <div className="hud-status glass">
          <div className="clock">{clock}</div>
          <div className="weather">{L('weather')}</div>
          <div className="tiny">{L('simulated')}</div>
        </div>
      </div>

      <div className="hud-location glass">
        <span className="label">{L('currentView')}</span>
        <strong>{current ? nameOf(lang, current) : L('nepalOverview')}</strong>
      </div>

      {current && (
        <aside className="location-card glass">
          <span className="label">{current.range || current.short || ''}</span>
          <h3>{nameOf(lang, current)}</h3>
          {current.elev && <p className="big-num">{current.elev.toLocaleString()} m</p>}
          {current.purpose && <p>{current.purpose}</p>}
          {current.app && <p className="tiny">{L('opens')}: {current.app}</p>}
          <div className="card-actions">
            <button type="button" className="chip" onClick={() => setShowInfo((v) => !v)} aria-expanded={showInfo}>
              {showInfo ? L('lessInfo') : L('moreInfo')}
            </button>
            {current.app && (
              <button type="button" className="chip" onClick={() => onOpenApp(current)}>
                {L('openApp')}
              </button>
            )}
            <button type="button" className="chip" onClick={() => onNavigate('overview')}>
              {L('backToNepal')}
            </button>
          </div>
          {showInfo && info && <InfoPanel key={current.id} spot={current} lang={lang} info={info} />}
        </aside>
      )}

      <div className="hud-bottom">
        <div className="notice" role="status" aria-live="polite">
          {status}
        </div>
        <CommandBar onCommand={onCommand} labels={commandLabels} />
        <nav className="hud-map glass" aria-label={L('peaks')}>
          {topPeaks.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip ${activeId === p.id ? 'active' : ''}`}
              onClick={() => onNavigate(p.id)}
            >
              {nameOf(lang, p)}
            </button>
          ))}
        </nav>
        <nav className="hud-map glass" aria-label={L('towns')}>
          {CITIES.slice(0, 8).map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip ${activeId === c.id ? 'active' : ''}`}
              onClick={() => onNavigate(c.id)}
            >
              {nameOf(lang, c)}
            </button>
          ))}
        </nav>
      </div>

      <p className="hint glass">
        {L('controls')}
        <br />
        {L('credit')}
      </p>
    </div>
  );
}
