import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { Aplicacion } from './Aplicacion.jsx';
import { obtenerMetadatos, rutasPublicas } from './logica/metadatos.js';

export const rutas = [...rutasPublicas, '/404'];

/**
 * Genera el contenido y los metadatos de una URL durante la compilación.
 * StaticRouter permite usar las mismas páginas sin depender del navegador.
 */
export function generarPagina(ruta) {
  const aplicacion = (
    <StrictMode>
      <StaticRouter location={ruta}>
        <Aplicacion />
      </StaticRouter>
    </StrictMode>
  );
  return { html: renderToString(aplicacion), ...obtenerMetadatos(ruta) };
}
