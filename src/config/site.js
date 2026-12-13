import { about } from './about.js';
import { services, serviceLinks } from './services.js';
import { contactChannel } from './project.js';

const channel = contactChannel(import.meta.env.VITE_CONTACT_URL);
const contact = { label: channel ? 'Hablemos' : 'Planear mi proyecto', href: '#contacto' };

export const site = {
  brand: { name: 'VÉRTICE Intelligence S.A.S. BIC', home: '/' },
  navigation: [
    { label: 'Inicio', href: '/' },
    { label: 'Quiénes somos', href: '/quienes-somos' },
    { label: 'Servicios', href: '/servicios', submenu: 'services' },
    { label: 'Noticias', href: '/noticias' },
  ],
  contact,
  hero: {
    video: {
      mp4: '/videos/hero.mp4',
      poster: '/images/hero-poster.jpg',
      finalPoster: '/images/hero-final.webp',
      replayEveryMs: 10_000,
    },
    eyebrow: 'Tecnología + inteligencia artificial',
    headingLines: ['Inteligencia que', 'transforma', 'negocios.'],
    description: 'Diseñamos agentes de IA y software a medida para conectar tus sistemas y automatizar el trabajo repetitivo.',
    action: { label: 'Explorar soluciones', href: '/#servicios' },
  },
  services,
  intro: {
    id: 'nosotros',
    eyebrow: 'Nuestro enfoque',
    heading: 'Empezamos por una sola tarea.',
    description: 'Tu equipo conoce el proceso. Nosotros lo convertimos en un piloto que se pueda probar, medir y mejorar.',
    steps: [
      ['Elegimos el proceso', 'Identificamos dónde se repite el trabajo y medimos cuánto tarda hoy.'],
      ['Construimos un piloto', 'Conectamos las herramientas necesarias y acordamos qué debe autorizar una persona.'],
      ['Comparamos resultados', 'Revisamos tiempo, errores y calidad con tu equipo antes de ampliar el alcance.'],
    ],
    image: {
      src: '/images/vertice-team.webp',
      alt: 'Tres profesionales revisan una propuesta en un portátil',
      width: 508,
      height: 508,
    },
  },
  problem: {
    id: 'por-que',
    eyebrow: 'Calculadora de tiempo',
    heading: '¿Cuántas horas podrías recuperar?',
    description: 'Elige una tarea de tu empresa. Compara los minutos que toma hoy con los que estimas que tomaría con un agente, incluida la revisión humana.',
  },
  platform: {
    id: 'plataforma',
    eyebrow: 'Vértice Workspace',
    heading: 'Prueba un agente en acción.',
    description: 'Elige una tarea y revisa la propuesta del agente antes de dar el siguiente paso.',
  },
  contactCta: {
    id: 'contacto',
    channel,
    heading: channel ? 'Hablemos de tu proyecto.' : 'Define tu primer proyecto.',
  },
  pages: {
    about,
    services: {
      eyebrow: 'SERVICIOS',
      title: 'Tecnología para tu forma de trabajar.',
      description: 'Conectamos inteligencia artificial, software, educación y seguridad según el proceso que quieras mejorar.',
    },
  },
  footer: {
    id: 'pie-de-pagina',
    columns: [
      { title: 'Servicios', links: serviceLinks },
      { title: 'Explora', links: [
        { label: 'Demo de Workspace', href: '/#plataforma' },
        { label: 'Calculadora de tiempo', href: '/#por-que' },
        { label: 'Nuestro enfoque', href: '/#nosotros' },
      ] },
      { title: 'Vértice', links: [
        { label: 'Quiénes somos', href: '/quienes-somos' },
        { label: 'Noticias', href: '/noticias' },
        contact,
      ] },
    ],
    copyright: '© 2026 Vértice Intelligence S.A.S. BIC',
  },
};
