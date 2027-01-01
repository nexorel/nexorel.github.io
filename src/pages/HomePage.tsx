import React, { useEffect, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { TechnologyEcosystem } from '../components/sections/TechnologyEcosystem';
import { CapabilitiesSection } from '../components/sections/CapabilitiesSection';
import { AgentWorkflowSection } from '../components/sections/AgentWorkflowSection';
import { InfrastructureSection } from '../components/sections/InfrastructureSection';
import { SystemIntegrationSection } from '../components/sections/SystemIntegrationSection';
import { WhyAISolutionsSection } from '../components/sections/WhyAISolutionsSection';
import { ApproachSection } from '../components/sections/ApproachSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = "AI Solutions — Engineering Intelligence. Building What's Next.";
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    scrollTo('contact');
  };

  return (
    <>
      <HeroSection
        onExplore={() => scrollTo('capabilities')}
        onStartProject={() => scrollTo('contact')}
      />
      <TechnologyEcosystem />
      <CapabilitiesSection onSelectServiceForContact={handleSelectService} />
      <AgentWorkflowSection />
      <InfrastructureSection />
      <SystemIntegrationSection />
      <WhyAISolutionsSection />
      <ApproachSection />
      <ProjectsSection />
      <ContactSection preselectedService={selectedService} />
    </>
  );
};
