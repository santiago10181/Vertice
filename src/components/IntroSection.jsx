import { ArrowUpRight } from 'lucide-react';
import { MediaImage } from './MediaImage.jsx';
import { SiteLink } from './SiteLink.jsx';

export function IntroSection({ id, eyebrow, heading, description, image, steps }) {
  return (
    <section id={id} className="intro-section wrap section-pad" aria-labelledby={id + '-title'}>
      <div className="intro-photo"><MediaImage {...image} /></div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id + '-title'} className="section-title">{heading}</h2>
        <p className="lead">{description}</p>
        <ol>
          {steps.map(([title, text], index) => (
            <li key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <SiteLink className="text-link" href="/quienes-somos#equipo">Conoce al equipo <ArrowUpRight size={18} aria-hidden="true" /></SiteLink>
      </div>
    </section>
  );
}
