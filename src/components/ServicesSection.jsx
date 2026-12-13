import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Button } from './Button.jsx';
import { SiteLink } from './SiteLink.jsx';
import { MediaImage } from './MediaImage.jsx';

export function ServicesSection({ id = 'servicios', heading, items = [], action, initialServiceId, onSelect }) {
  const [local, setLocal] = useState(initialServiceId);
  const activeId = onSelect ? initialServiceId : local;
  const active = items.find(item => item.id === activeId) ?? items[0];

  function choose(item) {
    if (onSelect) onSelect(item.id);
    else setLocal(item.id);
  }

  function handleKeyDown(event, index) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
      : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    choose(items[next]);
    event.currentTarget.closest('ol')?.querySelectorAll('[data-service-select]')[next]?.focus();
  }

  return (
    <section id={id} aria-labelledby={id + '-title'} className="catalog wrap">
      <h2 id={id + '-title'} className="sr-only">{heading}</h2>
      {active && (
        <>
          <figure>
            <MediaImage key={active.id} src={active.image} alt={active.imageAlt} width={508} height={508}
              loading="eager" position={active.imagePosition ?? 'center'} className="animate-service-reveal" />
          </figure>
          <div>
            <ol>
              {items.map((service, index) => {
                const selected = active.id === service.id;
                return (
                  <li key={service.id}>
                    <button
                      data-service-select
                      type="button"
                      aria-pressed={selected}
                      aria-expanded={selected}
                      aria-controls={'info-' + service.id}
                      onClick={() => choose(service)}
                      onKeyDown={event => handleKeyDown(event, index)}
                    >
                      <small>{service.number}</small><span>{service.title}</span><ChevronDown aria-hidden="true" />
                    </button>
                    <div id={'info-' + service.id} hidden={!selected}>
                      <p>{service.description}</p>
                      <SiteLink href={service.href} className="text-link">Explorar {service.menuTitle}<ArrowUpRight size={17} aria-hidden="true" /></SiteLink>
                    </div>
                  </li>
                );
              })}
            </ol>
            {action && <Button {...action} className="mt-7" />}
          </div>
        </>
      )}
    </section>
  );
}
