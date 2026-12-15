import { FranjaFotografica } from './FranjaFotografica.jsx';
import { RetoServicio } from './RetoServicio.jsx';
import { BeneficiosServicio } from './BeneficiosServicio.jsx';

/** Una única composición para todos los servicios con contenido editorial. */
export function PlantillaEditorial({ contenido }) {
  return (
    <>
      <FranjaFotografica id="servicio-portada" variante="portada" {...contenido.portada} />
      <RetoServicio {...contenido.reto} />
      <BeneficiosServicio {...contenido.beneficios} />
      <FranjaFotografica {...contenido.cierre} />
    </>
  );
}
