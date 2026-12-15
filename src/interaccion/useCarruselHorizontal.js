import { useEffect, useRef, useState } from 'react';
import { useMovimientoReducido } from './useMovimientoReducido.js';

/** Lógica de desplazamiento horizontal independiente del contenido de las tarjetas. */
export function useCarruselHorizontal(cantidad) {
  const refLista = useRef(null);
  const movimientoReducido = useMovimientoReducido();
  const [limites, actualizarLimites] = useState({ puedeRetroceder: false, puedeAvanzar: false });

  useEffect(() => {
    const lista = refLista.current;
    if (!lista) return;
    const comprobarLimites = () => {
      // Toleramos dos píxeles por el redondeo de anchos fraccionarios del navegador.
      const puedeRetroceder = lista.scrollLeft > 2;
      const puedeAvanzar = lista.scrollLeft + lista.clientWidth < lista.scrollWidth - 2;
      actualizarLimites((anterior) =>
        anterior.puedeRetroceder === puedeRetroceder && anterior.puedeAvanzar === puedeAvanzar
          ? anterior
          : { puedeRetroceder, puedeAvanzar },
      );
    };
    comprobarLimites();
    lista.addEventListener('scroll', comprobarLimites, { passive: true });
    window.addEventListener('resize', comprobarLimites);
    const observador =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(comprobarLimites) : null;
    observador?.observe(lista);
    return () => {
      lista.removeEventListener('scroll', comprobarLimites);
      window.removeEventListener('resize', comprobarLimites);
      observador?.disconnect();
    };
  }, [cantidad]);

  /** Un paso equivale al ancho de una tarjeta más el espacio entre tarjetas. */
  function desplazar(direccion) {
    const lista = refLista.current;
    const primeraTarjeta = lista?.children[0];
    if (!primeraTarjeta) return;
    const separacion = Number.parseFloat(getComputedStyle(lista).columnGap) || 0;
    lista.scrollBy({
      left: direccion * (primeraTarjeta.getBoundingClientRect().width + separacion),
      behavior: movimientoReducido ? 'instant' : 'smooth',
    });
  }

  return { refLista, ...limites, desplazar };
}
