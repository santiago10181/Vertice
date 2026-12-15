import { IconoBeneficio } from './IconoBeneficio.jsx';

/** Combina una capacidad del servicio con su icono y descripción. */
export function TarjetaBeneficio({ icono = 'distribucion', titulo, descripcion }) {
  return (
    <li className="flex min-h-[214px] min-w-0 flex-col rounded-xl border border-white/15 bg-marca-claro px-[23px] py-[22px] text-marca-oscuro max-[600px]:min-h-[210px]">
      <div className="mb-6 text-marca-azul">
        <IconoBeneficio nombre={icono} />
      </div>
      <div className="mt-auto">
        <h3 className="texto-titulo-beneficio">{titulo}</h3>
        <p className="mt-[14px] texto-pequeno">{descripcion}</p>
      </div>
    </li>
  );
}
