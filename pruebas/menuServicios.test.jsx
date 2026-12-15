import { describe, expect, it } from 'vitest';
import { PanelServicios } from '../src/estructura/PanelServicios.jsx';
import {
  catalogoServicios,
  enlacesServicios,
  buscarServicio,
} from '../src/contenido/servicios/catalogo.js';
import { renderizar, renderizarRuta } from './renderizar.jsx';

describe('Catálogo y menú de servicios', () => {
  it('prioriza IA y conserva cuatro áreas', () => {
    expect(catalogoServicios.map((servicio) => servicio.id)).toEqual([
      'agentes-ia',
      'software',
      'edtech',
      'ciberseguridad',
    ]);
    expect(
      catalogoServicios.filter((servicio) => servicio.destacado).map((servicio) => servicio.id),
    ).toEqual(['agentes-ia']);
    expect(enlacesServicios.map((servicio) => servicio.href)).toEqual(
      catalogoServicios.map((servicio) => servicio.href),
    );
  });

  it('renderiza los cuatro destinos y un destacado', () => {
    const resultado = renderizar(
      <PanelServicios id="test-menu" elementos={catalogoServicios} rutaCatalogo="/servicios" />,
    );
    catalogoServicios.forEach((servicio) => expect(resultado).toContain(`href="${servicio.href}"`));
    expect(resultado).toContain('ai-agents.webp');
    expect(resultado).toContain('SOLUCIÓN DESTACADA');
  });

  it.each(catalogoServicios)('renderiza $href con marco compartido', (servicio) => {
    const resultado = renderizarRuta(servicio.href);
    expect(resultado).toContain(servicio.pagina?.portada.titulo ?? servicio.encabezado);
    expect(resultado.match(/<header\b/g)).toHaveLength(1);
    expect(resultado.match(/<footer\b/g)).toHaveLength(1);
  });

  it('mantiene la compatibilidad con automatización', () =>
    expect(buscarServicio('automatizacion').id).toBe('agentes-ia'));
  it('muestra 404 si el servicio no existe', () =>
    expect(renderizarRuta('/servicios/no-existe')).toContain('Esta página no existe.'));
});
