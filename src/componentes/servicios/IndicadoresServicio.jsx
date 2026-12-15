import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { FilaIndicador } from './FilaIndicador.jsx';

/** Las cifras cuentan capacidades de la propuesta. No representan resultados de clientes. */
export function IndicadoresServicio({ id, antetitulo, encabezado, descripcion, cifras = [] }) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo} tono="azul">
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <TituloSeccion id={idTitulo} antetitulo={antetitulo} encabezado={encabezado} />
          {descripcion && <p className="mt-8 max-w-xl texto-cuerpo text-white/90">{descripcion}</p>}
        </div>
        <dl className="m-0" aria-label="Alcance de la solución">
          {cifras.map((cifra) => (
            <FilaIndicador key={cifra.etiqueta} {...cifra} />
          ))}
        </dl>
      </div>
    </SeccionEditorial>
  );
}
