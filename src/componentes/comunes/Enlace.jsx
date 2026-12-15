import { Link, useLocation } from 'react-router';

/**
 * Usa React Router para rutas internas y conserva los filtros al abrir un ancla.
 * Los destinos externos se delegan al navegador.
 */
export function Enlace({ href = '', children, ...atributos }) {
  const { pathname, search } = useLocation();
  if (href.startsWith('#'))
    return (
      <Link to={{ pathname, search, hash: href }} {...atributos}>
        {children}
      </Link>
    );
  if (href.startsWith('/') && !href.startsWith('//'))
    return (
      <Link to={href} {...atributos}>
        {children}
      </Link>
    );
  return (
    <a href={href} {...atributos}>
      {children}
    </a>
  );
}
