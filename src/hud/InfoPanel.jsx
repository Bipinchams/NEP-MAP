import { useEffect, useState } from 'react';
import { fetchWiki } from '../nepal/wiki.js';
import { t } from '../i18n.js';

// Detail panel: our short facts, plus a real photo and article text from Wikipedia.
export default function InfoPanel({ spot, lang, info }) {
  const [wiki, setWiki] = useState(null); // { extract, image, url } | 'loading' | 'error'

  useEffect(() => {
    let alive = true;
    setWiki('loading');
    fetchWiki(spot.id)
      .then((w) => alive && setWiki(w))
      .catch(() => alive && setWiki('error'));
    return () => {
      alive = false;
    };
  }, [spot.id]);

  return (
    <div className="info-panel">
      {wiki && wiki !== 'loading' && wiki !== 'error' && wiki.image && (
        <img className="info-photo" src={wiki.image} alt={spot.name} loading="lazy" />
      )}
      {wiki === 'loading' && <p className="tiny">{t(lang, 'loadingDetail')}</p>}
      <p>{info.summary}</p>
      {wiki && wiki !== 'loading' && wiki !== 'error' && wiki.extract && <p className="wiki-extract">{wiki.extract}</p>}
      {wiki === 'error' && <p className="tiny">{t(lang, 'noDetail')}</p>}
      <dl>
        {info.facts.map((f) => (
          <div key={f.label} className="fact">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      {wiki && wiki !== 'loading' && wiki !== 'error' && (
        <p className="tiny">
          <a href={wiki.url} target="_blank" rel="noreferrer">
            {t(lang, 'readMore')}
          </a>{' '}
          · {t(lang, 'wikiSource')}
        </p>
      )}
    </div>
  );
}
