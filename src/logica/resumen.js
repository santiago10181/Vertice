import { calcularHoras, formatearNumero } from './calculadora.js';

/**
 * Genera el mismo texto para la vista previa, la copia y la descarga.
 * El formulario omite el escenario si el visitante no marcó la casilla.
 * @param {string} servicio
 * @param {string} objetivo
 * @param {typeof import('./calculadora.js').valoresIniciales | null} [estimacion]
 */
export function redactarResumen(servicio, objetivo, estimacion) {
  const lineas = [`Proyecto de ${servicio} con Vértice`, 'Objetivo del equipo', objetivo.trim()];

  if (estimacion) {
    const { tareasMensuales, minutosActuales, minutosConAgente } = estimacion;
    const horas = calcularHoras(estimacion);
    const balance =
      horas < 0 ? 'horas adicionales al mes.' : 'horas al mes que podríamos recuperar.';
    lineas.push(
      '',
      'Escenario estimado',
      `${formatearNumero(tareasMensuales)} tareas al mes.`,
      `${formatearNumero(minutosActuales)} min por tarea hoy y ${formatearNumero(minutosConAgente)} min con asistencia y revisión.`,
      `${formatearNumero(Math.abs(horas))} ${balance}`,
    );
  }

  lineas.push(
    '',
    'Para el piloto queremos definir las herramientas que se conectarán, los permisos y cómo mediremos el resultado.',
  );
  return lineas.join('\n');
}
