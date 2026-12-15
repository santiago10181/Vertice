import { ArrowUpRight } from 'lucide-react';
import { Enlace } from '../comunes/Enlace.jsx';

/** Toda la tarjeta forma un único enlace a la noticia completa. */
export function TarjetaNoticia({ nombreCategoria, titulo, descripcion, href }) {
  return (
    <article className="tarjeta-noticia">
      <Enlace href={href}>
        <p>{nombreCategoria}</p>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <span>
          Leer artículo <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </Enlace>
    </article>
  );
}
