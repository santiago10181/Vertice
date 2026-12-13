import { SiteLink } from './SiteLink.jsx';

export function Brand({ name, home = '/', dark = false }) {
  const logo = dark ? '/images/vertice-logo-dark.png' : '/images/vertice-intelligence.webp';
  return (
    <SiteLink href={home} aria-label={name + ', volver al inicio'} className="wordmark">
      <img src={logo} width={dark ? 1529 : 1536} height={dark ? 422 : 512} alt={name} />
    </SiteLink>
  );
}
