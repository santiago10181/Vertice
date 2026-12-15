import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { Aplicacion } from '../src/Aplicacion.jsx';

/** Prueba un componente con una URL en memoria, sin abrir un navegador. */
export function renderizar(elemento, ruta = '/') {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[ruta]}>{elemento}</MemoryRouter>);
}

/** Incluye la navegación, la página elegida por la URL y el pie. */
export function renderizarRuta(ruta = '/') {
  return renderizar(<Aplicacion />, ruta);
}
