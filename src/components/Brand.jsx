import { SiteLink } from './SiteLink.jsx';
import { BrandMarkIcon } from './Icons.jsx';

export function Brand({ name, home = '/' }) {
  return (
    <SiteLink href={home} aria-label={name + ', volver al inicio'} className="wordmark">
      <BrandMarkIcon />
      <span>{name}</span>
    </SiteLink>
  );
}
