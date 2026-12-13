import { useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { ArrowRight, ArrowUpRight, Copy, Download, PencilLine } from 'lucide-react';
import { serviceItems, findService } from '../config/services.js';
import { estimate, formatNumber, projectLink, writeBrief } from '../config/project.js';

const examples = {
  'agentes-ia': 'Revisar si cada solicitud viene con los documentos requeridos.',
  software: 'Reunir las solicitudes de varias oficinas en un solo portal.',
  edtech: 'Organizar un curso de uso responsable de la IA para estudiantes.',
  ciberseguridad: 'Revisar los permisos de acceso a las aplicaciones de mi empresa.',
};
const channelLabels = { email: 'Abrir correo', whatsapp: 'Abrir WhatsApp', link: 'Contactar a Vértice' };

export function ContactCtaSection({ id = 'contacto', heading, channel, calculation, preferredService }) {
  const { pathname } = useLocation();
  const initial = pathname.startsWith('/servicios/') ? findService(pathname.split('/')[2]) : undefined;
  const [manual, setChoice] = useState(null);
  const choice = manual ?? preferredService ?? initial?.id ?? serviceItems[0].id;
  const [goal, setGoal] = useState('');
  const [include, setInclude] = useState(false);
  const [summary, setSummary] = useState('');
  const [notice, setNotice] = useState('');
  const firstField = useRef(null);
  const result = useRef(null);
  const hours = calculation ? estimate(calculation) : 0;

  function createPlan(event) {
    event.preventDefault();
    const service = findService(choice);
    setChoice(choice);
    setSummary(writeBrief(service.menuTitle, goal, include && calculation));
    setNotice('');
    requestAnimationFrame(() => result.current?.focus());
  }

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(summary);
      setNotice('Resumen copiado.');
    } catch {
      result.current?.select();
      setNotice('El texto está seleccionado. Usa la opción Copiar de tu dispositivo.');
    }
  }

  return (
    <section id={id} aria-labelledby={id + '-title'} className="project-section">
      <div className="wrap section-pad project-layout">
        <div>
          <p className="eyebrow">Tu proyecto</p>
          <h2 id={id + '-title'} className="section-title">{heading}</h2>
          <p className="lead">
            {channel ? 'Escríbenos directamente o prepara primero un resumen para conversar con el equipo.'
              : 'Elige un servicio y describe la tarea que quieres mejorar. Obtendrás un resumen para compartir con tu equipo.'}
          </p>
          {channel && <a className="primary-link" href={channel.href} target="_blank" rel="noopener noreferrer">
            {channelLabels[channel.type]} <ArrowUpRight aria-hidden="true" size={18} />
          </a>}
        </div>
        {summary ? (
          <div className="project-form">
            <label htmlFor="project-result">Resumen del proyecto</label>
            <textarea id="project-result" ref={result} value={summary} readOnly rows={8} />
            <div className="project-actions">
              <button type="button" onClick={copyPlan}><Copy size={16} aria-hidden="true" />Copiar</button>
              <a href={'data:text/plain;charset=utf-8,' + encodeURIComponent(summary)} download="Proyecto-Vertice.txt">
                <Download size={16} aria-hidden="true" />Descargar
              </a>
              <button type="button" onClick={() => {
                setSummary('');
                requestAnimationFrame(() => firstField.current?.focus());
              }}><PencilLine size={16} aria-hidden="true" />Editar</button>
            </div>
            <p role="status">{notice || 'El resumen está en tu dispositivo.'}</p>
            {channel && channel.type !== 'link' && (
              <a href={projectLink(channel, summary)} target="_blank" rel="noopener noreferrer" className="primary-link">
                {channelLabels[channel.type]} con el resumen <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        ) : (
          <form className="project-form" onSubmit={createPlan}>
            <label htmlFor="project-service">¿Qué necesitas?</label>
            <select ref={firstField} id="project-service" value={choice} onChange={e => setChoice(e.target.value)}>
              {serviceItems.map(item => <option key={item.id} value={item.id}>{item.menuTitle}</option>)}
            </select>
            <label htmlFor="project-goal">¿Qué tarea te gustaría mejorar?</label>
            <textarea required id="project-goal" rows={3} maxLength={550} value={goal}
              onChange={e => {
                e.target.setCustomValidity(e.target.value && !e.target.value.trim() ? 'Escribe una tarea para continuar.' : '');
                setGoal(e.target.value);
              }}
              placeholder={examples[choice]} />
            {calculation && (
              <label className="project-check">
                <input type="checkbox" checked={include} onChange={e => setInclude(e.target.checked)} />
                Incluir estimación de la calculadora ({formatNumber(Math.abs(hours))} h {hours < 0 ? 'adicionales' : 'recuperables'} al mes)
              </label>
            )}
            <button type="submit" className="primary-link">Crear resumen <ArrowRight size={18} aria-hidden="true" /></button>
            <p>Se genera en este navegador. Evita incluir datos confidenciales.</p>
          </form>
        )}
      </div>
    </section>
  );
}
