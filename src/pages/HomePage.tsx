import React, { useEffect, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { TechnologyEcosystemMarquee } from '../components/sections/TechnologyEcosystemMarquee';
import { AgentStorytellingSection } from '../components/sections/AgentStorytellingSection';
import { SolutionsLightSection } from '../components/sections/SolutionsLightSection';
import { WorkBentoSection } from '../components/sections/WorkBentoSection';
import { DifferenceComparisonSection } from '../components/sections/DifferenceComparisonSection';
import { ApproachAndDemoSection } from '../components/sections/ApproachAndDemoSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomePageProps {
  externalSelectedService?: string;
  onSelectServiceChange?: (serviceValue: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  externalSelectedService,
  onSelectServiceChange,
}) => {
  const [localService, setLocalService] = useState<string | undefined>(undefined);
  const selectedService = externalSelectedService ?? localService;

  useEffect(() => {
    document.title = "AI Solutions — Engineering Intelligence. Building What's Next.";
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceValue: string) => {
    setLocalService(serviceValue);
    onSelectServiceChange?.(serviceValue);
    scrollTo('contact');
  };

  return (
    <>
      <HeroSection
        onExplore={() => scrollTo('capabilities')}
        onStartProject={() => scrollTo('contact')}
      />
      <TechnologyEcosystemMarquee />
      <AgentStorytellingSection onStartProject={() => scrollTo('contact')} />
      <SolutionsLightSection onSelectServiceForContact={handleSelectService} />
      <WorkBentoSection onStartProject={() => scrollTo('contact')} />
      <DifferenceComparisonSection />
      <ApproachAndDemoSection
        onStartProject={() => scrollTo('contact')}
        onSelectService={handleSelectService}
      />
      <ContactSection preselectedService={selectedService} />
    </>
  );
};
