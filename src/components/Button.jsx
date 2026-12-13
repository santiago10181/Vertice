import { ArrowUpRight } from 'lucide-react';
import { SiteLink } from './SiteLink.jsx';

export function Button({ label, href, variant = 'light', className = '', onClick }) {
  return (
    <SiteLink
      href={href}
      onClick={onClick}
      className={['primary-link', variant === 'dark' ? 'primary-link--dark' : 'primary-link--light', className].join(' ')}
    >
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" size={19} />
    </SiteLink>
  );
}
