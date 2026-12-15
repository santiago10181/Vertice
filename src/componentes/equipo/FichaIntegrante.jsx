import { Imagen } from '../comunes/Imagen.jsx';

/** No simula un retrato real si la fotografía no ha sido proporcionada. */
export function FichaIntegrante({ nombre, especialidad, descripcion = null, imagen }) {
  const iniciales = nombre
    .trim()
    .split(/\s+/)
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <article className="group h-full min-w-0 overflow-hidden rounded-xl border border-marca-azul/15 bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-marca-azul has-[img]:aspect-[4/5]">
        {imagen?.src ? (
          <Imagen
            {...imagen}
            alt={imagen.alt ?? `Retrato de ${nombre}`}
            posicion={imagen.posicion ?? '50% 35%'}
            className="absolute inset-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="relative flex h-full items-center justify-center overflow-hidden bg-linear-to-br from-marca-oscuro to-marca-azul"
          >
            <div className="absolute size-[75%] rounded-full border border-white/15" />
            <div className="absolute size-[55%] rounded-full border border-marca-acento/30" />
            <span className="relative texto-cifra text-marca-acento">{iniciales}</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 p-[clamp(18px,2vw,28px)]">
        <h3 className="texto-titulo-tarjeta">{nombre}</h3>
        <p className="texto-pequeno font-medium text-marca-azul">{especialidad}</p>
        {descripcion && (
          <p className="border-t border-marca-azul/15 pt-4 texto-pequeno text-marca-secundario">
            {descripcion}
          </p>
        )}
      </div>
    </article>
  );
}
