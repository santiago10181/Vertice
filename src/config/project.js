// Public configuration only. Never include tokens or private addresses here.
export function contactChannel(value) {
  const href = value?.trim();
  if (!href) return null;
  if (/^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/i.test(href)) return { type: 'email', href };
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (url.hostname === 'wa.me') {
      return /^\/\d{7,15}\/?$/.test(url.pathname) ? { type: 'whatsapp', href: url.href } : null;
    }
    return { type: 'link', href: url.href };
  } catch {
    return null;
  }
}

export function projectLink(channel, text) {
  if (!channel) return null;
  if (channel.type === 'email') {
    return channel.href + '?subject=' + encodeURIComponent('Proyecto con Vértice') + '&body=' + encodeURIComponent(text);
  }
  if (channel.type === 'whatsapp') {
    const url = new URL(channel.href);
    url.searchParams.set('text', text);
    return url.href;
  }
  return channel.href;
}

export const defaults = { count: 480, before: 8, after: 3 };
export const formatNumber = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format;

export function estimate({ count, before, after }) {
  return (count * (before - after)) / 60;
}

export function writeBrief(service, objective, calculation) {
  const lines = [
    'Proyecto de ' + service + ' con Vértice',
    'Objetivo del equipo',
    objective.trim(),
  ];
  if (calculation) {
    const { count, before, after } = calculation;
    lines.push('', 'Escenario estimado', formatNumber(count) + ' tareas al mes.',
      formatNumber(before) + ' min por tarea hoy y ' + formatNumber(after) + ' min con asistencia y revisión.',
      formatNumber(Math.abs(estimate(calculation))) + (estimate(calculation) < 0 ? ' horas adicionales al mes.' : ' horas al mes que podríamos recuperar.'));
  }
  lines.push('', 'Para el piloto queremos definir las herramientas que se conectarán, los permisos y cómo mediremos el resultado.');
  return lines.join('\n');
}
