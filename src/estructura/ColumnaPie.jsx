import { Enlace } from '../componentes/comunes/Enlace.jsx';
/** Conserva el texto sin crear un enlace cuando falta el destino. */
export function ColumnaPie({ titulo, enlaces = [] }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-[14px] texto-etiqueta uppercase text-marca-secundario">{titulo}</h3>
      <ul className="m-0 flex list-none flex-col gap-[13px] p-0">
        {enlaces.map(({ etiqueta, href }, indice) => (
          <li key={`${indice}-${etiqueta}`} className="min-w-0">
            {href ? (
              <Enlace
                href={href}
                className="inline-block texto-pequeno font-medium text-marca-oscuro underline-offset-4 transition-colors hover:text-marca-azul hover:underline"
              >
                {etiqueta}
              </Enlace>
            ) : (
              <span className="inline-block texto-pequeno font-medium text-marca-oscuro">
                {etiqueta}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
