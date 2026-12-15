import { fotoPanoramica } from './imagenes.js';

/** Agentes de IA. El bloque pagina contiene las secciones de la vista de detalle. */
export const agentesIA = {
  id: 'agentes-ia',
  numero: '01',
  titulo: 'Agentes de inteligencia artificial',
  tituloMenu: 'Agentes de IA',
  destacado: true,
  objetivoEjemplo: 'Revisar si cada solicitud viene con los documentos requeridos.',
  ejemplo:
    'Un agente revisa las solicitudes que llegan a tu correo, detecta qué documentos faltan y prepara una respuesta para que tu equipo la apruebe.',
  resumen: 'Inteligencia que trabaja contigo. Automatiza procesos y conecta tus herramientas.',
  descripcion:
    'Diseñamos agentes web y asistentes de IA que pueden atender consultas, conectar herramientas empresariales y apoyar la ejecución de tareas, con controles y supervisión humana según el riesgo.',
  imagen: '/images/services/ai-agents.webp',
  textoAlternativo: 'Imagen conceptual de un asistente de IA en un portátil',
  encabezado: 'Inteligencia artificial al servicio de tu operación.',
  capacidades: [
    'Asistentes y agentes web',
    'Automatización de flujos de trabajo',
    'Integraciones con APIs y sistemas empresariales',
  ],
  pagina: {
    plantilla: 'editorial',
    portada: {
      antetitulo: 'AGENTES DE INTELIGENCIA ARTIFICIAL',
      titulo: 'Inteligencia artificial que trabaja contigo.',
      descripcion:
        'Diseñamos agentes de IA conectados con tus sistemas para transformar consultas, tareas y procesos en flujos de trabajo útiles, con supervisión humana cuando sea necesaria.',
      imagen: fotoPanoramica(
        'ai-hero',
        'Profesional interactuando con un asistente de inteligencia artificial en su pantalla',
        '72% center',
      ),
    },
    reto: {
      id: 'reto-del-servicio',
      antetitulo: 'POR QUÉ UN NUEVO MODELO',
      encabezado: 'De tareas repetitivas a operaciones inteligentes.',
      descripcion:
        'Los equipos dedican tiempo a consultar información dispersa, transferir datos y atender solicitudes repetitivas. Un agente bien diseñado conecta herramientas y ayuda a ejecutar procesos definidos, sin perder el control sobre las decisiones importantes.',
      puntos: [
        'Consultas repetitivas y atención fragmentada',
        'Procesos manuales entre aplicaciones',
        'Información dispersa y difícil de consultar',
        'Necesidad de control, trazabilidad y supervisión',
      ],
      imagen: fotoPanoramica(
        'ai-challenge',
        'Profesional revisando datos en varias aplicaciones de trabajo',
        '68% center',
      ),
    },
    beneficios: {
      id: 'capacidades',
      antetitulo: 'NUESTRAS CAPACIDADES',
      encabezado: 'Agentes diseñados para conectar, actuar y evolucionar.',
      elementos: [
        {
          icono: 'distribucion',
          titulo: 'Agentes web y asistentes',
          descripcion:
            'Atención de consultas y acompañamiento a usuarios con información autorizada de tu empresa.',
        },
        {
          icono: 'capas',
          titulo: 'Integración y automatización',
          descripcion:
            'Conectamos APIs, CRM y sistemas para ejecutar flujos de trabajo delimitados y reducir tareas manuales.',
        },
        {
          icono: 'trazabilidad',
          titulo: 'Control y supervisión',
          descripcion:
            'Definimos permisos, evaluaciones, registros y aprobaciones humanas según el riesgo de cada acción.',
        },
      ],
    },
    cierre: {
      id: 'diferencial',
      encabezado: 'La inteligencia es más útil cuando está conectada.',
      imagen: fotoPanoramica(
        'ai-difference',
        'Infraestructura informática con luces de estado',
        '78% center',
      ),
      accion: { etiqueta: 'Planear un agente', href: '#contacto', variante: 'claro' },
    },
  },
};
