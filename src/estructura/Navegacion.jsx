import { NavLink } from 'react-router';
import { BotonEnlace } from '../componentes/comunes/BotonEnlace.jsx';
import { MenuServicios } from './MenuServicios.jsx';
import { catalogoServicios } from '../contenido/servicios/catalogo.js';

/** Construye los enlaces principales. Solo Servicios despliega el catálogo. */
export function Navegacion({ enlaces = [], contacto, alNavegar, menuMovilAbierto }) {
  return (
    <nav id="navegacion-principal" aria-label="Navegación principal" className="navegacion-sitio">
      <ul className="enlaces-menu">
        {enlaces.map(({ etiqueta, href, submenu }) =>
          submenu === 'servicios' ? (
            <MenuServicios
              key={href}
              etiqueta={etiqueta}
              href={href}
              elementos={catalogoServicios}
              menuMovilAbierto={menuMovilAbierto}
              alNavegar={alNavegar}
            />
          ) : (
            <li key={href}>
              <NavLink className="enlace-menu" to={href} end={href === '/'} onClick={alNavegar}>
                {etiqueta}
              </NavLink>
            </li>
          ),
        )}
      </ul>
      {contacto && <BotonEnlace {...contacto} onClick={alNavegar} className="contacto-menu" />}
    </nav>
  );
}
