import { fotoCuadrada, fotoPanoramica } from './imagenes.js';

/** Desarrollo de software. El bloque pagina contiene las secciones de la vista de detalle. */
export const software = {
  id: 'software',
  numero: '02',
  titulo: 'Desarrollo de software',
  tituloCorto: 'Software a medida',
  tituloMenu: 'Desarrollo de software',
  objetivoEjemplo: 'Reunir las solicitudes de varias oficinas en un solo portal.',
  ejemplo:
    'Reúne trámites, archivos y aprobaciones en una oficina virtual que se conecta con las herramientas de tu empresa.',
  resumen: 'Aplicaciones web y plataformas digitales a medida.',
  descripcion:
    'Creamos plataformas, aplicaciones web y herramientas a medida con interfaces claras, arquitectura escalable y foco en los procesos reales de tu negocio.',
  imagen: '/images/services/software.webp',
  textoAlternativo: 'Imagen conceptual de desarrollo de software con monitores de código',
  encabezado: 'Software que evoluciona con tu negocio.',
  capacidades: [
    'Aplicaciones y plataformas web',
    'Diseño y desarrollo de productos digitales',
    'APIs e integración de sistemas',
  ],
  pagina: {
    plantilla: 'aplicaciones',
    portada: {
      antetitulo: 'DESARROLLO DE SOFTWARE',
      titulo: 'Software que evoluciona con tu negocio.',
      descripcion:
        'Diseñamos y desarrollamos aplicaciones web, plataformas digitales e integraciones a medida. Tecnología pensada para resolver necesidades reales, conectar tus procesos y acompañar el crecimiento de tu empresa.',
      imagen: fotoPanoramica(
        'software-overview',
        'Equipo de desarrollo trabajando en una oficina tecnológica con monitores de código',
        'center',
        337,
      ),
    },
    indicadores: {
      id: 'enfoque-del-servicio',
      antetitulo: 'INGENIERÍA CON PROPÓSITO',
      encabezado: 'Una visión integral del producto digital.',
      descripcion:
        'Desde entender el problema hasta construir y validar la solución, conectamos las necesidades del negocio con decisiones técnicas sostenibles.',
      cifras: [
        {
          etiqueta: 'Tipos de soluciones: plataformas web, productos digitales e integraciones.',
          valor: '03',
        },
        {
          etiqueta: 'Etapas de trabajo: diagnóstico, diseño, desarrollo y validación para el despliegue.',
          valor: '04',
        },
      ],
    },
    reto: {
      id: 'reto-del-servicio',
      antetitulo: 'SOFTWARE A MEDIDA',
      encabezado: 'Software adaptado a tus procesos.',
      descripcion:
        'Las herramientas desconectadas y los sistemas rígidos limitan la evolución de los equipos. Creamos soluciones ajustadas al contexto de tu empresa, con una experiencia clara y bases técnicas que permitan crecer.',
      puntos: [
        'Interfaces claras y experiencias adaptadas a tus usuarios',
        'Arquitectura modular y código mantenible',
        'Integraciones con APIs y sistemas empresariales',
        'Pruebas, despliegue y mejora continua según el alcance',
      ],
      imagen: fotoPanoramica(
        'software-challenge',
        'Profesional revisando una aplicación web en su portátil',
        '56% center',
      ),
      destacado: {
        etiqueta: 'Diseño centrado en las necesidades del negocio y sus usuarios.',
        valor: 'UX',
      },
    },
    aplicaciones: {
      id: 'capacidades',
      antetitulo: 'APLICACIONES',
      encabezado: 'Soluciones para cada etapa de tu evolución digital.',
      elementos: [
        {
          titulo: 'Aplicaciones y plataformas web',
          descripcion:
            'Portales, aplicaciones empresariales y herramientas de gestión accesibles desde el navegador.',
          imagen: fotoPanoramica(
            'software-products',
            'Aplicación digital en un portátil y una tableta',
            '44% center',
            337,
          ),
        },
        {
          titulo: 'Productos digitales a medida',
          descripcion:
            'Diseño y desarrollo de experiencias digitales alineadas con los objetivos de tu organización.',
          imagen: fotoCuadrada('software', 'Desarrollador trabajando en monitores de código'),
        },
        {
          titulo: 'APIs e integraciones',
          descripcion:
            'Conexión de aplicaciones, datos y procesos para reducir la fragmentación tecnológica.',
          imagen: fotoCuadrada(
            'automation',
            'Profesional gestionando un flujo digital en una pantalla',
          ),
        },
      ],
    },
  },
};
