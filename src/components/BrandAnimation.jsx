import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/** El propio clip revela el logotipo. Entre ciclos se conserva su último cuadro. */
export function BrandAnimation({ video }) {
  const player = useRef(null);
  const reduced = useReducedMotion(null);
  const [failed, setFailed] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const still = reduced || failed;

  useEffect(() => {
    const node = player.current;
    if (!node || reduced !== false || failed) return;

    // El MP4 puede haber fallado antes de que React instalara los eventos.
    if (node.error || node.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      setFailed(true);
      return;
    }
    let active = true;
    let visible = true;
    let timer;
    let pending;
    let nextStart = 0;
    const canRun = () => active && visible && !document.hidden;

    function onWaiting() {
      clearTimeout(pending);
      pending = setTimeout(() => {
        if (canRun() && node.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !node.ended) {
          setBuffering(true);
        }
      }, 2500);
    }

    function play() {
      if (!canRun()) return;
      if (node.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) onWaiting();
      node.muted = true;
      node.play().catch(error => {
        if (active && error.name !== 'AbortError') setFailed(true);
      });
    }

    function syncPlayback() {
      clearTimeout(timer);
      if (!canRun()) {
        node.pause();
      } else if (node.ended) {
        const wait = nextStart - performance.now();
        if (wait > 0) timer = setTimeout(play, wait);
        else play();
      } else if (node.paused) play();
    }

    function onPlaying() {
      clearTimeout(pending);
      setBuffering(false);
      nextStart = performance.now() + video.replayEveryMs - node.currentTime * 1000;
    }

    // El navegador puede haber iniciado el video antes de que React se hidrate.
    if (node.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !node.ended) onWaiting();
    else if (!node.paused || node.ended) onPlaying();
    node.addEventListener('waiting', onWaiting);
    node.addEventListener('playing', onPlaying);
    node.addEventListener('ended', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      }) : null;
    observer?.observe(node);
    syncPlayback();

    return () => {
      active = false;
      clearTimeout(pending);
      node.removeEventListener('waiting', onWaiting);
      clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      node.removeEventListener('playing', onPlaying);
      node.removeEventListener('ended', syncPlayback);
      node.pause();
    };
  }, [reduced, failed, video]);

  return (
    <div className="brand-scene" aria-hidden="true">
      <div className="brand-scene-art">
        {!still && (
          <video ref={player} autoPlay muted playsInline disablePictureInPicture disableRemotePlayback
            tabIndex={-1} poster={video.poster} width="1920" height="1080" preload="auto"
            onError={() => setFailed(true)}>
            <source src={video.mp4} type="video/mp4" media="(prefers-reduced-motion: no-preference)"
              onError={() => setFailed(true)} />
          </video>
        )}
        {(still || buffering) && (
          <img src={video.finalPoster} alt="" width="1920" height="1080" />
        )}
      </div>
      <LightTrails />
    </div>
  );
}

// Las líneas prolongan la curva de luz de la animación sin tapar el logotipo.
function LightTrails() {
  return (
    <svg className="light-trails" viewBox="0 0 1440 240" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="trail">
          <stop stopColor="#54b5de" stopOpacity="0" />
          <stop offset=".38" stopColor="#54cbdf" stopOpacity=".42" />
          <stop offset=".68" stopColor="#8df8e9" stopOpacity=".86" />
          <stop offset="1" stopColor="#3ab6cc" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g stroke="url(#trail)" strokeWidth=".85">
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} opacity={i === 0 ? 1 : .55} d={`M0 ${174 + i * 3}
            C500 ${300 - i * 2} 615 ${45 - i * 2.5} 867 ${116 + i * 3.5}
            S1250 ${222 - i * 10} 1480 ${28 + i * 3}`} />
        ))}
      </g>
    </svg>
  );
}
