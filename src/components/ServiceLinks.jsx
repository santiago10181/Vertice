import { ArrowUpRight, Boxes, CodeXml, GraduationCap, ShieldCheck } from 'lucide-react';
import { SiteLink } from './SiteLink.jsx';

const icons = { 'agentes-ia': Boxes, software: CodeXml, edtech: GraduationCap, ciberseguridad: ShieldCheck };

export function ServiceLinks({ id, items }) {
  return (
    <nav id={id} className="service-links" aria-label="Soluciones de Vértice">
      <div className="wrap">
        {items.map(service => {
          const Icon = icons[service.id] ?? Boxes;
          return (
            <SiteLink key={service.id} href={service.href}>
              <Icon aria-hidden="true" strokeWidth={1.65} />
              {service.shortTitle ?? service.menuTitle}
              <ArrowUpRight size={18} aria-hidden="true" />
            </SiteLink>
          );
        })}
      </div>
    </nav>
  );
}
