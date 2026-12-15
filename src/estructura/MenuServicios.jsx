import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { PanelServicios } from './PanelServicios.jsx';

/** Controla la apertura del submenú. Escape cierra este nivel antes que el menú móvil. */
export function MenuServicios({ etiqueta, href, elementos, menuMovilAbierto, alNavegar }) {
  const [abierto, cambiarApertura] = useState(false);
  const refMenu = useRef(null);
  const botonApertura = useRef(null);
  const idPanel = useId();
  const ubicacion = useLocation();
  const activo = ubicacion.pathname === href || ubicacion.pathname.startsWith(href + '/');
  useEffect(() => cambiarApertura(false), [ubicacion.key, menuMovilAbierto]);
  useEffect(() => {
    if (!abierto) return;
    function cerrarSiEstaFuera(evento) {
      if (!refMenu.current?.contains(evento.target)) cambiarApertura(false);
    }
    document.addEventListener('pointerdown', cerrarSiEstaFuera);
    return () => document.removeEventListener('pointerdown', cerrarSiEstaFuera);
  }, [abierto]);

  return (
    <li
      ref={refMenu}
      className="relative"
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) cambiarApertura(false);
      }}
      onKeyDown={(evento) => {
        if (evento.key === 'Escape' && abierto) {
          evento.preventDefault();
          evento.stopPropagation();
          cambiarApertura(false);
          botonApertura.current?.focus();
        }
      }}
    >
      <button
        ref={botonApertura}
        type="button"
        aria-expanded={abierto}
        aria-controls={idPanel}
        aria-current={ubicacion.pathname === href ? 'page' : activo ? 'location' : undefined}
        onClick={() => cambiarApertura((valor) => !valor)}
        className="enlace-menu"
      >
        {etiqueta} <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div id={idPanel} hidden={!abierto}>
        {abierto && (
          <PanelServicios
            elementos={elementos}
            rutaCatalogo={href}
            alNavegar={() => {
              cambiarApertura(false);
              alNavegar?.();
            }}
          />
        )}
      </div>
    </li>
  );
}
