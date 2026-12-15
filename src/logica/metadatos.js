import { inicio } from '../contenido/inicio.js';
import { quienesSomos } from '../contenido/quienesSomos.js';
import { cabeceraServicios, catalogoServicios } from '../contenido/servicios/catalogo.js';
import { noticias, cabeceraNoticias } from '../contenido/noticias.js';

// Cada fila reúne ruta, título y descripción. Las fichas y los artículos
// generan sus propias filas al entrar en el catálogo.
const entradas = [
  ['/', 'Agentes de IA y software a medida', inicio.portada.descripcion],
  ['/quienes-somos', 'Quiénes somos', quienesSomos.descripcion],
  ['/servicios', 'Servicios', cabeceraServicios.descripcion],
  ['/noticias', 'Noticias', cabeceraNoticias.descripcion],
  ...catalogoServicios.map((servicio) => [servicio.href, servicio.titulo, servicio.resumen]),
  ...noticias.map((articulo) => [articulo.href, articulo.titulo, articulo.descripcion]),
];

export const rutasPublicas = entradas.map(([ruta]) => ruta);
const paginas = new Map(
  entradas.map(([ruta, titulo, descripcion]) => [
    ruta,
    { titulo: 'Vértice Intelligence | ' + titulo, descripcion },
  ]),
);
const paginaAusente = {
  titulo: 'Vértice Intelligence | Página no encontrada',
  descripcion: 'Vuelve al inicio para explorar las soluciones de Vértice.',
};

/** Los enlaces históricos comparten metadatos con su destino actual. */
export function obtenerMetadatos(ruta) {
  if (ruta === '/servicios/automatizacion') return paginas.get('/servicios/agentes-ia');
  if (ruta === '/recursos') return paginas.get('/noticias');
  return paginas.get(ruta) ?? paginaAusente;
}
