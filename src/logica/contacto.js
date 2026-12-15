/**
 * Clasifica el destino público configurado en VITE_CONTACT_URL.
 * Devuelve null si está vacío o si no se reconoce un destino válido.
 * @param {string | undefined} valor
 * @returns {{tipo: 'correo' | 'whatsapp' | 'enlace', href: string} | null}
 */
export function validarCanal(valor) {
  const href = valor?.trim();
  if (!href) return null;
  if (/^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/i.test(href)) return { tipo: 'correo', href };
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (url.hostname === 'wa.me') {
      return /^\/\d{7,15}\/?$/.test(url.pathname) ? { tipo: 'whatsapp', href: url.href } : null;
    }
    return { tipo: 'enlace', href: url.href };
  } catch {
    return null;
  }
}

/** Prepara un borrador para correo o WhatsApp. La agenda conserva su URL original. */
export function enlaceProyecto(canal, texto) {
  if (!canal) return null;
  if (canal.tipo === 'correo') {
    return (
      canal.href +
      '?subject=' +
      encodeURIComponent('Proyecto con Vértice') +
      '&body=' +
      encodeURIComponent(texto)
    );
  }
  if (canal.tipo === 'whatsapp') {
    const url = new URL(canal.href);
    url.searchParams.set('text', texto);
    return url.href;
  }
  return canal.href;
}
