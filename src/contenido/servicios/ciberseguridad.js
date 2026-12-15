import { fotoCuadrada, fotoPanoramica } from './imagenes.js';

/** Ciberseguridad y ciberdefensa. El bloque pagina contiene las secciones de la vista de detalle. */
export const ciberseguridad = {
  id: 'ciberseguridad',
  numero: '04',
  titulo: 'Ciberseguridad y ciberdefensa',
  tituloCorto: 'Ciberseguridad',
  tituloMenu: 'Ciberseguridad y ciberdefensa',
  objetivoEjemplo: 'Revisar los permisos de acceso a las aplicaciones de mi empresa.',
  ejemplo:
    'Revisamos quién tiene acceso a tus sistemas, identificamos riesgos y ayudamos a tu equipo a preparar un plan de respuesta.',
  resumen: 'Protección, prevención y resiliencia digital.',
  descripcion:
    'Te ayudamos a identificar riesgos, fortalecer medidas de protección y planificar la preparación y respuesta defensiva ante amenazas para tus sistemas, aplicaciones e información.',
  imagen: '/images/services/cybersecurity.webp',
  textoAlternativo: 'Imagen conceptual de un especialista inspeccionando servidores',
  encabezado: 'Seguridad y resiliencia desde el diseño.',
  capacidades: [
    'Diagnóstico y gestión de riesgos',
    'Buenas prácticas y fortalecimiento de controles',
    'Preparación y respuesta defensiva ante incidentes',
  ],
  pagina: {
    plantilla: 'aplicaciones',
    portada: {
      antetitulo: 'CIBERSEGURIDAD Y CIBERDEFENSA',
      titulo: 'Protege lo que hace avanzar a tu empresa.',
      descripcion:
        'Acompañamos a las organizaciones en la identificación de riesgos, el fortalecimiento de sus controles y la preparación defensiva frente a amenazas digitales, de acuerdo con sus necesidades y recursos.',
      imagen: fotoPanoramica(
        'cyber-overview',
        'Centro de operaciones de seguridad con profesionales y pantallas de monitoreo',
        'center',
        337,
      ),
    },
    indicadores: {
      id: 'enfoque-del-servicio',
      antetitulo: 'RESILIENCIA DIGITAL',
      encabezado: 'La seguridad es un proceso continuo.',
      descripcion:
        'Una estrategia defensiva combina prevención, protección y preparación. Priorizamos las medidas según el contexto, la exposición y los riesgos de la organización.',
      cifras: [
        {
          etiqueta: 'Áreas de trabajo: diagnóstico, fortalecimiento y preparación ante incidentes.',
          valor: '03',
        },
        {
          etiqueta: 'Un enfoque integrado de gestión de riesgos y protección digital.',
          valor: '01',
        },
      ],
    },
    reto: {
      id: 'reto-del-servicio',
      antetitulo: 'PROTECCIÓN Y PREVENCIÓN',
      encabezado: 'Seguridad y resiliencia desde el diseño.',
      descripcion:
        'Los sistemas digitales requieren controles proporcionados, procedimientos claros y personas preparadas. Ayudamos a identificar oportunidades de mejora y definir medidas defensivas para proteger la información y la continuidad de las operaciones.',
      puntos: [
        'Identificación y priorización de riesgos',
        'Fortalecimiento de controles y buenas prácticas',
        'Protección de aplicaciones, infraestructura e información',
        'Preparación y respuesta defensiva ante incidentes',
      ],
      imagen: fotoPanoramica(
        'cyber-challenge',
        'Especialista revisando infraestructura en un centro de datos',
        '74% center',
      ),
      destacado: { etiqueta: 'Prevención, protección y preparación defensiva.', valor: '03' },
    },
    aplicaciones: {
      id: 'capacidades',
      antetitulo: 'ÁREAS DE ACOMPAÑAMIENTO',
      encabezado: 'Una defensa digital adaptada a tu organización.',
      elementos: [
        {
          titulo: 'Diagnóstico y gestión de riesgos',
          descripcion:
            'Evaluación de necesidades y priorización de medidas de seguridad según el contexto de la organización.',
          imagen: fotoPanoramica(
            'cyber-consulting',
            'Profesionales analizando un panel de información de seguridad',
            '62% center',
            337,
          ),
        },
        {
          titulo: 'Fortalecimiento de controles',
          descripcion:
            'Acompañamiento en buenas prácticas de acceso, protección de sistemas y seguridad de aplicaciones.',
          imagen: fotoCuadrada('cybersecurity', 'Especialista inspeccionando servidores'),
        },
        {
          titulo: 'Preparación y respuesta defensiva',
          descripcion:
            'Apoyo en la definición de procedimientos, responsabilidades y acciones de recuperación ante incidentes.',
          imagen: fotoPanoramica(
            'ai-difference',
            'Infraestructura informática con indicadores de estado',
            '80% center',
          ),
        },
      ],
    },
  },
};
