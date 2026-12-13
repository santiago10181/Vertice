import { PageHeading } from '../components/PageHeading.jsx';
import { ContactCtaSection } from '../components/ContactCtaSection.jsx';
import { site } from '../config/site.js';

export function NotFoundPage() {
  return (
    <>
      <PageHeading eyebrow="404" title="Esta página no existe." description="Vuelve al inicio para explorar las soluciones de Vértice." action={{ label: 'Volver al inicio', href: '/' }} />
      <ContactCtaSection {...site.contactCta} />
    </>
  );
}
