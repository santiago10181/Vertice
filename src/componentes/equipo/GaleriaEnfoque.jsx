import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { ImagenEditorial } from '../comunes/ImagenEditorial.jsx';

/** Texto en dos columnas seguido de una galería de imágenes. */
export function GaleriaEnfoque({ id, antetitulo, encabezado, descripcion, imagenes = [] }) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <div className="grid items-start gap-7 md:grid-cols-2 md:gap-14">
        <TituloSeccion id={idTitulo} antetitulo={antetitulo} encabezado={encabezado} />
        <p className="max-w-[620px] texto-cuerpo text-marca-oscuro md:pt-1">{descripcion}</p>
      </div>
      <div className="mt-[clamp(28px,4vw,52px)] grid gap-6 md:grid-cols-2">
        {imagenes.map(({ pie, ...imagen }) => (
          <ImagenEditorial key={imagen.src} imagen={imagen} pie={pie} />
        ))}
      </div>
    </SeccionEditorial>
  );
}
