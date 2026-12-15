import { useEffect, useState } from 'react';

/**
 * Lee la preferencia del dispositivo y reacciona si cambia durante la visita.
 * El video pasa null para distinguir la espera inicial de una decisión del navegador.
 * @param {boolean | null} [valorInicial]
 */
export function useMovimientoReducido(valorInicial = true) {
  const [prefiereMovimientoReducido, cambiarPreferencia] = useState(valorInicial);

  useEffect(() => {
    if (!window.matchMedia) {
      cambiarPreferencia(false);
      return;
    }

    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    const leerPreferencia = () => cambiarPreferencia(consulta.matches);

    leerPreferencia();
    consulta.addEventListener('change', leerPreferencia);

    return () => consulta.removeEventListener('change', leerPreferencia);
  }, []);

  return prefiereMovimientoReducido;
}
