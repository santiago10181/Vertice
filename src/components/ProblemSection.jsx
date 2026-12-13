import { useState } from 'react';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import { defaults, estimate, formatNumber } from '../config/project.js';
import { SiteLink } from './SiteLink.jsx';

const fields = [
  { name: 'count', label: 'Tareas al mes', unit: 'tareas', max: 3000, step: 10 },
  { name: 'before', label: 'Tiempo actual por tarea', unit: 'min', max: 60, step: 1 },
  { name: 'after', label: 'Con agente y revisión', unit: 'min', max: 60, step: 1 },
];

export function ProblemSection({ id, eyebrow, heading, description, inputs, onChange }) {
  const [local, setLocal] = useState(defaults);
  const values = inputs ?? local;
  const update = onChange ?? setLocal;
  const hours = estimate(values);
  return (
    <section id={id} aria-labelledby={id + '-title'} className="on-dark calculator">
      <div className="wrap section-pad calculator-layout">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id + '-title'} className="section-title">{heading}</h2>
          <p className="lead">{description}</p>
          <SiteLink href="#contacto" className="text-link">Planear mi proyecto <ArrowDownRight aria-hidden="true" size={19} /></SiteLink>
        </div>
        <div className="calculation">
          <div className="slider-group">
            {fields.map(({ name, label, max, unit, step }) => (
              <div key={name}>
                <label htmlFor={name}>{label}<span aria-hidden="true">{formatNumber(values[name])}{unit === 'min' && ' min'}</span></label>
                <input type="range" id={name} min={step} max={max} step={step} value={values[name]}
                  aria-valuetext={formatNumber(values[name]) + ' ' + unit}
                  style={{ '--level': ((values[name] - step) * 100 / (max - step)) + '%' }}
                  onChange={event => update({ ...values, [name]: event.target.valueAsNumber })} />
              </div>
            ))}
          </div>
          <div className="calculation-bottom">
            <output htmlFor="count before after">
              <b>{formatNumber(Math.abs(hours))} h</b>
              <span>{hours < 0 ? 'adicionales al mes' : 'recuperables al mes'}</span>
            </output>
            <button type="button" onClick={() => update(defaults)}><RotateCcw size={15} aria-hidden="true" /> Restablecer</button>
          </div>
          <p>Estimación según tus valores. Multiplicamos las tareas por la diferencia de minutos y dividimos entre 60.</p>
        </div>
      </div>
    </section>
  );
}
