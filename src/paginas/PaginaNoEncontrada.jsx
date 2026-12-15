import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';

/** Muestra la misma salida para una ruta, un artículo o un servicio desconocido. */
export function PaginaNoEncontrada() {
  return (
    <>
      <CabeceraPagina
        antetitulo="404"
        titulo="Esta página no existe."
        descripcion="Vuelve al inicio para explorar las soluciones de Vértice."
        accion={{ etiqueta: 'Volver al inicio', href: '/' }}
      />
      <PlanificadorProyecto />
    </>
  );
}
