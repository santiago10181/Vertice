import { Link, useLocation } from 'react-router';

export function SiteLink({ href = '', children, ...props }) {
  const { pathname, search } = useLocation();
  if (href.startsWith('#')) return <Link to={{ pathname, search, hash: href }} {...props}>{children}</Link>;
  if (href.startsWith('/') && !href.startsWith('//')) return <Link to={href} {...props}>{children}</Link>;
  return <a href={href} {...props}>{children}</a>;
}
