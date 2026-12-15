import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sitio } from '../../contenido/sitio.js';
import { redactarResumen } from '../../logica/resumen.js';
import { FormularioProyecto } from './FormularioProyecto.jsx';
import { ResumenProyecto } from './ResumenProyecto.jsx';

const etiquetasCanal = {
  correo: 'Abrir correo',
  whatsapp: 'Abrir WhatsApp',
  enlace: 'Contactar a Vértice',
};

/**
 * Alterna entre edición y lectura. Guarda el borrador en memoria para que
 * «Editar» recupere la selección y el objetivo que produjeron el resumen.
 */
export function PlanificadorProyecto({
  servicioSugerido = null,
  estimacion = null,
  configuracion = sitio.planificador,
}) {
  const { id = 'contacto', encabezado, canal } = configuracion;
  const [borrador, guardarBorrador] = useState(null);
  const [resumen, cambiarResumen] = useState('');
  const etiquetaCanal = canal && etiquetasCanal[canal.tipo];

  function crearResumen(datos) {
    guardarBorrador(datos);
    const escenario = datos.incluirEstimacion ? estimacion : null;
    cambiarResumen(redactarResumen(datos.servicio.tituloMenu, datos.objetivo, escenario));
  }

  return (
    <section id={id} aria-labelledby={id + '-title'} className="seccion-proyecto">
      <div className="contenedor espacio-seccion columnas-proyecto">
        <div>
          <p className="antetitulo">Tu proyecto</p>
          <h2 id={id + '-title'} className="titulo-seccion">
            {encabezado}
          </h2>
          <p className="introduccion">
            {canal
              ? 'Escríbenos directamente o prepara primero un resumen para conversar con el equipo.'
              : 'Elige un servicio y describe la tarea que quieres mejorar. Obtendrás un resumen para compartir con tu equipo.'}
          </p>
          {canal && (
            <a
              className="enlace-principal"
              href={canal.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {etiquetaCanal} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          )}
        </div>
        {resumen ? (
          <ResumenProyecto
            resumen={resumen}
            canal={canal}
            etiquetaCanal={etiquetaCanal}
            alEditar={() => cambiarResumen('')}
          />
        ) : (
          <FormularioProyecto
            borrador={borrador}
            servicioSugerido={servicioSugerido}
            estimacion={estimacion}
            alCrear={crearResumen}
          />
        )}
      </div>
    </section>
  );
}
