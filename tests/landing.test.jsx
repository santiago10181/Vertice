import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { existsSync } from 'node:fs';
import { ContactCtaSection } from '../src/components/ContactCtaSection.jsx';
import { defaults, estimate, contactChannel, projectLink, writeBrief } from '../src/config/project.js';
import { demos } from '../src/config/demos.js';
import { metadata, publicPaths } from '../src/config/pages.js';
import { serviceItems } from '../src/config/services.js';
import { newsArticles } from '../src/config/news.js';
import { render } from '../src/render.jsx';

describe('Publicación estática', () => {
  it('genera títulos y descripciones independientes para todo el catálogo', () => {
    const total = 4 + serviceItems.length + newsArticles.length;
    expect(publicPaths).toHaveLength(total);
    expect(new Set(publicPaths.map(path => metadata(path).title)).size).toBe(total);
    expect(new Set(publicPaths.map(path => metadata(path).description)).size).toBe(total);
  });

  it.each(publicPaths)('entrega contenido, navegación y contacto sin ejecutar JS en %s', path => {
    const { html, title, description } = render(path);
    expect(title).not.toContain('Página no encontrada');
    expect(description).toBeTruthy();
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain('id="contacto"');
    expect(html).toContain('href="' + path + '#contacto"');
    expect(html).not.toContain('FOTOGRAFÍA PENDIENTE');
    for (const [, source] of html.matchAll(/<img[^>]*?src="(\/[^"]+)"/g)) {
      expect(existsSync('public' + source)).toBe(true);
    }
    for (const [, id] of html.matchAll(/href="[^"]*#([^"]+)"/g)) {
      const local = html.includes('href="' + path + '#' + id + '"');
      if (local) expect(html).toContain('id="' + id + '"');
    }
  });

  it('preserva alias y una página de error', () => {
    expect(metadata('/recursos')).toEqual(metadata('/noticias'));
    expect(metadata('/servicios/automatizacion')).toEqual(metadata('/servicios/agentes-ia'));
    expect(render('/404').html).toContain('Esta página no existe.');
  });
});

describe('Workspace y estimación de tiempo', () => {
  it('cada simulación exige una decisión humana y tiene un cierre', () => {
    expect(new Set(demos.map(item => item.id)).size).toBe(3);
    for (const item of demos) {
      expect(item.review).toMatch(/^Aprobar/);
      for (const key of ['task', 'input', 'check', 'draft', 'done']) expect(item[key]).toBeTruthy();
    }
  });
  it('convierte minutos mensuales a horas y permite resultados nulos o desfavorables', () => {
    expect(estimate(defaults)).toBe(40);
    expect(estimate({ count: 30, before: 2, after: 1 })).toBe(.5);
    expect(estimate({ count: 200, before: 4, after: 4 })).toBe(0);
    expect(estimate({ count: 180, before: 2, after: 5 })).toBe(-9);
  });
  it('solo incluye el escenario en el resumen si se elige', () => {
    expect(writeBrief('EdTech', 'Formar al equipo')).not.toContain('tareas al mes');
    expect(writeBrief('Software', 'Reducir esperas', defaults)).toContain('40 horas');
    expect(writeBrief('Software', 'Evaluar', { count: 60, before: 3, after: 5 })).toContain('2 horas adicionales');
  });
});

describe('Contacto comercial', () => {
  it('sin canal ofrece una herramienta local sin enlace ficticio', () => {
    const html = renderToStaticMarkup(<MemoryRouter><ContactCtaSection heading="Proyecto" /></MemoryRouter>);
    expect(html).toContain('Crear resumen');
    expect(html).not.toContain('href=');
  });
  it.each(['', 'sin canal', 'http://example.com', 'javascript:alert(1)', 'https://wa.me/abc'])('descarta el destino no válido %s', value => {
    expect(contactChannel(value)).toBeNull();
  });
  it('prepara borradores sin perder tildes, saltos de línea ni signos', () => {
    const brief = 'Diseño & operación\nId #23?';
    const email = projectLink(contactChannel('mailto:equipo@example.com'), brief);
    expect(new URL(email).searchParams.get('body')).toBe(brief);
    const whatsapp = projectLink(contactChannel('https://wa.me/0000000000'), brief);
    expect(new URL(whatsapp).searchParams.get('text')).toBe(brief);
    expect(projectLink(contactChannel('https://example.com/reunion'), brief)).toBe('https://example.com/reunion');
    expect(projectLink(null, brief)).toBeNull();
  });
});
