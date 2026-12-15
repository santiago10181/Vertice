import { useEffect, useRef } from 'react';
import { obtenerMetadatos } from '../logica/metadatos.js';

/**
 * Mantiene el título y el foco en sintonía con la navegación del cliente.
 * Cambiar un filtro conserva la posición. Volver a pulsar un ancla la enfoca de nuevo.
 */
export function useNavegacionPagina(refContenido, ruta, { hash, key }) {
  const claveAncla = hash ? key : null;
  const rutaAnterior = useRef(ruta);

  useEffect(() => {
    const { titulo, descripcion } = obtenerMetadatos(ruta);
    document.title = titulo;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', titulo);
    document
      .querySelectorAll('meta[name="description"],meta[property="og:description"]')
      .forEach((etiqueta) => {
        etiqueta.setAttribute('content', descripcion);
      });
  }, [ruta]);

  useEffect(() => {
    // Espera a que la página de destino haya montado sus secciones.
    const fotograma = requestAnimationFrame(() => {
      const destino = hash && document.getElementById(hash.slice(1));
      if (destino) {
        destino.scrollIntoView({ block: 'start', behavior: 'instant' });
        destino.tabIndex = -1;
        destino.focus({ preventScroll: true });
      } else if (rutaAnterior.current !== ruta || !hash) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (rutaAnterior.current !== ruta) refContenido.current?.focus({ preventScroll: true });
      }
      rutaAnterior.current = ruta;
    });
    return () => cancelAnimationFrame(fotograma);
  }, [ruta, hash, claveAncla, refContenido]);
}
