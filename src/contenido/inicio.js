/** Contenido de la portada y los bloques propios de Inicio. El orden se define en paginas/Inicio.jsx. */
export const inicio = {
  portada: {
    video: {
      mp4: '/videos/hero.mp4',
      poster: '/images/hero-poster.jpg',
      fotogramaFinal: '/images/hero-final.webp',
      intervaloMs: 10_000,
    },
    antetitulo: 'Tecnología + inteligencia artificial',
    lineasTitulo: ['Inteligencia que', 'transforma', 'negocios.'],
    descripcion:
      'Diseñamos agentes de IA y software a medida para conectar tus sistemas y automatizar el trabajo repetitivo.',
    accion: { etiqueta: 'Explorar soluciones', href: '/#servicios' },
  },
  enfoque: {
    id: 'nosotros',
    antetitulo: 'Nuestro enfoque',
    encabezado: 'Empezamos por una sola tarea.',
    descripcion:
      'Tu equipo conoce el proceso. Nosotros lo convertimos en un piloto que se pueda probar, medir y mejorar.',
    pasos: [
      [
        'Elegimos el proceso',
        'Identificamos dónde se repite el trabajo y medimos cuánto tarda hoy.',
      ],
      [
        'Construimos un piloto',
        'Conectamos las herramientas necesarias y acordamos qué debe autorizar una persona.',
      ],
      [
        'Comparamos resultados',
        'Revisamos tiempo, errores y calidad con tu equipo antes de ampliar el alcance.',
      ],
    ],
    imagen: {
      src: '/images/vertice-team.webp',
      alt: 'Tres profesionales revisan una propuesta en un portátil',
      width: 508,
      height: 508,
    },
  },
  calculadora: {
    id: 'por-que',
    antetitulo: 'Calculadora de tiempo',
    encabezado: '¿Cuántas horas podrías recuperar?',
    descripcion:
      'Elige una tarea de tu empresa. Compara los minutos que toma hoy con los que estimas que tomaría con un agente, incluida la revisión humana.',
  },
  demostracion: {
    id: 'plataforma',
    antetitulo: 'Vértice Workspace',
    encabezado: 'Prueba un agente en acción.',
    descripcion: 'Elige una tarea y revisa la propuesta del agente antes de dar el siguiente paso.',
  },
};
