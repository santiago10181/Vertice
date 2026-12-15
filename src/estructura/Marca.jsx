import { Enlace } from '../componentes/comunes/Enlace.jsx';

/** Elige el logotipo según el fondo y proporciona un enlace accesible a Inicio. */
export function Marca({ nombre, inicio = '/', fondoOscuro = false }) {
  const logotipo = fondoOscuro
    ? '/images/vertice-logo-dark.png'
    : '/images/vertice-intelligence.webp';
  return (
    <Enlace href={inicio} aria-label={nombre + ', volver al inicio'} className="logotipo">
      <img
        src={logotipo}
        width={fondoOscuro ? 1529 : 1536}
        height={fondoOscuro ? 422 : 512}
        alt={nombre}
      />
    </Enlace>
  );
}
