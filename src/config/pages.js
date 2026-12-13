import { site } from './site.js';
import { newsArticles, newsHeading } from './news.js';

const entries = [
  ['/', 'Agentes de IA y software a medida', site.hero.description],
  ['/quienes-somos', 'Quiénes somos', site.pages.about.description],
  ['/servicios', 'Servicios', site.pages.services.description],
  ['/noticias', 'Noticias', newsHeading.description],
  ...site.services.items.map(service => [service.href, service.title, service.summary]),
  ...newsArticles.map(article => [article.href, article.title, article.description]),
];

export const publicPaths = entries.map(([path]) => path);
const pages = new Map(entries.map(([path, title, description]) =>
  [path, { title: 'Vértice Intelligence | ' + title, description }]));
const missing = { title: 'Vértice Intelligence | Página no encontrada', description: 'Vuelve al inicio para explorar las soluciones de Vértice.' };

export function metadata(path) {
  if (path === '/servicios/automatizacion') return pages.get('/servicios/agentes-ia');
  if (path === '/recursos') return pages.get('/noticias');
  return pages.get(path) ?? missing;
}
