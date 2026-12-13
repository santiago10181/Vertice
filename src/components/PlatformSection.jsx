import { useState } from 'react';
import { ArrowRight, Check, ChevronRight, CircleCheck, Database, FileCheck2, Mail, RotateCcw, ScanLine, UserRound } from 'lucide-react';
import { demos } from '../config/demos.js';
import { BrandMarkIcon } from './Icons.jsx';

const icons = { solicitud: FileCheck2, correo: Mail, registro: Database };
const stages = ['Entrada', 'Revisión', 'Resultado'];

function Walkthrough({ example }) {
  const [step, setStep] = useState(0);
  const next = ['Ejecutar agente', example.review, 'Repetir demo'];
  const Icon = [ArrowRight, Check, RotateCcw][step];

  return (
    <div className="workspace-window">
      <div className="workspace-title">
        <span><BrandMarkIcon />Vértice Workspace</span>
        <small>Simulación</small>
      </div>
      <ol className="stage-list" aria-label="Progreso de la simulación">
        {stages.map((label, i) => (
          <li key={label} data-passed={i < step} aria-current={i === step ? 'step' : undefined}>
            <span>{i < step ? <Check aria-hidden="true" size={14} /> : i + 1}</span>{label}
          </li>
        ))}
      </ol>
      <div className="workspace-main" aria-live="polite" aria-atomic="true">
        <h3>{example.source}</h3>
        {step === 0 && (
          <>
            <p className="input-quote">{example.input}</p>
            <div className="agent-line"><ScanLine aria-hidden="true" /><p><b>Tarea del agente</b>{example.task}</p></div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="agent-result">{example.check}</p>
            <div className="agent-line"><UserRound aria-hidden="true" /><p><b>Propuesta para tu aprobación</b>{example.draft}</p></div>
          </>
        )}
        {step === 2 && (
          <div className="demo-completed">
            <CircleCheck aria-hidden="true" />
            <div><b>Simulación completada</b><p>{example.done}</p></div>
          </div>
        )}
      </div>
      <div className="workspace-actions">
        {step === 1 ? (
          <button type="button" className="text-link" onClick={() => setStep(0)}>Volver</button>
        ) : <span>Datos ficticios · Sin envíos</span>}
        <button type="button" onClick={() => setStep((step + 1) % 3)} className="primary-link">
          {next[step]} <Icon size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PlatformSection({ id, eyebrow, heading, description }) {
  const [example, setExample] = useState(demos[0]);
  return (
    <section id={id} aria-labelledby={id + '-title'} className="demo-section">
      <div className="section-pad wrap demo-layout">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id + '-title'} className="section-title">{heading}</h2>
          <p className="lead">{description}</p>
          <div className="case-choices" role="group" aria-label="Elegir tarea de ejemplo">
            {demos.map(item => {
              const Icon = icons[item.id];
              return (
                <button key={item.id} type="button" aria-pressed={example.id === item.id} aria-controls="demo-panel" onClick={() => setExample(item)}>
                  <Icon aria-hidden="true" size={21} />{item.label}<ChevronRight aria-hidden="true" size={18} />
                </button>
              );
            })}
          </div>
        </div>
        <div className="workspace" id="demo-panel">
          <Walkthrough key={example.id} example={example} />
        </div>
      </div>
    </section>
  );
}
