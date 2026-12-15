import { ArrowDown } from 'lucide-react';
import { BotonEnlace } from './BotonEnlace.jsx';
import { Enlace } from './Enlace.jsx';
import { Imagen } from './Imagen.jsx';

/**
 * Muestra el título principal de una página interior. Admite una imagen, un enlace o filtros.
 * @param {object} propiedades
 * @param {string} propiedades.titulo
 * @param {string} [propiedades.antetitulo]
 * @param {string} [propiedades.descripcion]
 * @param {string} [propiedades.idSeccionSiguiente] Destino de la flecha de continuación.
 * @param {{etiqueta: string, href: string}} [propiedades.accion]
 * @param {import('react').ComponentProps<typeof Imagen>} [propiedades.imagen]
 * @param {import('react').ReactNode} [propiedades.children]
 */
export function CabeceraPagina({
  antetitulo,
  titulo,
  descripcion,
  accion,
  idSeccionSiguiente,
  imagen,
  children,
}) {
  return (
    <section className="cabecera-pagina" aria-labelledby="page-title">
      <div className="contenedor contenido-cabecera" data-photo={Boolean(imagen)}>
        <div>
          {antetitulo && <p className="antetitulo entrada entrada-1">{antetitulo}</p>}
          <h1 id="page-title" className="entrada entrada-2">
            {titulo}
          </h1>
          {descripcion && <p className="introduccion entrada entrada-3">{descripcion}</p>}
          {idSeccionSiguiente && (
            <Enlace href={'#' + idSeccionSiguiente} className="enlace-texto">
              Conocer el enfoque <ArrowDown size={17} aria-hidden="true" />
            </Enlace>
          )}
          {accion && (
            <div className="mt-8">
              <BotonEnlace {...accion} />
            </div>
          )}
          {children}
        </div>
        {imagen && (
          <div className="foto-cabecera">
            <Imagen {...imagen} loading="eager" />
          </div>
        )}
      </div>
    </section>
  );
}
