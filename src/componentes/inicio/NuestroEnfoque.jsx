import { ArrowUpRight } from 'lucide-react';
import { Imagen } from '../comunes/Imagen.jsx';
import { Enlace } from '../comunes/Enlace.jsx';

/** Numera los pasos del piloto en el orden definido en el contenido de Inicio. */
export function NuestroEnfoque({ id, antetitulo, encabezado, descripcion, imagen, pasos }) {
  return (
    <section
      id={id}
      className="seccion-enfoque contenedor espacio-seccion"
      aria-labelledby={id + '-title'}
    >
      <div className="foto-enfoque">
        <Imagen {...imagen} />
      </div>
      <div>
        <p className="antetitulo">{antetitulo}</p>
        <h2 id={id + '-title'} className="titulo-seccion">
          {encabezado}
        </h2>
        <p className="introduccion">{descripcion}</p>
        <ol>
          {pasos.map(([titulo, texto], indice) => (
            <li key={titulo}>
              <span aria-hidden="true">{String(indice + 1).padStart(2, '0')}</span>
              <div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <Enlace className="enlace-texto" href="/quienes-somos#equipo">
          Conoce al equipo <ArrowUpRight size={18} aria-hidden="true" />
        </Enlace>
      </div>
    </section>
  );
}
