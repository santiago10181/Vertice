import { useState } from 'react';
import { site } from '../config/site.js';
import { defaults } from '../config/project.js';
import { Hero } from '../components/Hero.jsx';
import { ServiceLinks } from '../components/ServiceLinks.jsx';
import { IntroSection } from '../components/IntroSection.jsx';
import { ProblemSection } from '../components/ProblemSection.jsx';
import { PlatformSection } from '../components/PlatformSection.jsx';
import { ContactCtaSection } from '../components/ContactCtaSection.jsx';

export function HomePage() {
  const [inputs, setInputs] = useState(defaults);
  return (
    <>
      <Hero hero={site.hero} />
      <ServiceLinks {...site.services} />
      <PlatformSection {...site.platform} />
      <ProblemSection {...site.problem} inputs={inputs} onChange={setInputs} />
      <IntroSection {...site.intro} />
      <ContactCtaSection {...site.contactCta} calculation={inputs} />
    </>
  );
}
