import { BrowserRouter } from 'react-router';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Aplicacion } from './Aplicacion.jsx';

import './estilos/base.css';
import './estilos/estructura.css';
import './estilos/secciones.css';
import './estilos/simulador.css';
import './estilos/calculadora.css';
import './estilos/proyecto.css';
import './estilos/movimiento.css';
import './estilos/portada.css';
import './estilos/editorial.css';
import './estilos/servicios.css';
import './estilos/noticias.css';

// El mismo punto de montaje se usa en desarrollo y en las páginas estáticas.
const contenedor = document.getElementById('app');
if (!contenedor) throw new Error('No se encontró #app en index.html');

const aplicacion = (
  <StrictMode>
    <BrowserRouter>
      <Aplicacion />
    </BrowserRouter>
  </StrictMode>
);
const parametros = new URLSearchParams(window.location.search);
const ruta = window.location.pathname;
const conFiltro =
  (ruta === '/noticias' && parametros.has('categoria')) ||
  (ruta === '/servicios' && parametros.has('servicio'));

// Hidratar significa conectar React al HTML ya generado sin crearlo de nuevo.
// En desarrollo y en enlaces con filtros, el contenido se construye desde cero.
if (contenedor.dataset.page === ruta && !conFiltro) {
  hydrateRoot(contenedor, aplicacion);
} else {
  createRoot(contenedor).render(aplicacion);
}
