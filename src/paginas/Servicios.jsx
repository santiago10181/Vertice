import { useSearchParams } from 'react-router';
import {
  buscarServicio,
  selectorServicios,
  cabeceraServicios,
  catalogoServicios,
} from '../contenido/servicios/catalogo.js';
import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { SelectorServicios } from '../componentes/servicios/SelectorServicios.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';

/** Mantiene el catálogo y el formulario sincronizados con el parámetro servicio de la URL. */
export function Servicios() {
  const [parametros, cambiarParametros] = useSearchParams();
  const seleccionado = buscarServicio(parametros.get('servicio'))?.id;
  function seleccionarServicio(id) {
    const siguiente = new URLSearchParams(parametros);
    siguiente.set('servicio', id);
    cambiarParametros(siguiente, { preventScrollReset: true });
  }
  return (
    <>
      <CabeceraPagina {...cabeceraServicios} />
      <SelectorServicios
        {...selectorServicios}
        idSeleccionado={seleccionado}
        alSeleccionar={seleccionarServicio}
      />
      <PlanificadorProyecto servicioSugerido={seleccionado ?? catalogoServicios[0].id} />
    </>
  );
}
