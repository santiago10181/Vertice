import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { quienesSomos } from '../src/contenido/quienesSomos.js';
import { FichaIntegrante } from '../src/componentes/equipo/FichaIntegrante.jsx';
import { renderizar, renderizarRuta } from './renderizar.jsx';

describe('Quiénes somos', () => {
  it('compone los bloques en el orden editorial y comparte el marco', () => {
    const resultado = renderizarRuta('/quienes-somos');
    const ids = [
      'page-title',
      'nuestro-enfoque',
      'equipo',
      'nuestra-vision',
      'contacto',
      'pie-de-pagina',
    ];
    const posiciones = ids.map((id) => resultado.indexOf(`id="${id}"`));
    expect(posiciones.every((posicion) => posicion >= 0)).toBe(true);
    expect(posiciones).toEqual([...posiciones].sort((a, b) => a - b));
    expect(resultado.match(/<header\b/g)).toHaveLength(1);
    expect(resultado.match(/<footer\b/g)).toHaveLength(1);
  });

  it('incluye exactamente los tres integrantes aportados', () => {
    const resultado = renderizarRuta('/quienes-somos');
    expect(quienesSomos.equipo.integrantes).toHaveLength(3);
    for (const integrante of quienesSomos.equipo.integrantes) {
      expect(resultado).toContain(integrante.nombre);
      expect(resultado).toContain(integrante.especialidad);
    }
    expect(resultado).not.toContain('FOTOGRAFÍA PENDIENTE');
    for (const iniciales of ['FM', 'SM', 'VF']) expect(resultado).toContain('>' + iniciales + '</');
    expect(resultado).toContain('aria-controls="equipo-lista"');
  });

  it('usa fotografía real en lugar de iniciales cuando se configura', () => {
    const resultado = renderizar(
      <FichaIntegrante
        nombre="Felipe Mariño"
        especialidad="Especialista"
        imagen={{ src: '/images/team/felipe-marino.webp', width: 800, height: 1000 }}
      />,
    );
    expect(resultado).toContain('/images/team/felipe-marino.webp');
    expect(resultado).toContain('Retrato de Felipe Mariño');
    expect(resultado).not.toContain('FOTOGRAFÍA PENDIENTE');
  });

  it('mantiene disponibles los recursos editoriales y no altera Inicio', () => {
    for (const imagen of [...quienesSomos.enfoque.imagenes, quienesSomos.vision.imagen])
      expect(existsSync(`public${imagen.src}`)).toBe(true);
    const inicio = renderizarRuta('/');
    expect(inicio).toContain('hero-title');
    expect(inicio).not.toContain('id="equipo"');
  });
});
