import { useState } from 'react';
import { ArrowRight, Check, CircleCheck, RotateCcw, ScanLine, UserRound } from 'lucide-react';
import { SimboloMarca } from '../comunes/Iconos.jsx';

const etapas = ['Entrada', 'Revisión', 'Resultado'];

/** Presenta una entrada, pide aprobación y muestra el resultado de ejemplo. */
export function SimuladorAgente({ ejemplo }) {
  const [paso, cambiarPaso] = useState(0);
  const siguiente = ['Ejecutar agente', ejemplo.aprobacion, 'Repetir demo'];
  const Icono = [ArrowRight, Check, RotateCcw][paso];

  return (
    <div className="ventana-simulador">
      <div className="cabecera-simulador">
        <span>
          <SimboloMarca />
          Vértice Workspace
        </span>
        <small>Simulación</small>
      </div>
      <ol className="etapas-simulacion" aria-label="Progreso de la simulación">
        {etapas.map((etiqueta, indice) => (
          <li
            key={etiqueta}
            data-passed={indice < paso}
            aria-current={indice === paso ? 'step' : undefined}
          >
            <span>{indice < paso ? <Check aria-hidden="true" size={14} /> : indice + 1}</span>
            {etiqueta}
          </li>
        ))}
      </ol>
      <div className="contenido-simulador" aria-live="polite" aria-atomic="true">
        <h3>{ejemplo.origen}</h3>
        {paso === 0 && (
          <>
            <p className="mensaje-entrada">{ejemplo.entrada}</p>
            <div className="detalle-agente">
              <ScanLine aria-hidden="true" />
              <p>
                <b>Tarea del agente</b>
                {ejemplo.tarea}
              </p>
            </div>
          </>
        )}
        {paso === 1 && (
          <>
            <p className="resultado-agente">{ejemplo.verificacion}</p>
            <div className="detalle-agente">
              <UserRound aria-hidden="true" />
              <p>
                <b>Propuesta para tu aprobación</b>
                {ejemplo.borrador}
              </p>
            </div>
          </>
        )}
        {paso === 2 && (
          <div className="simulacion-completa">
            <CircleCheck aria-hidden="true" />
            <div>
              <b>Simulación completada</b>
              <p>{ejemplo.resultado}</p>
            </div>
          </div>
        )}
      </div>
      <div className="acciones-simulador">
        {paso === 1 ? (
          <button type="button" className="enlace-texto" onClick={() => cambiarPaso(0)}>
            Volver
          </button>
        ) : (
          <span>Datos ficticios · Sin envíos</span>
        )}
        <button
          type="button"
          onClick={() => cambiarPaso((paso + 1) % etapas.length)}
          className="enlace-principal"
        >
          {siguiente[paso]} <Icono size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
