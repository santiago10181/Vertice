import { quienesSomos } from '../contenido/quienesSomos.js';
import { CabeceraPagina } from '../componentes/comunes/CabeceraPagina.jsx';
import { GaleriaEnfoque } from '../componentes/equipo/GaleriaEnfoque.jsx';
import { Equipo } from '../componentes/equipo/Equipo.jsx';
import { TextoConImagen } from '../componentes/comunes/TextoConImagen.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';

/** Agrupa la presentación, el enfoque, los integrantes y la visión de Vértice. */
export function QuienesSomos() {
  const { enfoque, equipo, vision, ...cabecera } = quienesSomos;
  return (
    <>
      <CabeceraPagina {...cabecera} />
      <GaleriaEnfoque {...enfoque} />
      <Equipo {...equipo} />
      <TextoConImagen {...vision} />
      <PlanificadorProyecto />
    </>
  );
}
