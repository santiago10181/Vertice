import { describe, it, expect } from 'vitest';
import { quienesSomos } from '../src/contenido/quienesSomos.js';
import { cabeceraServicios, catalogoServicios } from '../src/contenido/servicios/catalogo.js';
import { sitio } from '../src/contenido/sitio.js';
import { Cabecera } from '../src/estructura/Cabecera.jsx';
import { renderizar, renderizarRuta } from './renderizar.jsx';

describe('Páginas y navegación con React Router', () => {
  it.each([
    ['/', 'hero-title'],
    ['/quienes-somos', quienesSomos.titulo],
    ['/servicios', cabeceraServicios.titulo],
    ['/noticias', 'NOTICIAS Y PERSPECTIVAS'],
  ])('renderiza %s con un marco compartido y enlace activo', (ruta, esperado) => {
    const resultado = renderizarRuta(ruta);
    expect(resultado).toContain(esperado);
    expect(resultado.match(/<header\b/g)).toHaveLength(1);
    expect(resultado.match(/<footer\b/g)).toHaveLength(1);
    expect(resultado.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it('permite enlazar a un servicio concreto con parámetros de consulta', () => {
    const resultado = renderizarRuta('/servicios?servicio=ciberseguridad');
    expect(resultado).toContain('cybersecurity.webp');
    expect(resultado).toContain(
      catalogoServicios.find((elemento) => elemento.id === 'ciberseguridad').descripcion,
    );
  });

  it('muestra el nuevo enlace Noticias y elimina Recursos de la navegación', () => {
    const resultado = renderizar(
      <Cabecera marca={sitio.marca} navegacion={sitio.navegacion} contacto={sitio.contacto} />,
      '/noticias',
    );
    expect(resultado).toContain('href="/noticias"');
    expect(resultado).not.toContain('href="/recursos"');
  });

  it('muestra 404 para rutas desconocidas', () => {
    expect(renderizarRuta('/no-existe')).toContain('Esta página no existe.');
  });
});
