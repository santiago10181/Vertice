import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { FichaIntegrante } from './FichaIntegrante.jsx';
import { ControlesCarrusel } from './ControlesCarrusel.jsx';
import { useCarruselHorizontal } from '../../interaccion/useCarruselHorizontal.js';

/** Genera una tarjeta por integrante y conecta los controles con la lista desplazable. */
export function Equipo({ id = 'equipo', antetitulo, encabezado, integrantes = [] }) {
  const idTitulo = `${id}-title`;
  const idLista = `${id}-lista`;
  const { refLista, puedeRetroceder, puedeAvanzar, desplazar } = useCarruselHorizontal(
    integrantes.length,
  );
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5 md:mb-12">
        <TituloSeccion id={idTitulo} antetitulo={antetitulo} encabezado={encabezado} />
        {integrantes.length > 1 && (
          <ControlesCarrusel
            idLista={idLista}
            puedeRetroceder={puedeRetroceder}
            puedeAvanzar={puedeAvanzar}
            alRetroceder={() => desplazar(-1)}
            alAvanzar={() => desplazar(1)}
          />
        )}
      </div>
      <ul
        id={idLista}
        ref={refLista}
        aria-label="Integrantes del equipo"
        tabIndex={integrantes.length ? 0 : undefined}
        className="m-0 grid list-none auto-cols-[86%] grid-flow-col grid-rows-1 items-stretch gap-5 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-3 sm:auto-cols-[calc((100%_-_1.25rem)/2)] lg:auto-cols-[calc((100%_-_2.5rem)/3)] motion-reduce:scroll-auto"
      >
        {integrantes.map((integrante) => (
          <li key={integrante.id} className="min-w-0 snap-start">
            <FichaIntegrante {...integrante} />
          </li>
        ))}
      </ul>
    </SeccionEditorial>
  );
}
