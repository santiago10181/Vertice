import { describe, it, expect } from 'vitest';
import { observarSecciones } from '../src/interaccion/useAparicionSecciones.js';
import { renderizarRuta } from './renderizar.jsx';

describe('Movimiento y accesibilidad', () => {
  it('presenta la portada sin esperar la descarga ni la reproducción del video', () => {
    const html = renderizarRuta('/');
    expect(html).toContain('id="inicio"');
    expect(html).toContain('escena-marca');
    expect(html).not.toContain('data-hero-entrance="waiting"');
    expect(html).toContain('<video');
    expect(html).toContain('poster="/images/hero-poster.jpg"');
    expect(html).toContain('href="/#servicios"');
    expect(html).not.toContain('data-motion-revealed');
  });

  it('reutiliza la entrada de portada en las rutas editoriales', () => {
    for (const ruta of [
      '/quienes-somos',
      '/servicios',
      '/servicios/agentes-ia',
      '/servicios/edtech',
      '/servicios/software',
      '/servicios/ciberseguridad',
      '/noticias',
    ]) {
      expect(renderizarRuta(ruta)).toContain('entrada entrada-2');
    }
  });

  it('conserva el zoom interno en las portadas fotográficas', () => {
    for (const ruta of ['/servicios/agentes-ia', '/servicios/edtech']) {
      const html = renderizarRuta(ruta);
      expect(html).toContain('zoom-foto');
      expect(html).not.toContain('motion-hero-container');
    }
  });

  it('tolera un contenedor ausente sin bloquear contenido', () => {
    expect(() => observarSecciones(null)()).not.toThrow();
  });
});
