import { useState } from 'react';
import { ChevronRight, Database, FileCheck2, Mail } from 'lucide-react';
import { simulaciones } from '../../contenido/simulaciones.js';
import { SimuladorAgente } from './SimuladorAgente.jsx';

const iconos = { solicitud: FileCheck2, correo: Mail, registro: Database };

/** La clave del simulador reinicia el paso al cambiar de tarea. */
export function DemostracionWorkspace({ id, antetitulo, encabezado, descripcion }) {
  const [ejemplo, elegirEjemplo] = useState(simulaciones[0]);
  return (
    <section id={id} aria-labelledby={id + '-title'} className="demostracion">
      <div className="espacio-seccion contenedor columnas-demostracion">
        <div>
          <p className="antetitulo">{antetitulo}</p>
          <h2 id={id + '-title'} className="titulo-seccion">
            {encabezado}
          </h2>
          <p className="introduccion">{descripcion}</p>
          <div className="opciones-simulacion" role="group" aria-label="Elegir tarea de ejemplo">
            {simulaciones.map((elemento) => {
              const Icono = iconos[elemento.id] ?? FileCheck2;
              return (
                <button
                  key={elemento.id}
                  type="button"
                  aria-pressed={ejemplo.id === elemento.id}
                  aria-controls="demo-panel"
                  onClick={() => elegirEjemplo(elemento)}
                >
                  <Icono aria-hidden="true" size={21} />
                  {elemento.etiqueta}
                  <ChevronRight aria-hidden="true" size={18} />
                </button>
              );
            })}
          </div>
        </div>
        <div className="simulador" id="demo-panel">
          <SimuladorAgente key={ejemplo.id} ejemplo={ejemplo} />
        </div>
      </div>
    </section>
  );
}
