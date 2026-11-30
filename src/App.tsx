import React from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnterpriseShowcase } from './components/EnterpriseShowcase';
import { ProjectPortfolio } from './components/ProjectPortfolio';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CompetencyMatrix } from './components/CompetencyMatrix';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { ScrollToTop } from './components/ScrollToTop';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen w-full overflow-x-hidden bg-[#FFFFFF] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1120] dark:text-[#F1F5F9]">
        <Navbar />
        <main>
          <HeroSection />
          <EnterpriseShowcase />
          <ProjectPortfolio />
          <CompetencyMatrix />
          <CredentialsSection />
          <ContactSection />
        </main>
        <Footer />
        <ProjectDetailModal />
        <ScrollToTop />
        <Toast />
      </div>
    </AppProvider>
  );
};

export default App;
