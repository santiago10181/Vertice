import { enlacesServicios } from './servicios/catalogo.js';
import { validarCanal } from '../logica/contacto.js';

// Vite hace pública esta URL al compilar. Si falta, el resumen sigue disponible.
const canal = validarCanal(import.meta.env.VITE_CONTACT_URL);
const contacto = { etiqueta: canal ? 'Hablemos' : 'Planear mi proyecto', href: '#contacto' };

/** Marca, navegación, contacto y pie compartidos por todas las rutas. */
export const sitio = {
  marca: { nombre: 'VÉRTICE Intelligence S.A.S. BIC', inicio: '/' },
  navegacion: [
    { etiqueta: 'Inicio', href: '/' },
    { etiqueta: 'Quiénes somos', href: '/quienes-somos' },
    { etiqueta: 'Servicios', href: '/servicios', submenu: 'servicios' },
    { etiqueta: 'Noticias', href: '/noticias' },
  ],
  contacto,
  planificador: {
    id: 'contacto',
    canal,
    encabezado: canal ? 'Hablemos de tu proyecto.' : 'Define tu primer proyecto.',
  },
  pieDePagina: {
    id: 'pie-de-pagina',
    columnas: [
      { titulo: 'Servicios', enlaces: enlacesServicios },
      {
        titulo: 'Explora',
        enlaces: [
          { etiqueta: 'Demo de Workspace', href: '/#plataforma' },
          { etiqueta: 'Calculadora de tiempo', href: '/#por-que' },
          { etiqueta: 'Nuestro enfoque', href: '/#nosotros' },
        ],
      },
      {
        titulo: 'Vértice',
        enlaces: [
          { etiqueta: 'Quiénes somos', href: '/quienes-somos' },
          { etiqueta: 'Noticias', href: '/noticias' },
          contacto,
        ],
      },
    ],
    derechos: '© 2026 Vértice Intelligence S.A.S. BIC',
  },
};
