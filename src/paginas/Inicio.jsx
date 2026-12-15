import { useState } from 'react';
import { inicio } from '../contenido/inicio.js';
import { selectorServicios, catalogoServicios } from '../contenido/servicios/catalogo.js';
import { valoresIniciales } from '../logica/calculadora.js';
import { Portada } from '../componentes/inicio/Portada.jsx';
import { SelectorServicios } from '../componentes/servicios/SelectorServicios.jsx';
import { NuestroEnfoque } from '../componentes/inicio/NuestroEnfoque.jsx';
import { CalculadoraTiempo } from '../componentes/inicio/CalculadoraTiempo.jsx';
import { DemostracionWorkspace } from '../componentes/inicio/DemostracionWorkspace.jsx';
import { PlanificadorProyecto } from '../componentes/proyecto/PlanificadorProyecto.jsx';

/**
 * Comparte la selección del catálogo y los tiempos de la calculadora con el planificador.
 * Al salir de Inicio se descartan los valores de esta visita.
 */
export function Inicio() {
  const [valores, cambiarValores] = useState(valoresIniciales);
  const [idServicio, seleccionarServicio] = useState(catalogoServicios[0].id);
  return (
    <>
      <Portada portada={inicio.portada} />
      <SelectorServicios
        {...selectorServicios}
        destacado
        idSeleccionado={idServicio}
        alSeleccionar={seleccionarServicio}
      />
      <DemostracionWorkspace {...inicio.demostracion} />
      <CalculadoraTiempo {...inicio.calculadora} valores={valores} alCambiar={cambiarValores} />
      <NuestroEnfoque {...inicio.enfoque} />
      <PlanificadorProyecto estimacion={valores} servicioSugerido={idServicio} />
    </>
  );
}
