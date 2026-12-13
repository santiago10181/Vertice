import { useLocation } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from './Brand.jsx';
import { Navbar } from './Navbar.jsx';

export function Header({ brand, navigation, contact }) {
  const [open, setOpen] = useState(false);
  const { key, pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 50);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);
  const headerRef = useRef(null);
  const toggle = useRef(null);
  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia('(min-width: 1101px)');
    const reset = () => setOpen(false);
    function outside(event) {
      if (!headerRef.current?.contains(event.target)) reset();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    media.addEventListener('change', reset);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      media.removeEventListener('change', reset);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-home={pathname === '/'}
      data-scrolled={scrolled}
      data-open={open}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap navigation-shell">
        <Brand {...brand} dark />
        <button
          ref={toggle}
          type="button"
          className="menu-button"
          aria-controls="navegacion-principal"
          aria-expanded={open}
          aria-label={open ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Navbar links={navigation} contact={contact} mobileOpen={open} onNavigate={() => setOpen(false)} />
      </div>
    </header>
  );
}
