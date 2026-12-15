import { agentesIA } from './agentesIA.js';
import { software } from './software.js';
import { edtech } from './edtech.js';
import { ciberseguridad } from './ciberseguridad.js';

/** El orden también determina la primera opción del selector y del formulario. */
const fichas = [agentesIA, software, edtech, ciberseguridad];

export const catalogoServicios = fichas.map((servicio) => ({
  destacado: false,
  tituloCorto: servicio.tituloMenu,
  posicionImagen: 'center',
  ...servicio,
  href: `/servicios/${servicio.id}`,
}));

export const enlacesServicios = catalogoServicios.map(({ tituloMenu, href }) => ({
  etiqueta: tituloMenu,
  href,
}));

/** Mantiene los enlaces antiguos a la línea de automatización. */
export function buscarServicio(id) {
  const idActual = id === 'automatizacion' ? 'agentes-ia' : id;
  return catalogoServicios.find((servicio) => servicio.id === idActual);
}

export const cabeceraServicios = {
  antetitulo: 'SERVICIOS',
  titulo: 'Tecnología para tu forma de trabajar.',
  descripcion:
    'Conectamos inteligencia artificial, software, educación y seguridad según el proceso que quieras mejorar.',
};

export const selectorServicios = {
  id: 'servicios',
  encabezado: 'Elige una solución.',
  elementos: catalogoServicios,
  accion: { etiqueta: 'Planear mi proyecto', href: '#contacto', variante: 'oscuro' },
};
