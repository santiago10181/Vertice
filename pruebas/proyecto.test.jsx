import { describe, expect, it } from 'vitest';
import { PlanificadorProyecto } from '../src/componentes/proyecto/PlanificadorProyecto.jsx';
import { valoresIniciales, calcularHoras } from '../src/logica/calculadora.js';
import { validarCanal, enlaceProyecto } from '../src/logica/contacto.js';
import { redactarResumen } from '../src/logica/resumen.js';
import { simulaciones } from '../src/contenido/simulaciones.js';
import { renderizar, renderizarRuta } from './renderizar.jsx';
import { catalogoServicios } from '../src/contenido/servicios/catalogo.js';
import { ResumenProyecto } from '../src/componentes/proyecto/ResumenProyecto.jsx';

describe('Workspace y estimación de tiempo', () => {
  it('cada simulación exige una decisión humana y tiene un cierre', () => {
    expect(new Set(simulaciones.map((elemento) => elemento.id)).size).toBe(3);
    for (const elemento of simulaciones) {
      expect(elemento.aprobacion).toMatch(/^Aprobar/);
      for (const clave of ['tarea', 'entrada', 'verificacion', 'borrador', 'resultado'])
        expect(elemento[clave]).toBeTruthy();
    }
  });

  it('convierte minutos mensuales a horas y permite resultados nulos o desfavorables', () => {
    expect(calcularHoras(valoresIniciales)).toBe(40);
    expect(calcularHoras({ tareasMensuales: 30, minutosActuales: 2, minutosConAgente: 1 })).toBe(
      0.5,
    );
    expect(calcularHoras({ tareasMensuales: 200, minutosActuales: 4, minutosConAgente: 4 })).toBe(
      0,
    );
    expect(calcularHoras({ tareasMensuales: 180, minutosActuales: 2, minutosConAgente: 5 })).toBe(
      -9,
    );
  });

  it('solo incluye el escenario en el resumen si se elige', () => {
    expect(redactarResumen('EdTech', 'Formar al equipo')).not.toContain('tareas al mes');
    expect(redactarResumen('Software', 'Reducir esperas', valoresIniciales)).toContain('40 horas');
    expect(
      redactarResumen('Software', 'Evaluar', {
        tareasMensuales: 60,
        minutosActuales: 3,
        minutosConAgente: 5,
      }),
    ).toContain('2 horas adicionales');
  });
});

describe('Contacto comercial', () => {
  it('sin canal ofrece una herramienta local sin enlace ficticio', () => {
    const html = renderizar(
      <PlanificadorProyecto
        configuracion={{ id: 'contacto', encabezado: 'Proyecto', canal: null }}
      />,
    );
    expect(html).toContain('Crear resumen');
    expect(html).not.toContain('href=');
  });

  it.each(['', 'sin canal', 'http://example.com', 'javascript:alert(1)', 'https://wa.me/abc'])(
    'descarta el destino no válido %s',
    (valor) => {
      expect(validarCanal(valor)).toBeNull();
    },
  );
  it('prepara borradores sin perder tildes, saltos de línea ni signos', () => {
    const borrador = 'Diseño & operación\nId #23?';
    const correo = enlaceProyecto(validarCanal('mailto:equipo@example.com'), borrador);
    expect(new URL(correo).searchParams.get('body')).toBe(borrador);
    const whatsapp = enlaceProyecto(validarCanal('https://wa.me/0000000000'), borrador);
    expect(new URL(whatsapp).searchParams.get('text')).toBe(borrador);
    expect(enlaceProyecto(validarCanal('https://example.com/reunion'), borrador)).toBe(
      'https://example.com/reunion',
    );
    expect(enlaceProyecto(null, borrador)).toBeNull();
  });
});

describe('Conexión entre el catálogo y el planificador', () => {
  it.each(catalogoServicios)(
    'propone el servicio y el ejemplo correctos al abrir $href',
    (servicio) => {
      const html = renderizarRuta(servicio.href);
      expect(html).toMatch(new RegExp(`<option[^>]*value="${servicio.id}"[^>]*selected`));
      expect(html).toContain(servicio.objetivoEjemplo);
      expect(html).not.toContain('type="checkbox"');
    },
  );

  it.each([
    ['software', 'software'],
    ['automatizacion', 'agentes-ia'],
    ['desconocido', 'agentes-ia'],
  ])('elige una propuesta válida para ?servicio=%s', (consulta, esperado) => {
    const html = renderizarRuta('/servicios?servicio=' + consulta);
    expect(html).toMatch(new RegExp(`<option[^>]*value="${esperado}"[^>]*selected`));
  });

  it('ofrece incluir el cálculo solo en Inicio', () => {
    const html = renderizarRuta('/');
    expect(html).toContain('type="checkbox"');
    expect(html).toContain('40 h recuperables al mes');
  });

  it('un enlace de agenda no adjunta el resumen', () => {
    const html = renderizar(
      <ResumenProyecto
        resumen="Objetivo de prueba"
        canal={validarCanal('https://example.com/cita')}
        etiquetaCanal="Abrir agenda"
        alEditar={() => {}}
      />,
    );
    expect(html).not.toContain('https://example.com/cita');
    expect(html).toContain('download="Proyecto-Vertice.txt"');
  });
});
