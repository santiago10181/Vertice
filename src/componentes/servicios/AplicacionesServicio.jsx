import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { ImagenEditorial } from '../comunes/ImagenEditorial.jsx';

/** Galería de capacidades con fotografía y texto, configurable por servicio. */
export function AplicacionesServicio({ id, antetitulo, encabezado, elementos = [] }) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <TituloSeccion
        id={idTitulo}
        antetitulo={antetitulo}
        encabezado={encabezado}
        className="max-w-3xl"
      />
      <ul className="mt-[clamp(32px,5vw,64px)] grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {elementos.map((elemento) => (
          <li key={elemento.titulo} className="min-w-0">
            <ImagenEditorial imagen={elemento.imagen} claseProporcion="aspect-[5/4]" />
            <h3 className="mt-5 texto-titulo-tarjeta">{elemento.titulo}</h3>
            <p className="mt-3 texto-cuerpo text-marca-oscuro/85">{elemento.descripcion}</p>
          </li>
        ))}
      </ul>
    </SeccionEditorial>
  );
}
