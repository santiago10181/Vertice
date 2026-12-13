import { useSearchParams } from 'react-router';
import { findService } from '../config/services.js';
import { site } from '../config/site.js';
import { PageHeading } from '../components/PageHeading.jsx';
import { ServicesSection } from '../components/ServicesSection.jsx';
import { ContactCtaSection } from '../components/ContactCtaSection.jsx';

export function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const selected = findService(params.get('servicio'))?.id;
  function selectService(id) {
    const next = new URLSearchParams(params);
    next.set('servicio', id);
    setParams(next, { preventScrollReset: true });
  }
  return (
    <>
      <PageHeading {...site.pages.services} />
      <ServicesSection {...site.services} initialServiceId={selected} onSelect={selectService} />
      <ContactCtaSection {...site.contactCta} preferredService={selected ?? site.services.items[0].id} />
    </>
  );
}
