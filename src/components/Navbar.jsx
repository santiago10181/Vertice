import { NavLink } from 'react-router';
import { Button } from './Button.jsx';
import { ServicesNavItem } from './ServicesNavItem.jsx';
import { serviceItems } from '../config/services.js';

export function Navbar({ links = [], contact, onNavigate, mobileOpen }) {
  return (
    <nav id="navegacion-principal" aria-label="Navegación principal" className="site-navigation">
      <ul className="site-navigation-links">
        {links.map(({ label, href, submenu }) => submenu === 'services' ? (
          <ServicesNavItem key={href} label={label} href={href} items={serviceItems} mobileOpen={mobileOpen} onNavigate={onNavigate} />
        ) : (
          <li key={href}>
            <NavLink className="menu-link" to={href} end={href === '/'} onClick={onNavigate}>{label}</NavLink>
          </li>
        ))}
      </ul>
      {contact && <Button {...contact} onClick={onNavigate} className="site-navigation-contact" />}
    </nav>
  );
}
