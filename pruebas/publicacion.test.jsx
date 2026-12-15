import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { obtenerMetadatos, rutasPublicas } from '../src/logica/metadatos.js';
import { catalogoServicios } from '../src/contenido/servicios/catalogo.js';
import { noticias } from '../src/contenido/noticias.js';
import { generarPagina } from '../src/generarPagina.jsx';

describe('Publicación estática', () => {
  it('genera títulos y descripciones independientes para todo el catálogo', () => {
    const total = 4 + catalogoServicios.length + noticias.length;
    expect(rutasPublicas).toHaveLength(total);
    expect(new Set(rutasPublicas.map((ruta) => obtenerMetadatos(ruta).titulo)).size).toBe(total);
    expect(new Set(rutasPublicas.map((ruta) => obtenerMetadatos(ruta).descripcion)).size).toBe(
      total,
    );
  });

  it.each(rutasPublicas)(
    'entrega contenido, navegación y contacto sin ejecutar JS en %s',
    (ruta) => {
      const { html, titulo, descripcion } = generarPagina(ruta);
      expect(titulo).not.toContain('Página no encontrada');
      expect(descripcion).toBeTruthy();
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toContain('id="contacto"');
      expect(html).toContain('href="' + ruta + '#contacto"');
      expect(html).not.toContain('FOTOGRAFÍA PENDIENTE');
      for (const [, origen] of html.matchAll(/<img[^>]*?src="(\/[^"]+)"/g)) {
        expect(existsSync('public' + origen)).toBe(true);
      }
      for (const [, id] of html.matchAll(/href="[^"]*#([^"]+)"/g)) {
        const local = html.includes('href="' + ruta + '#' + id + '"');
        if (local) expect(html).toContain('id="' + id + '"');
      }
    },
  );

  it('preserva alias y una página de error', () => {
    expect(obtenerMetadatos('/recursos')).toEqual(obtenerMetadatos('/noticias'));
    expect(obtenerMetadatos('/servicios/automatizacion')).toEqual(
      obtenerMetadatos('/servicios/agentes-ia'),
    );
    expect(generarPagina('/404').html).toContain('Esta página no existe.');
  });
});
