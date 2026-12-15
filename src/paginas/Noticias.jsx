import { useSearchParams } from 'react-router';
import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { FiltroCategorias } from '../componentes/noticias/FiltroCategorias.jsx';
import { ListaNoticias } from '../componentes/noticias/ListaNoticias.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';
import {
  categoriasNoticias,
  cabeceraNoticias,
  filtrarNoticias,
  buscarCategoria,
} from '../contenido/noticias.js';

/**
 * Lee la categoría desde la URL para que el filtro se pueda compartir y usar con Atrás.
 * La opción Todas elimina el parámetro y conserva el resto de la consulta.
 */
export function Noticias() {
  const [parametros, cambiarParametros] = useSearchParams();
  const categoria = buscarCategoria(parametros.get('categoria'))?.id ?? 'todas';
  function seleccionarCategoria(id) {
    cambiarParametros(
      (anterior) => {
        const siguiente = new URLSearchParams(anterior);
        if (id === 'todas') siguiente.delete('categoria');
        else siguiente.set('categoria', id);
        return siguiente;
      },
      { preventScrollReset: true },
    );
  }
  return (
    <>
      <CabeceraPagina {...cabeceraNoticias}>
        <div className="mt-8">
          <FiltroCategorias
            categorias={categoriasNoticias}
            valor={categoria}
            alCambiar={seleccionarCategoria}
            controla="publicaciones"
          />
        </div>
      </CabeceraPagina>
      <ListaNoticias elementos={filtrarNoticias(categoria)} categorias={categoriasNoticias} />
      <PlanificadorProyecto />
    </>
  );
}
