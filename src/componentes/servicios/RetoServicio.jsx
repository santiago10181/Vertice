import { SeccionEditorial } from '../comunes/SeccionEditorial.jsx';
import { TituloSeccion } from '../comunes/TituloSeccion.jsx';
import { ImagenEditorial } from '../comunes/ImagenEditorial.jsx';
import { ListaConFlechas } from './ListaConFlechas.jsx';

/** Agrupa el problema, los puntos clave y una foto con un recuadro opcional. */
export function RetoServicio({
  id,
  antetitulo,
  encabezado,
  descripcion,
  puntos,
  imagen,
  destacado,
}) {
  const idTitulo = `${id}-title`;
  return (
    <SeccionEditorial id={id} idTitulo={idTitulo}>
      <div className="grid gap-9 md:grid-cols-2 md:items-stretch md:gap-[clamp(30px,4.2vw,60px)]">
        <div className="flex min-w-0 flex-col justify-between gap-9">
          <TituloSeccion id={idTitulo} antetitulo={antetitulo} encabezado={encabezado} />
          <div>
            <p className="max-w-[600px] texto-cuerpo">{descripcion}</p>
            <ListaConFlechas elementos={puntos} />
          </div>
        </div>
        <ImagenEditorial
          imagen={imagen}
          claseProporcion="aspect-[5/4] md:aspect-auto md:h-full md:min-h-[440px]"
        >
          {destacado && (
            <div className="absolute inset-x-[clamp(12px,2.5vw,34px)] bottom-[clamp(12px,2.5vw,34px)] rounded-xl bg-marca-acento p-[clamp(14px,2vw,24px)] text-marca-oscuro">
              <div className="flex items-center justify-between gap-3 border-t border-marca-oscuro/70 pt-3">
                <p className="max-w-[25rem] texto-pequeno">{destacado.etiqueta}</p>
                <span className="shrink-0 texto-destacado">{destacado.valor}</span>
              </div>
            </div>
          )}
        </ImagenEditorial>
      </div>
    </SeccionEditorial>
  );
}
