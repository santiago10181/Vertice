import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { TarjetaBeneficio } from './TarjetaBeneficio.jsx';

/** Muestra las capacidades de la plantilla editorial como una lista de tarjetas. */
export function BeneficiosServicio({ id, antetitulo, encabezado, elementos = [] }) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <TituloSeccion
        id={idTitulo}
        antetitulo={antetitulo}
        encabezado={encabezado}
        className="max-w-[740px]"
      />
      <ul className="mt-[clamp(26px,4vw,65px)] grid list-none grid-cols-1 gap-[22px] p-0 sm:grid-cols-2 lg:grid-cols-3">
        {elementos.map((elemento) => (
          <TarjetaBeneficio key={elemento.titulo} {...elemento} />
        ))}
      </ul>
    </SeccionEditorial>
  );
}
