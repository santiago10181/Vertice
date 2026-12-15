import { describe, it, expect } from 'vitest';
import { ListaNoticias } from '../src/componentes/noticias/ListaNoticias.jsx';
import {
  noticias,
  categoriasNoticias,
  filtrarNoticias,
  buscarNoticia,
} from '../src/contenido/noticias.js';
import { sitio } from '../src/contenido/sitio.js';
import { renderizar, renderizarRuta } from './renderizar.jsx';

describe('Noticias', () => {
  it('centraliza categorías, identificadores y enlaces válidos', () => {
    expect(new Set(noticias.map((articulo) => articulo.id)).size).toBe(noticias.length);
    expect(noticias).toHaveLength(6);
    for (const articulo of noticias) {
      expect(categoriasNoticias.some((categoria) => categoria.id === articulo.categoria)).toBe(
        true,
      );
      expect(buscarNoticia(articulo.id)).toBe(articulo);
      expect(articulo.href).toBe(`/noticias/${articulo.id}`);
      expect(articulo.parrafos.length).toBeGreaterThan(1);
    }
    expect(sitio.navegacion.some((enlace) => enlace.href === '/noticias')).toBe(true);
  });

  it('muestra todas las tarjetas, sin imágenes obligatorias', () => {
    const resultado = renderizar(
      <ListaNoticias elementos={noticias} categorias={categoriasNoticias} />,
    );
    expect(resultado.match(/<article\b/g)).toHaveLength(6);
    expect(resultado).not.toContain('<img');
    noticias.forEach((articulo) => expect(resultado).toContain(`href="${articulo.href}"`));
  });

  it.each(['empresa', 'analisis'])('filtra por URL la categoría %s', (categoria) => {
    const resultado = renderizarRuta(`/noticias?categoria=${categoria}`);
    expect(resultado.match(/<article\b/g)).toHaveLength(filtrarNoticias(categoria).length);
    for (const articulo of noticias) {
      if (articulo.categoria === categoria) expect(resultado).toContain(`href="${articulo.href}"`);
      else expect(resultado).not.toContain(`href="${articulo.href}"`);
    }
    expect(resultado.match(/aria-pressed="true"/g)).toHaveLength(1);
  });

  it('usa Todas cuando el filtro es desconocido', () => {
    expect(renderizarRuta('/noticias?categoria=no-existe').match(/<article\b/g)).toHaveLength(6);
  });

  it('renderiza un estado vacío reutilizable', () => {
    expect(renderizar(<ListaNoticias elementos={[]} categorias={categoriasNoticias} />)).toContain(
      'No hay publicaciones',
    );
  });

  it.each(noticias)('renderiza $href con artículo y marco compartido', (articulo) => {
    const resultado = renderizarRuta(articulo.href);
    expect(resultado).toContain(articulo.titulo);
    expect(resultado).toContain(articulo.parrafos[0]);
    expect(resultado).toContain('VOLVER A NOTICIAS');
    expect(resultado.match(/<header\b/g)).toHaveLength(1);
    expect(resultado.match(/<footer\b/g)).toHaveLength(1);
  });

  it('muestra el 404 para una noticia inexistente', () => {
    expect(renderizarRuta('/noticias/no-existe')).toContain('Esta página no existe.');
  });
});
