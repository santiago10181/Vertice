import { useParams } from 'react-router';
import { buscarNoticia, buscarCategoria } from '../contenido/noticias.js';
import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { SeccionEditorial } from '../componentes/comunes/SeccionEditorial.jsx';
import { BotonEnlace } from '../componentes/comunes/BotonEnlace.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';
import { PaginaNoEncontrada } from './PaginaNoEncontrada.jsx';

/** Abre el artículo por su identificador y vuelve a la categoría de la publicación. */
export function DetalleNoticia() {
  const { idNoticia } = useParams();
  const articulo = buscarNoticia(idNoticia);
  if (!articulo) return <PaginaNoEncontrada />;
  return (
    <>
      <CabeceraPagina
        antetitulo={buscarCategoria(articulo.categoria)?.etiqueta}
        titulo={articulo.titulo}
        descripcion={articulo.descripcion}
      />
      <SeccionEditorial idTitulo="article-title">
        <article className="mx-auto max-w-3xl">
          <h2 id="article-title" className="sr-only">
            Artículo completo
          </h2>
          <div className="mb-10">
            <BotonEnlace
              etiqueta="VOLVER A NOTICIAS"
              href={`/noticias?categoria=${articulo.categoria}`}
              variante="oscuro"
            />
          </div>
          <div className="space-y-6 texto-cuerpo">
            {articulo.parrafos.map((parrafo, indice) => (
              <p key={indice}>{parrafo}</p>
            ))}
          </div>
          {articulo.servicioRelacionado && (
            <div className="mt-12 border-t border-marca-oscuro/25 pt-8">
              <BotonEnlace
                etiqueta="Explorar soluciones"
                href={articulo.servicioRelacionado}
                variante="oscuro"
              />
            </div>
          )}
        </article>
      </SeccionEditorial>
      <PlanificadorProyecto />
    </>
  );
}
