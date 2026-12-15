import { Imagen } from '../componentes/comunes/Imagen.jsx';
import { Enlace } from '../componentes/comunes/Enlace.jsx';
import { IconoFlecha } from '../componentes/comunes/Iconos.jsx';

/** Presentación del catálogo. El componente padre controla su apertura. */
export function PanelServicios({
  id = undefined,
  elementos = [],
  rutaCatalogo,
  alNavegar = undefined,
}) {
  const destacado = elementos.find((elemento) => elemento.destacado) ?? elementos[0];
  const restantes = elementos.filter((elemento) => elemento.id !== destacado?.id);
  return (
    <div
      id={id}
      className="min-[1101px]:absolute min-[1101px]:top-full min-[1101px]:left-1/2 min-[1101px]:-translate-x-1/2 min-[1101px]:w-[min(690px,calc(100vw-100px))] min-[1101px]:pt-4"
    >
      <div className="sobre-oscuro rounded-xl border border-white/20 bg-marca-oscuro p-4 text-white min-[1101px]:grid min-[1101px]:grid-cols-[1.05fr_1fr] min-[1101px]:gap-6 min-[1101px]:p-6 min-[1101px]:shadow-2xl">
        {destacado && (
          <Enlace
            href={destacado.href}
            onClick={alNavegar}
            className="group/cta block rounded-lg hover:text-marca-acento"
          >
            <span className="texto-etiqueta text-marca-acento">SOLUCIÓN DESTACADA</span>
            <span className="mt-2 block texto-titulo-tarjeta">{destacado.tituloMenu}</span>
            <span className="mt-1 block texto-pequeno text-white/75">{destacado.resumen}</span>
            <span className="relative mt-4 block aspect-[16/8] overflow-hidden rounded-lg bg-marca-azul">
              <Imagen
                src={destacado.imagen}
                alt=""
                className="transition-transform duration-300 group-hover/cta:scale-105 motion-reduce:transform-none"
              />
              <span className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-lg bg-marca-acento text-marca-oscuro">
                <IconoFlecha />
              </span>
            </span>
          </Enlace>
        )}
        <div className="mt-5 min-w-0 min-[1101px]:mt-0">
          <ul className="m-0 list-none divide-y divide-white/20 p-0">
            {restantes.map((servicio) => (
              <li key={servicio.id}>
                <Enlace
                  href={servicio.href}
                  onClick={alNavegar}
                  className="group/cta block rounded py-3 hover:text-marca-acento first:pt-2"
                >
                  <span className="flex items-start justify-between gap-3 texto-pequeno font-semibold">
                    <span>{servicio.tituloMenu}</span>
                    <span className="shrink-0 text-marca-acento">
                      <IconoFlecha />
                    </span>
                  </span>
                  <span className="mt-1 block texto-pequeno text-white/75">{servicio.resumen}</span>
                </Enlace>
              </li>
            ))}
          </ul>
          <Enlace
            href={rutaCatalogo}
            onClick={alNavegar}
            className="mt-3 inline-block rounded texto-etiqueta text-marca-acento underline underline-offset-4 hover:text-white"
          >
            VER TODOS LOS SERVICIOS
          </Enlace>
        </div>
      </div>
    </div>
  );
}
