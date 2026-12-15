import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { inicio } from '../src/contenido/inicio.js';
import { selectorServicios, catalogoServicios } from '../src/contenido/servicios/catalogo.js';
import { sitio } from '../src/contenido/sitio.js';
import { SelectorServicios } from '../src/componentes/servicios/SelectorServicios.jsx';
import { Cabecera } from '../src/estructura/Cabecera.jsx';
import { Portada } from '../src/componentes/inicio/Portada.jsx';
import { Marca } from '../src/estructura/Marca.jsx';
import { BotonEnlace } from '../src/componentes/comunes/BotonEnlace.jsx';
import { NuestroEnfoque } from '../src/componentes/inicio/NuestroEnfoque.jsx';
import { Imagen } from '../src/componentes/comunes/Imagen.jsx';
import { CalculadoraTiempo } from '../src/componentes/inicio/CalculadoraTiempo.jsx';
import { DemostracionWorkspace } from '../src/componentes/inicio/DemostracionWorkspace.jsx';
import { TarjetaBeneficio } from '../src/componentes/servicios/TarjetaBeneficio.jsx';
import { PlanificadorProyecto } from '../src/componentes/proyecto/PlanificadorProyecto.jsx';
import { ColumnaPie } from '../src/estructura/ColumnaPie.jsx';
import { PieDePagina } from '../src/estructura/PieDePagina.jsx';
import { renderizar, renderizarRuta } from './renderizar.jsx';

describe('Componentes y secciones de Vértice', () => {
  it('integra la sección de servicios inmediatamente después de la portada', () => {
    const resultado = renderizarRuta();
    const ids = [
      'inicio',
      'servicios',
      'plataforma',
      'por-que',
      'nosotros',
      'contacto',
      'pie-de-pagina',
    ];
    for (const id of ids) expect(resultado).toContain(`id="${id}"`);
    expect(ids.map((id) => resultado.indexOf(`id="${id}"`))).toEqual(
      [...ids.map((id) => resultado.indexOf(`id="${id}"`))].sort((a, b) => a - b),
    );
  });

  it('solo crea una cabecera y un pie de página', () => {
    const resultado = renderizarRuta();
    expect(resultado.match(/<header\b/g)).toHaveLength(1);
    expect(resultado.match(/<footer\b/g)).toHaveLength(1);
  });

  it('usa la marca VÉRTICE en todos los componentes principales', () => {
    expect(renderizar(<Marca {...sitio.marca} />)).toContain('VÉRTICE');
    expect(
      renderizar(<PieDePagina {...sitio.pieDePagina} nombreMarca={sitio.marca.nombre} />),
    ).toContain('Vértice');
  });

  it('la cabecera contiene navegación accesible', () => {
    const resultado = renderizar(
      <Cabecera marca={sitio.marca} navegacion={sitio.navegacion} contacto={sitio.contacto} />,
    );
    expect(resultado).toContain('aria-expanded="false"');
    expect(resultado).toContain('id="navegacion-principal"');
    expect(resultado).toContain('Servicios');
    expect(resultado).toContain('aria-controls="navegacion-principal"');
    expect(resultado).toContain('aria-label="Abrir navegación"');
  });

  it('usa el archivo de marca de cada fondo, sin sustituirlo por texto', () => {
    const claro = renderizar(<Marca {...sitio.marca} />);
    const fondoOscuro = renderizar(<Marca {...sitio.marca} fondoOscuro />);
    expect(claro).toContain('vertice-intelligence.webp');
    expect(fondoOscuro).toContain('vertice-logo-dark.png');
    for (const marcado of [claro, fondoOscuro]) {
      expect(marcado).toContain('alt="VÉRTICE Intelligence S.A.S. BIC"');
      expect(marcado.match(/<img\b/g)).toHaveLength(1);
    }
  });

  it('recupera el titular y el acceso a las soluciones', () => {
    const resultado = renderizar(<Portada portada={inicio.portada} />);
    for (const linea of ['Inteligencia que', 'transforma', 'negocios.'])
      expect(resultado).toContain(linea);
    expect(resultado).toContain('Explorar soluciones');
    expect(resultado).toContain('href="/#servicios"');
    expect(inicio.portada.video.mp4).toBe('/videos/hero.mp4');
    expect(inicio.portada.video.intervaloMs).toBe(10_000);
    for (const clave of ['mp4', 'poster', 'fotogramaFinal']) {
      expect(existsSync('public' + inicio.portada.video[clave])).toBe(true);
    }
  });

  it('revela la marca de forma automática y en silencio, en la portada', () => {
    const resultado = renderizar(<Portada portada={inicio.portada} />).toLowerCase();
    expect(resultado.match(/<video\b/g)).toHaveLength(1);
    const video = resultado.match(/<video[^>]*>/)[0];
    for (const atributo of ['autoplay', 'muted', 'playsinline']) expect(video).toContain(atributo);
    expect(video).not.toMatch(/controls|loop/);
    expect(resultado).toContain('src="/videos/hero.mp4"');
    expect(resultado).toContain('prefers-reduced-motion: no-preference');
    expect(resultado).not.toMatch(/<dialog|ver video|vertice-prisma/);
  });

  it('el selector muestra los cuatro títulos, con el primero seleccionado', () => {
    const resultado = renderizar(<SelectorServicios {...selectorServicios} />);
    for (const elemento of catalogoServicios) expect(resultado).toContain(elemento.titulo);
    expect(resultado.match(/data-service-select="true"/g)).toHaveLength(4);
    expect(resultado.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(resultado).toContain(catalogoServicios[0].descripcion);
  });

  it('la sección de servicios mantiene una sola fotografía visible y CTA compartido', () => {
    const resultado = renderizar(<SelectorServicios {...selectorServicios} />);
    expect(resultado.match(/<img\b/g)).toHaveLength(1);
    expect(resultado).toContain('ai-agents.webp');
    expect(resultado).toContain('Planear mi proyecto');
  });

  it('los servicios se configuran desde el catálogo y tienen imágenes WebP disponibles', () => {
    for (const elemento of catalogoServicios) {
      expect(elemento.id).toMatch(/^[a-z-]+$/);
      expect(existsSync(`public${elemento.imagen}`)).toBe(true);
    }
    expect(new Set(catalogoServicios.map((elemento) => elemento.id)).size).toBe(4);
  });

  it('la sección funciona sin servicios', () => {
    const resultado = renderizar(<SelectorServicios id="demo" encabezado="Demo" elementos={[]} />);
    expect(resultado).toContain('Demo');
    expect(resultado).not.toContain('data-service-select');
  });

  it('la imagen reutilizable conserva accesibilidad, carga y escape JSX', () => {
    const resultado = renderizar(<Imagen src="/example.svg" alt="<script>alert(1)</script>" />);
    expect(resultado).toContain('loading="lazy"');
    expect(resultado).toContain('&lt;script&gt;');
    expect(resultado).not.toContain('<script>');
  });

  it('NuestroEnfoque mantiene imagen independiente y descripción', () => {
    const resultado = renderizar(<NuestroEnfoque {...inicio.enfoque} />);
    expect(resultado).toContain('vertice-team.webp');
    expect(resultado).toContain('Empezamos por una sola tarea');
  });

  it('propone un escenario de tiempo editable y explica el cálculo', () => {
    const resultado = renderizar(<CalculadoraTiempo {...inicio.calculadora} />);
    expect(resultado.match(/type="range"/g)).toHaveLength(3);
    expect(resultado).toContain('40 h');
    expect(resultado).toContain('Estimación según tus valores');
    expect(resultado).toContain('revisión');
  });

  it('permite elegir entre tres simulaciones de Workspace', () => {
    const resultado = renderizar(<DemostracionWorkspace {...inicio.demostracion} />);
    expect(resultado.match(/aria-controls="demo-panel"/g)).toHaveLength(3);
    expect(resultado.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(resultado).toContain('Simulación');
    expect(resultado).toContain('Datos ficticios');
    expect(resultado).toContain('Ejecutar agente');
  });

  it('TarjetaBeneficio acepta textos y propiedades', () => {
    const resultado = renderizar(<TarjetaBeneficio titulo="A & B" descripcion="Hola" />);
    expect(resultado).toContain('A &amp; B');
  });

  it('BotonEnlace conserva sus variantes y escapa texto peligroso', () => {
    const resultado = renderizar(
      <BotonEnlace etiqueta="<img onerror=alert(1)>" href="#contacto" variante="oscuro" />,
    );
    expect(resultado).toContain('&lt;img');
    expect(resultado).not.toContain('<img onerror');
    expect(resultado).toContain('enlace-principal--oscuro');
  });

  it('PlanificadorProyecto muestra destino del contacto y mensaje', () => {
    const resultado = renderizar(<PlanificadorProyecto />);
    expect(resultado).toContain('id="contacto"');
    expect(resultado).toContain('Crear resumen');
    expect(resultado).not.toContain('Pronto podrás escribirnos');
    expect(resultado).not.toContain('href="/#pie-de-pagina"');
  });

  it('ColumnaPie no convierte enlaces sin href en enlaces rotos', () => {
    const resultado = renderizar(
      <ColumnaPie
        titulo="Ejemplo"
        enlaces={[{ etiqueta: 'Con destino', href: '#servicios' }, { etiqueta: 'Sin destino' }]}
      />,
    );
    expect(resultado.match(/<a\b/g)).toHaveLength(1);
  });

  it('PieDePagina mantiene columnas y derechos de autor', () => {
    const resultado = renderizar(
      <PieDePagina
        {...sitio.pieDePagina}
        nombreMarca={sitio.marca.nombre}
        inicio={sitio.marca.inicio}
      />,
    );
    expect(resultado.match(/<h3\b/g)).toHaveLength(sitio.pieDePagina.columnas.length);
    expect(resultado).toContain('© 2026 Vértice');
  });
});
