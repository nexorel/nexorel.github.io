import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingContactPill } from './components/layout/FloatingContactPill';
import { SolutionSelectorModal } from './components/modals/SolutionSelectorModal';
import { HomePage } from './pages/HomePage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleSelectFromModal = (serviceValue: string) => {
    setSelectedService(serviceValue);
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#070C1D] text-white">
        <ScrollManager />
        <Navbar onOpenSelector={() => setSelectorOpen(true)} />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  externalSelectedService={selectedService}
                  onSelectServiceChange={setSelectedService}
                />
              }
            />
            <Route path="/work/:slug" element={<WorkDetailPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContactPill />
        <SolutionSelectorModal
          open={selectorOpen}
          onClose={() => setSelectorOpen(false)}
          onSelect={handleSelectFromModal}
        />
      </div>
    </MotionConfig>
  );
};
