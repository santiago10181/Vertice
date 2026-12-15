import { ArrowUpRight } from 'lucide-react';
import { Enlace } from './Enlace.jsx';

/** Da aspecto de botón a un enlace de navegación. La variante se adapta al fondo. */
export function BotonEnlace({
  etiqueta,
  href,
  variante = 'claro',
  className = '',
  onClick = undefined,
}) {
  return (
    <Enlace
      href={href}
      onClick={onClick}
      className={[
        'enlace-principal',
        variante === 'oscuro' ? 'enlace-principal--oscuro' : 'enlace-principal--claro',
        className,
      ].join(' ')}
    >
      <span>{etiqueta}</span>
      <ArrowUpRight aria-hidden="true" size={19} />
    </Enlace>
  );
}
