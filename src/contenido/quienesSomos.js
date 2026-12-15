/** Contenido de /quienes-somos. Cambia aquí textos, fotos y miembros. */
export const quienesSomos = {
  antetitulo: 'QUIÉNES SOMOS',
  titulo: 'Un equipo para conectar tecnología, seguridad y educación.',
  descripcion:
    'En Vértice unimos ciberseguridad, desarrollo tecnológico y educación para diseñar soluciones digitales útiles, seguras y preparadas para evolucionar.',
  idSeccionSiguiente: 'nuestro-enfoque',
  enfoque: {
    id: 'nuestro-enfoque',
    antetitulo: 'LO QUE HACEMOS',
    encabezado: 'Del proceso al producto.',
    descripcion:
      'Desarrollamos agentes de inteligencia artificial, software a medida, tecnología educativa y soluciones de ciberseguridad y ciberdefensa. Integramos la seguridad y la innovación desde el diseño, para que cada proyecto responda a los retos concretos de las personas y las organizaciones.',
    imagenes: [
      {
        src: '/images/services/software.webp',
        alt: 'Imagen conceptual de un profesional desarrollando software frente a dos monitores',
        width: 508,
        height: 508,
        posicion: '50% 48%',
        pie: 'Innovación y desarrollo tecnológico',
      },
      {
        src: '/images/services/cybersecurity.webp',
        alt: 'Imagen conceptual de un especialista revisando infraestructura informática',
        width: 508,
        height: 508,
        posicion: '50% 45%',
        pie: 'Seguridad y protección digital',
      },
    ],
  },
  equipo: {
    id: 'equipo',
    antetitulo: 'NUESTRO EQUIPO',
    encabezado: 'Tres perspectivas. Un mismo propósito.',
    integrantes: [
      {
        id: 'felipe-marino',
        nombre: 'Felipe Mariño',
        especialidad: 'Especialista en ciberseguridad y defensa',
        descripcion:
          'Ciberseguridad y defensa como pilares para proteger la información y fortalecer los entornos digitales.',
        imagen: null,
      },
      {
        id: 'santiago-marino',
        nombre: 'Santiago Mariño',
        especialidad: 'Innovación y desarrollo tecnológico',
        descripcion:
          'Innovación y desarrollo de soluciones tecnológicas orientadas a las necesidades de las empresas.',
        imagen: null,
      },
      {
        id: 'vivian-forero',
        nombre: 'Vivian Forero',
        especialidad: 'Educación e innovación segura',
        descripcion:
          'Educación e innovación con una perspectiva de uso seguro y responsable de la tecnología.',
        imagen: null,
      },
    ],
  },
  vision: {
    id: 'nuestra-vision',
    antetitulo: 'NUESTRA VISIÓN',
    encabezado: 'Personas que impulsan la transformación.',
    descripcion:
      'Creemos en una tecnología que une conocimiento, creatividad y seguridad. Nuestro propósito es acompañar a las organizaciones en su evolución digital, construyendo soluciones que generen valor y promuevan un uso responsable de la innovación.',
    imagen: {
      src: '/images/vertice-team.webp',
      alt: 'Imagen conceptual de profesionales colaborando alrededor de un portátil',
      width: 508,
      height: 508,
      posicion: '50% 50%',
    },
    pieImagen: 'Imagen conceptual de colaboración tecnológica.',
    accion: { etiqueta: 'Explorar servicios', href: '/servicios', variante: 'oscuro' },
  },
};
