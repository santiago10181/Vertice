import { useVideoMarca } from '../../interaccion/useVideoMarca.js';

/** El clip ya incluye el logo. La imagen de respaldo muestra su último fotograma. */
export function AnimacionMarca({ video }) {
  const { reproductor, mostrarImagenFija, cargando, alFallar } = useVideoMarca(video.intervaloMs);
  return (
    <div className="escena-marca" aria-hidden="true">
      <div className="video-marca">
        {!mostrarImagenFija && (
          <video
            ref={reproductor}
            autoPlay
            muted
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            poster={video.poster}
            width="1920"
            height="1080"
            preload="auto"
            onError={alFallar}
          >
            <source
              src={video.mp4}
              type="video/mp4"
              media="(prefers-reduced-motion: no-preference)"
              onError={alFallar}
            />
          </video>
        )}
        {(mostrarImagenFija || cargando) && (
          <img src={video.fotogramaFinal} alt="" width="1920" height="1080" />
        )}
      </div>
      <EstelasDeLuz />
    </div>
  );
}

// Las líneas prolongan la curva de luz de la animación sin tapar el logotipo.
function EstelasDeLuz() {
  return (
    <svg className="estelas-luz" viewBox="0 0 1440 240" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="trail">
          <stop stopColor="#54b5de" stopOpacity="0" />
          <stop offset=".38" stopColor="#54cbdf" stopOpacity=".42" />
          <stop offset=".68" stopColor="#8df8e9" stopOpacity=".86" />
          <stop offset="1" stopColor="#3ab6cc" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g stroke="url(#trail)" strokeWidth=".85">
        {Array.from({ length: 20 }, (_, indice) => (
          <path
            key={indice}
            opacity={indice === 0 ? 1 : 0.55}
            d={`M0 ${174 + indice * 3}
            C500 ${300 - indice * 2} 615 ${45 - indice * 2.5} 867 ${116 + indice * 3.5}
            S1250 ${222 - indice * 10} 1480 ${28 + indice * 3}`}
          />
        ))}
      </g>
    </svg>
  );
}
