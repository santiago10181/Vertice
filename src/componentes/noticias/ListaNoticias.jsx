import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TarjetaNoticia } from './TarjetaNoticia.jsx';

/** Anuncia la cantidad de resultados y muestra un mensaje cuando la categoría está vacía. */
export function ListaNoticias({ elementos, categorias, id = 'publicaciones' }) {
  return (
    <SeccionEditorial id={id} idTitulo={`${id}-title`}>
      <h2 id={`${id}-title`} className="sr-only">
        Publicaciones
      </h2>
      <p role="status" className="sr-only">
        {elementos.length} publicaciones disponibles
      </p>
      {elementos.length ? (
        <ul className="m-0 grid list-none gap-[clamp(16px,1.75vw,24px)] p-0 sm:grid-cols-2 lg:grid-cols-3">
          {elementos.map((articulo) => (
            <li key={articulo.id}>
              <TarjetaNoticia
                {...articulo}
                nombreCategoria={
                  categorias.find((categoria) => categoria.id === articulo.categoria)?.etiqueta ??
                  articulo.categoria
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-8 text-marca-secundario">
          No hay publicaciones en esta categoría por ahora.
        </p>
      )}
    </SeccionEditorial>
  );
}
