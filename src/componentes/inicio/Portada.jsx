import { ArrowDownRight } from 'lucide-react';
import { Enlace } from '../comunes/Enlace.jsx';
import { AnimacionMarca } from './AnimacionMarca.jsx';

/** Combina el video de marca con un único título y el acceso al selector de servicios. */
export function Portada({ portada }) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="portada sobre-oscuro">
      <AnimacionMarca video={portada.video} />
      <div className="texto-portada">
        <p className="antetitulo entrada entrada-1">{portada.antetitulo}</p>
        <h1 id="hero-title" className="entrada entrada-2">
          {portada.lineasTitulo.map((linea, indice) => (
            <span key={linea}>
              {indice > 0 && ' '}
              {linea}
            </span>
          ))}
        </h1>
        <p className="introduccion entrada entrada-3">{portada.descripcion}</p>
        <div className="acciones-portada entrada entrada-4">
          <Enlace href={portada.accion.href} className="enlace-portada">
            <span>{portada.accion.etiqueta}</span>
            <ArrowDownRight aria-hidden="true" />
          </Enlace>
        </div>
      </div>
    </section>
  );
}
