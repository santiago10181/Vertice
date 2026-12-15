import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { buscarServicio } from '../src/contenido/servicios/catalogo.js';
import { renderizarRuta } from './renderizar.jsx';

describe('Páginas editoriales de los cuatro servicios', () => {
  it.each(['agentes-ia', 'edtech'])(
    'renderiza la portada, reto, beneficios y cierre de %s',
    (id) => {
      const { pagina } = buscarServicio(id);
      const html = renderizarRuta(`/servicios/${id}`);
      expect(html).toContain(pagina.portada.titulo);
      expect(html).toContain(pagina.reto.encabezado);
      expect(html).toContain(pagina.beneficios.encabezado);
      expect(html).toContain(pagina.cierre.encabezado);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html.match(/<header\b/g)).toHaveLength(1);
      expect(html.match(/<footer\b/g)).toHaveLength(1);
      for (const elemento of pagina.beneficios.elementos) expect(html).toContain(elemento.titulo);
      for (const imagen of [pagina.portada.imagen, pagina.reto.imagen, pagina.cierre.imagen]) {
        expect(existsSync(`public${imagen.src}`)).toBe(true);
        expect(html).toContain(imagen.src);
      }
    },
  );
  it.each(['software', 'ciberseguridad'])('renderiza la plantilla de aplicaciones de %s', (id) => {
    const { pagina } = buscarServicio(id);
    const html = renderizarRuta(`/servicios/${id}`);
    expect(pagina.plantilla).toBe('aplicaciones');
    for (const titulo of [
      pagina.portada.titulo,
      pagina.indicadores.encabezado,
      pagina.reto.encabezado,
      pagina.aplicaciones.encabezado,
    ])
      expect(html).toContain(titulo);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html.match(/<header\b/g)).toHaveLength(1);
    expect(html.match(/<footer\b/g)).toHaveLength(1);
    expect(html.match(/<dt\b/g)).toHaveLength(2);
    expect(html).toContain('#enfoque-del-servicio"');
    for (const elemento of pagina.aplicaciones.elementos) expect(html).toContain(elemento.titulo);
    for (const imagen of [
      pagina.portada.imagen,
      pagina.reto.imagen,
      ...pagina.aplicaciones.elementos.map((elemento) => elemento.imagen),
    ]) {
      expect(existsSync(`public${imagen.src}`)).toBe(true);
      expect(html).toContain(imagen.src);
    }
  });
});
