import { ArrowUp } from 'lucide-react';
import { Brand } from './Brand.jsx';
import { FooterColumn } from './FooterColumn.jsx';

export function Footer({ id, home, brandName, tagline, columns = [], copyright }) {
  return (
    <footer id={id} className="site-footer">
      <div className="wrap">
        <div className="footer-columns">
          <div>
            <Brand name={brandName} home={home} />
            <p>{tagline}</p>
          </div>
          {columns.map(column => <FooterColumn key={column.title} {...column} />)}
        </div>
        <div className="footer-edge">
          <span>{copyright}</span>
          <a href="#contenido">Volver arriba <ArrowUp aria-hidden="true" size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
