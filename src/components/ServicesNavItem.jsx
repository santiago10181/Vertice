import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { ServiceMegaMenu } from './ServiceMegaMenu.jsx';

export function ServicesNavItem({ label, href, items, mobileOpen, onNavigate }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const panelId = useId();
  const location = useLocation();
  const active = location.pathname === href || location.pathname.startsWith(href + '/');
  useEffect(() => setOpen(false), [location.key, mobileOpen]);
  useEffect(() => {
    if (!open) return;
    function outside(event) { if (!root.current?.contains(event.target)) setOpen(false); }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  return (
    <li ref={root} className="relative"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={panelId}
        aria-current={location.pathname === href ? 'page' : active ? 'location' : undefined}
        onClick={() => setOpen(value => !value)}
        className="menu-link">
        {label} <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div id={panelId} hidden={!open}>
        {open && <ServiceMegaMenu items={items} overviewHref={href} onNavigate={() => { setOpen(false); onNavigate?.(); }} />}
      </div>
    </li>
  );
}
