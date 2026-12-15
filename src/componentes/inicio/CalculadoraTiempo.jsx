import { useState } from 'react';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import { valoresIniciales, calcularHoras, formatearNumero } from '../../logica/calculadora.js';
import { Enlace } from '../comunes/Enlace.jsx';

// El nombre de cada campo coincide con la propiedad correspondiente de valoresIniciales.
const campos = [
  {
    nombre: 'tareasMensuales',
    etiqueta: 'Tareas al mes',
    unidad: 'tareas',
    maximo: 3000,
    paso: 10,
  },
  {
    nombre: 'minutosActuales',
    etiqueta: 'Tiempo actual por tarea',
    unidad: 'min',
    maximo: 60,
    paso: 1,
  },
  {
    nombre: 'minutosConAgente',
    etiqueta: 'Con agente y revisión',
    unidad: 'min',
    maximo: 60,
    paso: 1,
  },
];

/**
 * Convierte el rango de cada campo en un porcentaje para el fondo del control.
 * @returns {import('react').CSSProperties & {'--nivel': string}}
 */
function estiloRecorrido(valor, minimo, maximo) {
  const porcentaje = ((valor - minimo) * 100) / (maximo - minimo);
  return { '--nivel': porcentaje + '%' };
}

/** Actualiza los tres valores en Inicio. El resumen recibe el mismo escenario que se ve en pantalla. */
export function CalculadoraTiempo({
  id,
  antetitulo,
  encabezado,
  descripcion,
  valores = null,
  alCambiar = null,
}) {
  const [valoresLocales, cambiarValoresLocales] = useState(valoresIniciales);
  const valoresActuales = valores ?? valoresLocales;
  const actualizar = alCambiar ?? cambiarValoresLocales;
  const horas = calcularHoras(valoresActuales);
  const idsCampos = campos.map((campo) => campo.nombre).join(' ');
  return (
    <section id={id} aria-labelledby={id + '-title'} className="sobre-oscuro calculadora">
      <div className="contenedor espacio-seccion columnas-calculadora">
        <div>
          <p className="antetitulo">{antetitulo}</p>
          <h2 id={id + '-title'} className="titulo-seccion">
            {encabezado}
          </h2>
          <p className="introduccion">{descripcion}</p>
          <Enlace href="#contacto" className="enlace-texto">
            Planear mi proyecto <ArrowDownRight aria-hidden="true" size={19} />
          </Enlace>
        </div>
        <div className="panel-calculo">
          <div className="controles-calculadora">
            {campos.map(({ nombre, etiqueta, maximo, unidad, paso }) => (
              <div key={nombre}>
                <label htmlFor={nombre}>
                  {etiqueta}
                  <span aria-hidden="true">
                    {formatearNumero(valoresActuales[nombre])}
                    {unidad === 'min' && ' min'}
                  </span>
                </label>
                <input
                  type="range"
                  id={nombre}
                  min={paso}
                  max={maximo}
                  step={paso}
                  value={valoresActuales[nombre]}
                  aria-valuetext={formatearNumero(valoresActuales[nombre]) + ' ' + unidad}
                  style={estiloRecorrido(valoresActuales[nombre], paso, maximo)}
                  onChange={(evento) =>
                    actualizar({ ...valoresActuales, [nombre]: evento.target.valueAsNumber })
                  }
                />
              </div>
            ))}
          </div>
          <div className="resultado-calculo">
            <output htmlFor={idsCampos}>
              <b>{formatearNumero(Math.abs(horas))} h</b>
              <span>{horas < 0 ? 'adicionales al mes' : 'recuperables al mes'}</span>
            </output>
            <button type="button" onClick={() => actualizar(valoresIniciales)}>
              <RotateCcw size={15} aria-hidden="true" /> Restablecer
            </button>
          </div>
          <p>
            Estimación según tus valores. Multiplicamos las tareas por la diferencia de minutos y
            dividimos entre 60.
          </p>
        </div>
      </div>
    </section>
  );
}
