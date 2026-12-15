import { fotoPanoramica } from './imagenes.js';

/** EdTech. El bloque pagina contiene las secciones de la vista de detalle. */
export const edtech = {
  id: 'edtech',
  numero: '03',
  titulo: 'EdTech',
  tituloMenu: 'EdTech',
  objetivoEjemplo: 'Organizar un curso de uso responsable de la IA para estudiantes.',
  ejemplo:
    'Creamos aulas virtuales donde docentes y estudiantes pueden practicar habilidades digitales y aprender a usar la IA de forma responsable.',
  resumen: 'Educación e innovación segura a través de la tecnología.',
  descripcion:
    'Diseñamos soluciones tecnológicas para apoyar experiencias de aprendizaje, procesos formativos e innovación educativa, con atención a la accesibilidad y la protección de datos.',
  imagen: '/images/services/detail/edtech-hero.webp',
  textoAlternativo: 'Docente y estudiante trabajando juntos frente a una pantalla',
  encabezado: 'Tecnología para aprender, innovar y crecer.',
  capacidades: [
    'Plataformas de aprendizaje',
    'Herramientas digitales para formación',
    'Innovación educativa y uso seguro de tecnología',
  ],
  pagina: {
    plantilla: 'editorial',
    portada: {
      antetitulo: 'EDTECH / EDUCACIÓN E INNOVACIÓN',
      titulo: 'Tecnología que transforma la forma de aprender.',
      descripcion:
        'Creamos soluciones digitales para apoyar el aprendizaje, la formación y la innovación educativa, poniendo a las personas, la accesibilidad y la seguridad en el centro.',
      imagen: fotoPanoramica(
        'edtech-hero',
        'Educadora y estudiantes adultos colaborando frente a un portátil',
        '80% center',
      ),
    },
    reto: {
      id: 'reto-del-servicio',
      antetitulo: 'POR QUÉ UNA NUEVA FORMA DE APRENDER',
      encabezado: 'La educación merece tecnología con propósito.',
      descripcion:
        'Las herramientas digitales deben responder a objetivos pedagógicos y necesidades reales. Diseñamos experiencias que ayudan a organizar la formación y acompañar a docentes y participantes, teniendo en cuenta los contextos de uso y la protección de datos.',
      puntos: [
        'Recursos educativos dispersos',
        'Experiencias poco adaptadas a los usuarios',
        'Seguimiento y gestión de formación manuales',
        'Retos de accesibilidad, privacidad y uso seguro',
      ],
      imagen: fotoPanoramica(
        'edtech-challenge',
        'Docente acompañando a una estudiante adulta en un entorno de aprendizaje digital',
        '77% center',
      ),
    },
    beneficios: {
      id: 'capacidades',
      antetitulo: 'NUESTRAS CAPACIDADES',
      encabezado: 'Innovación educativa para aprender, crecer y crear.',
      elementos: [
        {
          icono: 'capas',
          titulo: 'Plataformas de aprendizaje',
          descripcion:
            'Entornos digitales para organizar contenidos, actividades y experiencias de formación a medida.',
        },
        {
          icono: 'distribucion',
          titulo: 'Herramientas de innovación',
          descripcion:
            'Recursos interactivos y asistentes para apoyar a equipos educativos y participantes.',
        },
        {
          icono: 'trazabilidad',
          titulo: 'Educación digital segura',
          descripcion:
            'Consideramos accesibilidad, privacidad y buenas prácticas de uso desde el diseño de la solución.',
        },
      ],
    },
    cierre: {
      id: 'diferencial',
      encabezado: 'El futuro del aprendizaje se construye hoy.',
      imagen: fotoPanoramica(
        'edtech-difference',
        'Portátil y tableta con una interfaz conceptual de aprendizaje digital',
        '79% center',
      ),
      accion: { etiqueta: 'Planear un proyecto educativo', href: '#contacto', variante: 'claro' },
    },
  },
};
