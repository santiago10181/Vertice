import { ArrowDown } from 'lucide-react';
import { Button } from './Button.jsx';
import { SiteLink } from './SiteLink.jsx';
import { MediaImage } from './MediaImage.jsx';

export function PageHeading({ eyebrow, title, description, action, nextSectionId, image, children }) {
  return (
    <section className="page-cover" aria-labelledby="page-title">
      <div className="wrap page-cover-inner" data-photo={Boolean(image)}>
        <div>
          {eyebrow && <p className="eyebrow motion-enter motion-step-1">{eyebrow}</p>}
          <h1 id="page-title" className="motion-enter motion-step-2">{title}</h1>
          {description && <p className="lead motion-enter motion-step-3">{description}</p>}
          {nextSectionId && <SiteLink href={'#' + nextSectionId} className="text-link">
            Conocer el enfoque <ArrowDown size={17} aria-hidden="true" />
          </SiteLink>}
          {action && <div className="mt-8"><Button {...action} /></div>}
          {children}
        </div>
        {image && <div className="cover-photo"><MediaImage {...image} loading="eager" /></div>}
      </div>
    </section>
  );
}
