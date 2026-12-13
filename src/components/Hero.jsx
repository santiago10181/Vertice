import { ArrowDownRight } from 'lucide-react';
import { SiteLink } from './SiteLink.jsx';
import { BrandAnimation } from './BrandAnimation.jsx';

export function Hero({ hero }) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero-shell on-dark">
      <BrandAnimation video={hero.video} />
      <div className="hero-copy">
        <p className="eyebrow motion-enter motion-step-1">{hero.eyebrow}</p>
        <h1 id="hero-title" className="motion-enter motion-step-2">
          {hero.headingLines.map((line, i) => (
            <span key={line}>{i > 0 && ' '}{line}</span>
          ))}
        </h1>
        <p className="lead motion-enter motion-step-3">{hero.description}</p>
        <div className="hero-actions motion-enter motion-step-4">
          <SiteLink href={hero.action.href} className="split-link">
            <span>{hero.action.label}</span>
            <ArrowDownRight aria-hidden="true" />
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
