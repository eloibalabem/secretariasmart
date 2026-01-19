import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedCompanies from './components/TrustedCompanies';
import IntegrationsSection from './components/IntegrationsSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import StatsSection from './components/StatsSection';
import TransformationSection from './components/TransformationSection';
import CasesSection from './components/CasesSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-crealix-purple selection:text-white">
      <Header />
      <main>
        <Hero />
        <TrustedCompanies />
        <IntegrationsSection />
        <TargetAudienceSection />
        <StatsSection />
        <TransformationSection />
        <CasesSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;