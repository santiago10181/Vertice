import { useState } from 'react';
import { site } from '../config/site.js';
import { defaults } from '../config/project.js';
import { Hero } from '../components/Hero.jsx';
import { ServicesSection } from '../components/ServicesSection.jsx';
import { IntroSection } from '../components/IntroSection.jsx';
import { ProblemSection } from '../components/ProblemSection.jsx';
import { PlatformSection } from '../components/PlatformSection.jsx';
import { ContactCtaSection } from '../components/ContactCtaSection.jsx';

export function HomePage() {
  const [inputs, setInputs] = useState(defaults);
  const [service, setService] = useState(site.services.items[0].id);
  return (
    <>
      <Hero hero={site.hero} />
      <ServicesSection {...site.services} featured initialServiceId={service} onSelect={setService} />
      <PlatformSection {...site.platform} />
      <ProblemSection {...site.problem} inputs={inputs} onChange={setInputs} />
      <IntroSection {...site.intro} />
      <ContactCtaSection {...site.contactCta} calculation={inputs} preferredService={service} />
    </>
  );
}
