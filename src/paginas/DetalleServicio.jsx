import { useParams } from 'react-router';
import { buscarServicio } from '../contenido/servicios/catalogo.js';
import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { TextoConImagen } from '../componentes/comunes/TextoConImagen.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';
import { PlantillaEditorial } from '../componentes/servicios/PlantillaEditorial.jsx';
import { PlantillaAplicaciones } from '../componentes/servicios/PlantillaAplicaciones.jsx';
import { PaginaNoEncontrada } from './PaginaNoEncontrada.jsx';

/**
 * La ruta decide qué ficha abrir y sugiere ese mismo servicio al planificador.
 * Una ficha sin página ampliada puede publicarse con sus datos básicos.
 */
export function DetalleServicio() {
  const { idServicio } = useParams();
  const servicio = buscarServicio(idServicio);
  if (!servicio) return <PaginaNoEncontrada />;

  return (
    <>
      <ContenidoServicio servicio={servicio} />
      <PlanificadorProyecto servicioSugerido={servicio.id} />
    </>
  );
}

function ContenidoServicio({ servicio }) {
  const { pagina } = servicio;
  if (pagina?.plantilla === 'aplicaciones') return <PlantillaAplicaciones contenido={pagina} />;
  if (pagina) return <PlantillaEditorial contenido={pagina} />;

  return (
    <>
      <CabeceraPagina
        antetitulo="SERVICIOS"
        titulo={servicio.titulo}
        descripcion={servicio.descripcion}
        accion={{ etiqueta: 'VER TODOS LOS SERVICIOS', href: '/servicios' }}
      />
      <TextoConImagen
        id="capacidades"
        antetitulo="NUESTRAS SOLUCIONES"
        encabezado={servicio.encabezado}
        descripcion={servicio.capacidades.join(' · ')}
        imagen={{ src: servicio.imagen, alt: servicio.textoAlternativo, width: 508, height: 508 }}
        accion={{ etiqueta: 'HABLEMOS DE TU PROYECTO', href: '#contacto', variante: 'oscuro' }}
      />
    </>
  );
}
