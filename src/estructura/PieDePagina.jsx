import { ArrowUp } from 'lucide-react';
import { Marca } from './Marca.jsx';
import { ColumnaPie } from './ColumnaPie.jsx';

/** Presenta las columnas configuradas en el sitio y el acceso al contenido principal. */
export function PieDePagina({ id, inicio = '/', nombreMarca, columnas = [], derechos }) {
  return (
    <footer id={id} className="pie-sitio">
      <div className="contenedor">
        <div className="columnas-pie">
          <div>
            <Marca nombre={nombreMarca} inicio={inicio} />
          </div>
          {columnas.map((columna) => (
            <ColumnaPie key={columna.titulo} {...columna} />
          ))}
        </div>
        <div className="cierre-pie">
          <span>{derechos}</span>
          <a href="#contenido">
            Volver arriba <ArrowUp aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
