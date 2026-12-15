import { IconoFlecha } from '../comunes/Iconos.jsx';

/** Lista editorial de puntos, reutilizable en cualquier servicio. */
export function ListaConFlechas({ elementos = [] }) {
  if (!elementos.length) return null;
  return (
    <ul className="mt-6 list-none p-0">
      {elementos.map((elemento) => (
        <li
          key={elemento}
          className="flex items-start gap-3 border-b border-marca-oscuro/30 py-4 texto-cuerpo last:border-b-0"
        >
          <span className="mt-0.5 shrink-0 text-marca-azul">
            <IconoFlecha />
          </span>
          <span>{elemento}</span>
        </li>
      ))}
    </ul>
  );
}
