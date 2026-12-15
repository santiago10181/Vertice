import { IconoFlecha } from '../comunes/Iconos.jsx';

/** Controles reutilizables para cualquier carrusel horizontal. */
export function ControlesCarrusel({
  idLista,
  puedeRetroceder,
  puedeAvanzar,
  alRetroceder,
  alAvanzar,
}) {
  const claseBoton =
    'flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-marca-acento text-marca-oscuro transition-colors hover:bg-marca-acento-activo disabled:cursor-default disabled:bg-marca-claro disabled:text-marca-secundario/50';
  return (
    <div className="flex shrink-0 gap-2">
      <button
        type="button"
        aria-label="Ver anterior"
        aria-controls={idLista}
        disabled={!puedeRetroceder}
        onClick={alRetroceder}
        className={claseBoton}
      >
        <span className="rotate-180">
          <IconoFlecha />
        </span>
      </button>
      <button
        type="button"
        aria-label="Ver siguiente"
        aria-controls={idLista}
        disabled={!puedeAvanzar}
        onClick={alAvanzar}
        className={claseBoton}
      >
        <IconoFlecha />
      </button>
    </div>
  );
}
