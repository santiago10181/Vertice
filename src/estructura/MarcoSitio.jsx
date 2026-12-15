import { useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Cabecera } from './Cabecera.jsx';
import { PieDePagina } from './PieDePagina.jsx';
import { sitio } from '../contenido/sitio.js';
import { useNavegacionPagina } from '../interaccion/useNavegacionPagina.js';
import { useAparicionSecciones } from '../interaccion/useAparicionSecciones.js';

/** La cabecera y el pie permanecen montados mientras Outlet cambia de página. */
export function MarcoSitio() {
  const ubicacion = useLocation();
  const refContenido = useRef(null);
  const ruta = ubicacion.pathname.replace(/\/$/, '') || '/';

  useNavegacionPagina(refContenido, ruta, ubicacion);
  useAparicionSecciones(refContenido, ruta);
  return (
    <>
      <Cabecera marca={sitio.marca} navegacion={sitio.navegacion} contacto={sitio.contacto} />
      <main ref={refContenido} id="contenido" tabIndex={-1}>
        <Outlet key={ruta} />
      </main>
      <PieDePagina
        {...sitio.pieDePagina}
        inicio={sitio.marca.inicio}
        nombreMarca={sitio.marca.nombre}
      />
    </>
  );
}
