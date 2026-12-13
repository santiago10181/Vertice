import { ArrowUpRight } from 'lucide-react';
import { SiteLink } from './SiteLink.jsx';

export function NewsCard({ categoryLabel, title, description, href }) {
  return (
    <article className="story">
      <SiteLink href={href}>
        <p>{categoryLabel}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <span>Leer artículo <ArrowUpRight size={20} aria-hidden="true" /></span>
      </SiteLink>
    </article>
  );
}
