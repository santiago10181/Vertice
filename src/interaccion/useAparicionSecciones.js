import { useEffect } from 'react';
import { useMovimientoReducido } from './useMovimientoReducido.js';

/**
 * Observa los bloques principales de una ruta, sin ocultarlos por defecto.
 * El primer bloque tiene su propia entrada. Solo se animan los que están fuera de la vista.
 * Se exporta la lógica DOM para poder comprobarla sin montar React.
 */
export function observarSecciones(contenedor) {
  if (!contenedor || typeof IntersectionObserver === 'undefined') return () => {};

  const secciones = Array.from(contenedor.children).filter((nodo) => nodo.tagName === 'SECTION');
  const pendientes = secciones
    .slice(1)
    .filter(
      (seccion) =>
        seccion.getBoundingClientRect().top >= window.innerHeight &&
        !seccion.hasAttribute('data-motion-revealed'),
    );
  if (!pendientes.length) return () => {};

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.setAttribute('data-motion-revealed', '');
        observador.unobserve(entrada.target);
      }
    },
    { rootMargin: '0px 0px 6% 0px', threshold: 0 },
  );

  pendientes.forEach((seccion) => observador.observe(seccion));
  return () => observador.disconnect();
}

/** Un observador por ruta. No se reinicia al cambiar filtros o parámetros hash. */
export function useAparicionSecciones(refContenido, claveRuta) {
  const movimientoReducido = useMovimientoReducido();
  useEffect(() => {
    if (movimientoReducido) return;
    let desconectar = () => {};
    // Espera a que MarcoSitio termine el desplazamiento de la página.
    const fotograma = requestAnimationFrame(() => {
      desconectar = observarSecciones(refContenido.current);
    });
    return () => {
      cancelAnimationFrame(fotograma);
      desconectar();
    };
  }, [refContenido, claveRuta, movimientoReducido]);
}
