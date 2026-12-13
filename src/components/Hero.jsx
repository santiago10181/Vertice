import { useRef, useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { SiteLink } from './SiteLink.jsx';

function BrandFilm({ video }) {
  const dialog = useRef(null);
  const [showFilm, setShowFilm] = useState(false);
  const [error, setError] = useState(false);
  return (
    <>
      <button className="film-link" type="button" aria-haspopup="dialog" onClick={() => {
        setShowFilm(true);
        setError(false);
        dialog.current.showModal();
      }}>
        <span><Play size={15} fill="currentColor" aria-hidden="true" /></span>
        Ver video <small>{video.duration}</small>
      </button>
      <dialog
        className="brand-film on-dark"
        ref={dialog}
        aria-label="Video de Vértice"
        onClose={() => setShowFilm(false)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      >
        <div>
          <div className="film-top">
            <span>Vértice · {video.duration}</span>
            <button type="button" onClick={() => dialog.current.close()} aria-label="Cerrar video"><X /></button>
          </div>
          {showFilm && !error && (
            <video autoPlay muted playsInline controls src={video.mp4}
              aria-label="Animación sin sonido de una red de datos que se conecta"
              onError={() => setError(true)} />
          )}
          {error && <p role="alert">No fue posible reproducir el video. <a href={video.mp4}>Abrir archivo MP4</a></p>}
        </div>
      </dialog>
    </>
  );
}

// The prism is a single responsive render. The orbits are independent vectors.
function Prism({ src }) {
  return (
    <div className="prism-stage" aria-hidden="true">
      <svg className="orbits" viewBox="0 0 800 650" fill="none">
        <g transform="rotate(-24 400 325)">
          <ellipse cx="400" cy="325" rx="363" ry="194" />
          <ellipse cx="400" cy="325" rx="402" ry="223" strokeDasharray="2 6" />
          <ellipse cx="400" cy="325" rx="457" ry="265" />
          <circle cx="37" cy="325" r="5" />
          <circle cx="676" cy="451" r="4" />
          <circle cx="258" cy="116" r="3.5" />
        </g>
        <path d="M164 149h12m-6-6v12m446 382h12m-6-6v12m95-283h10m-5-5v10" />
      </svg>
      <div className="prism-shadow" />
      <img src={src} alt="" width="1280" height="1165" fetchPriority="high" />
    </div>
  );
}

export function Hero({ hero }) {
  const [first, last] = hero.headingLines;
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero-shell">
      <div className="wrap hero-frame">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">{first} <span>{last}</span></h1>
          <p className="lead">{hero.description}</p>
          <div className="hero-actions">
            <SiteLink className="primary-link" href={hero.action.href}>
              {hero.action.label} <ArrowRight size={20} aria-hidden="true" />
            </SiteLink>
            {hero.video?.mp4 && <BrandFilm video={hero.video} />}
          </div>
        </div>
        <Prism src={hero.artwork} />
      </div>
    </section>
  );
}
