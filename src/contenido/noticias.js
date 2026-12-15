/** Catálogo editorial local. No contiene noticias externas ni fechas inventadas. */
export const categoriasNoticias = [
  { id: 'todas', etiqueta: 'Todas' },
  { id: 'empresa', etiqueta: 'Novedades de Vértice' },
  { id: 'analisis', etiqueta: 'Análisis y tendencias' },
];

export const cabeceraNoticias = {
  antetitulo: 'NOTICIAS Y PERSPECTIVAS',
  titulo: 'Noticias',
  descripcion:
    'Conoce nuestras novedades y explora ideas sobre inteligencia artificial, desarrollo tecnológico, educación y seguridad digital.',
};

// Cada id forma parte de una URL pública. La categoría debe existir en categoriasNoticias.
const publicaciones = [
  {
    id: 'cuatro-lineas-de-soluciones',
    categoria: 'empresa',
    titulo: 'Cuatro líneas de soluciones, una visión de futuro.',
    descripcion: 'Conoce las áreas que conforman la propuesta de Vértice.',
    parrafos: [
      'Vértice reúne cuatro áreas complementarias: agentes de inteligencia artificial, desarrollo de software, EdTech y ciberseguridad y ciberdefensa. Nuestra propuesta parte de las necesidades de cada organización.',
      'Unimos desarrollo, innovación educativa y protección digital para plantear soluciones a medida. Cada proyecto comienza por identificar el problema, definir prioridades y acordar el alcance de trabajo.',
      'Las cuatro áreas pueden combinarse según el contexto de la organización. Explora nuestro catálogo para conocer las capacidades de cada servicio.',
    ],
    servicioRelacionado: '/servicios',
  },
  {
    id: 'primeros-agentes-ia',
    categoria: 'analisis',
    titulo: '¿Por dónde empezar con agentes de inteligencia artificial?',
    descripcion: 'Cómo identificar un caso de uso y avanzar con control.',
    parrafos: [
      'Un agente de IA puede combinar un modelo con herramientas y datos para realizar tareas delimitadas. El primer paso no es elegir un modelo, sino identificar un proceso concreto que se pueda mejorar.',
      'Define qué datos necesita, qué acciones puede ejecutar y cuáles requieren autorización humana. Prepara ejemplos normales y excepciones para evaluar su comportamiento antes de ampliar su alcance.',
      'Una implementación responsable debe incluir permisos mínimos, registro de acciones y mecanismos para detener o corregir errores. Comienza con un piloto y mide su utilidad con criterios previamente acordados.',
    ],
    servicioRelacionado: '/servicios/agentes-ia',
  },
  {
    id: 'definir-proyecto-software',
    categoria: 'analisis',
    titulo: 'Cómo definir un proyecto de software antes de escribir código.',
    descripcion: 'Una guía para convertir una necesidad en un producto digital.',
    parrafos: [
      'Antes de seleccionar una tecnología, identifica el problema, los usuarios y los resultados que esperas obtener. Un alcance claro ayuda a priorizar las funcionalidades esenciales.',
      'Construye una primera versión pequeña con criterios de aceptación. Valida sus flujos con usuarios y recoge comentarios para decidir qué mejorar.',
      'Considera desde el inicio la seguridad, la accesibilidad, el mantenimiento y las integraciones. Una arquitectura modular facilita evolucionar sin reescribir todo el producto.',
    ],
    servicioRelacionado: '/servicios/software',
  },
  {
    id: 'innovacion-educativa-segura',
    categoria: 'empresa',
    titulo: 'Educación e innovación segura: nuestra visión EdTech.',
    descripcion: 'La propuesta educativa de Vértice pone a las personas en el centro.',
    parrafos: [
      'Nuestra línea EdTech conecta educación e innovación tecnológica con un enfoque de uso seguro. Buscamos que las herramientas digitales respondan a objetivos de aprendizaje definidos.',
      'La propuesta contempla plataformas, recursos interactivos y asistencia tecnológica, ajustados a las necesidades de instituciones, organizaciones y sus comunidades.',
      'La accesibilidad, la protección de datos y el acompañamiento de las personas son aspectos que deben considerarse al diseñar experiencias educativas digitales.',
    ],
    servicioRelacionado: '/servicios/edtech',
  },
  {
    id: 'primeros-pasos-ciberseguridad',
    categoria: 'analisis',
    titulo: 'Primeros pasos para fortalecer la seguridad de tu empresa.',
    descripcion: 'Medidas básicas que ayudan a reducir riesgos digitales.',
    parrafos: [
      'Empieza con un inventario de sistemas, cuentas y datos relevantes. Identifica qué activos son críticos para el funcionamiento de tu organización.',
      'Activa la autenticación multifactor donde sea posible, limita permisos, actualiza el software y mantén copias de seguridad protegidas. Comprueba periódicamente que puedas restaurarlas.',
      'Establece responsabilidades y un procedimiento para reportar incidentes. Ajusta las medidas a tu contexto, presupuesto y evaluación de riesgos; ninguna medida aislada garantiza protección total.',
    ],
    servicioRelacionado: '/servicios/ciberseguridad',
  },
  {
    id: 'automatizacion-con-supervision',
    categoria: 'analisis',
    titulo: 'Automatización inteligente sin perder la supervisión humana.',
    descripcion: 'Cómo diseñar flujos con límites, permisos y seguimiento.',
    parrafos: [
      'Automatizar no significa eliminar todas las decisiones humanas. Los flujos deben distinguir tareas rutinarias de acciones que pueden producir consecuencias importantes.',
      'Documenta entradas, reglas, permisos y resultados esperados. En tareas sensibles, incluye revisiones humanas y alternativas para recuperar el control.',
      'Evalúa el desempeño con casos de prueba y revisa los errores antes de extender una automatización a otros procesos. La mejora continua forma parte de su operación.',
    ],
    servicioRelacionado: '/servicios/agentes-ia',
  },
];

export const noticias = publicaciones.map((articulo) => ({
  ...articulo,
  href: `/noticias/${articulo.id}`,
}));

/** Un identificador desconocido deja que la página muestre el error 404. */
export function buscarNoticia(id) {
  return noticias.find((articulo) => articulo.id === id);
}

/** Recupera el nombre visible a partir del identificador del filtro. */
export function buscarCategoria(id) {
  return categoriasNoticias.find((categoria) => categoria.id === id);
}

/** Conserva el orden editorial, incluso al filtrar por categoría. */
export function filtrarNoticias(categoria = 'todas') {
  return categoria === 'todas'
    ? noticias
    : noticias.filter((articulo) => articulo.categoria === categoria);
}
