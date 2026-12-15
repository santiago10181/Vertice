/** Escenario de ejemplo que se recupera con el botón Restablecer. */
export const valoresIniciales = {
  tareasMensuales: 480,
  minutosActuales: 8,
  minutosConAgente: 3,
};

/** Redondea solo al mostrar la cifra, tanto en pantalla como en el resumen. */
export const formatearNumero = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format;

/**
 * Devuelve horas por mes. Un valor negativo indica tiempo adicional.
 * @param {typeof valoresIniciales} escenario Incluye el tiempo de revisión humana.
 * @returns {number}
 */
export function calcularHoras({ tareasMensuales, minutosActuales, minutosConAgente }) {
  const minutosPorTarea = minutosActuales - minutosConAgente;
  return (tareasMensuales * minutosPorTarea) / 60;
}
