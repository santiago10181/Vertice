import { SeccionEditorial } from './SeccionEditorial.jsx';
import { TituloSeccion } from './TituloSeccion.jsx';
import { ImagenEditorial } from './ImagenEditorial.jsx';
import { BotonEnlace } from './BotonEnlace.jsx';

/** Combina una foto con un título, una descripción y un enlace opcional. */
export function TextoConImagen({
  id,
  antetitulo,
  encabezado,
  descripcion,
  imagen,
  pieImagen = null,
  accion,
}) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <div className="grid gap-8 md:grid-cols-2 md:items-stretch md:gap-[clamp(28px,4vw,60px)]">
        <ImagenEditorial imagen={imagen} pie={pieImagen} claseProporcion="aspect-[5/4]" />
        <div className="flex flex-col justify-between gap-10">
          <TituloSeccion id={idTitulo} antetitulo={antetitulo} encabezado={encabezado} />
          <div>
            <p className="max-w-[620px] texto-cuerpo">{descripcion}</p>
            {accion && (
              <div className="mt-6">
                <BotonEnlace {...accion} />
              </div>
            )}
          </div>
        </div>
      </div>
    </SeccionEditorial>
  );
}
