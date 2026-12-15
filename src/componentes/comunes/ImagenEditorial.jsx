import { Imagen } from './Imagen.jsx';

/** Reserva el espacio de la fotografía y admite un pie o un recuadro sobre la imagen. */
export function ImagenEditorial({
  imagen,
  pie = null,
  claseProporcion = 'aspect-[4/3]',
  children = null,
}) {
  return (
    <figure className="m-0 min-w-0">
      <div className={`relative overflow-hidden rounded-xl bg-marca-claro ${claseProporcion}`}>
        <Imagen {...imagen} className="absolute inset-0" />
        {children}
      </div>
      {pie && <figcaption className="mt-3 texto-pequeno text-marca-secundario">{pie}</figcaption>}
    </figure>
  );
}
