import { CabeceraPagina } from '../comunes/CabeceraPagina.jsx';
import { IndicadoresServicio } from './IndicadoresServicio.jsx';
import { RetoServicio } from './RetoServicio.jsx';
import { AplicacionesServicio } from './AplicacionesServicio.jsx';

/** Composición editorial clara para servicios centrados en aplicaciones. */
export function PlantillaAplicaciones({ contenido }) {
  return (
    <>
      <CabeceraPagina {...contenido.portada} idSeccionSiguiente={contenido.indicadores.id} />
      <IndicadoresServicio {...contenido.indicadores} />
      <RetoServicio {...contenido.reto} />
      <AplicacionesServicio {...contenido.aplicaciones} />
    </>
  );
}
