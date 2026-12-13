import { Button } from './Button.jsx';
import { MediaImage } from './MediaImage.jsx';

export function PhotoBanner({ id, eyebrow, title, heading, description, image, action, variant = 'spotlight' }) {
  const isHero = variant === 'hero';
  const Heading = isHero ? 'h1' : 'h2';
  return (
    <section id={id} aria-labelledby={id + '-title'} className="photo-banner on-dark">
      <MediaImage {...image} loading={isHero ? 'eager' : 'lazy'} className={isHero ? 'motion-hero-media' : ''} />
      <div className="wrap">
        {eyebrow && <p className="eyebrow motion-enter motion-step-1">{eyebrow}</p>}
        <Heading id={id + '-title'} className={isHero ? 'motion-enter motion-step-2' : 'section-title'}>
          {title ?? heading}
        </Heading>
        {description && <p className="lead motion-enter motion-step-3">{description}</p>}
        {action && <Button {...action} />}
      </div>
    </section>
  );
}
