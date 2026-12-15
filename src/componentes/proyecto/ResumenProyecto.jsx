import { useRef, useState } from 'react';
import { ArrowUpRight, Copy, Download, PencilLine } from 'lucide-react';
import { enlaceProyecto } from '../../logica/contacto.js';

/** Copia y descarga en el dispositivo. Un enlace de agenda nunca recibe el texto. */
export function ResumenProyecto({ resumen, canal, etiquetaCanal, alEditar }) {
  const [aviso, mostrarAviso] = useState('');
  const campoResultado = useRef(null);

  async function copiarResumen() {
    try {
      await navigator.clipboard.writeText(resumen);
      mostrarAviso('Resumen copiado.');
    } catch {
      campoResultado.current?.select();
      mostrarAviso('El texto está seleccionado. Usa la opción Copiar de tu dispositivo.');
    }
  }

  return (
    <div className="formulario-proyecto">
      <label htmlFor="project-result">Resumen del proyecto</label>
      <textarea
        autoFocus
        id="project-result"
        ref={campoResultado}
        value={resumen}
        readOnly
        rows={8}
      />
      <div className="acciones-proyecto">
        <button type="button" onClick={copiarResumen}>
          <Copy size={16} aria-hidden="true" />
          Copiar
        </button>
        <a
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(resumen)}
          download="Proyecto-Vertice.txt"
        >
          <Download size={16} aria-hidden="true" />
          Descargar
        </a>
        <button type="button" onClick={alEditar}>
          <PencilLine size={16} aria-hidden="true" />
          Editar
        </button>
      </div>
      <p role="status">{aviso || 'El resumen está en tu dispositivo.'}</p>
      {canal && canal.tipo !== 'enlace' && (
        <a
          href={enlaceProyecto(canal, resumen)}
          target="_blank"
          rel="noopener noreferrer"
          className="enlace-principal"
        >
          {etiquetaCanal} con el resumen <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
