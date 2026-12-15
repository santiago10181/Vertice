import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { buscarServicio, catalogoServicios } from '../../contenido/servicios/catalogo.js';
import { calcularHoras, formatearNumero } from '../../logica/calculadora.js';

/**
 * Sigue la sugerencia de la página hasta que el visitante elige un servicio.
 * La casilla de horas solo se ofrece cuando hay una calculadora en la página.
 */
export function FormularioProyecto({ borrador, servicioSugerido, estimacion, alCrear }) {
  const [idElegido, elegirServicio] = useState(borrador?.servicio.id);
  const [objetivo, cambiarObjetivo] = useState(borrador?.objetivo ?? '');
  const [incluirEstimacion, cambiarInclusion] = useState(borrador?.incluirEstimacion ?? false);
  const servicio = buscarServicio(idElegido ?? servicioSugerido) ?? catalogoServicios[0];
  const horas = estimacion ? calcularHoras(estimacion) : 0;

  function escribirObjetivo(evento) {
    const campo = evento.target;
    const soloEspacios = campo.value && !campo.value.trim();
    campo.setCustomValidity(soloEspacios ? 'Escribe una tarea para continuar.' : '');
    cambiarObjetivo(campo.value);
  }

  function prepararBorrador(evento) {
    evento.preventDefault();
    alCrear({ servicio, objetivo, incluirEstimacion });
  }

  return (
    <form className="formulario-proyecto" onSubmit={prepararBorrador}>
      <label htmlFor="project-service">¿Qué necesitas?</label>
      <select
        autoFocus={Boolean(borrador)}
        id="project-service"
        value={servicio.id}
        onChange={(evento) => elegirServicio(evento.target.value)}
      >
        {catalogoServicios.map((opcion) => (
          <option key={opcion.id} value={opcion.id}>
            {opcion.tituloMenu}
          </option>
        ))}
      </select>
      <label htmlFor="project-goal">¿Qué tarea te gustaría mejorar?</label>
      <textarea
        required
        id="project-goal"
        rows={3}
        maxLength={550}
        value={objetivo}
        onChange={escribirObjetivo}
        placeholder={servicio.objetivoEjemplo}
      />
      {estimacion && (
        <label className="incluir-estimacion">
          <input
            type="checkbox"
            checked={incluirEstimacion}
            onChange={(evento) => cambiarInclusion(evento.target.checked)}
          />
          Incluir estimación de la calculadora ({formatearNumero(Math.abs(horas))}
          {' h '}
          {horas < 0 ? 'adicionales' : 'recuperables'} al mes)
        </label>
      )}
      <button type="submit" className="enlace-principal">
        Crear resumen <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p>Se genera en este navegador. Evita incluir datos confidenciales.</p>
    </form>
  );
}
