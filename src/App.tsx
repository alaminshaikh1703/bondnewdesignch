import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ApproachSection } from './components/ApproachSection';
import { ServicesSection } from './components/ServicesSection';
import { FleetSection } from './components/FleetSection';
import { DestinationsSection } from './components/DestinationsSection';
import { BondEscapeSection } from './components/BondEscapeSection';
import { ThoughtfulDetailsSection } from './components/ThoughtfulDetailsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FooterSection } from './components/FooterSection';
import { EnquiryModal } from './components/EnquiryModal';
import type { QuickEnquiryPayload } from './components/EnquiryPanel';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<string | undefined>(undefined);
  const [quickPayload, setQuickPayload] = useState<QuickEnquiryPayload | null>(null);

  const openEnquiry = (context?: string) => {
    setQuickPayload(null);
    setEnquiryContext(context);
    setModalOpen(true);
  };

  const handleQuickEnquiry = (payload: QuickEnquiryPayload) => {
    setEnquiryContext(undefined);
    setQuickPayload(payload);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F9F8] text-[#1C2724]">
      <Navbar onOpenEnquiry={openEnquiry} />

      <main>
        <HeroSection
          onOpenEnquiry={openEnquiry}
          onQuickEnquiry={handleQuickEnquiry}
        />
        <ApproachSection />
        <ServicesSection onEnquireService={openEnquiry} />
        <FleetSection onEnquireVehicle={openEnquiry} />
        <DestinationsSection onEnquireDestination={openEnquiry} />
        <BondEscapeSection onOpenEnquiry={openEnquiry} />
        <ThoughtfulDetailsSection />
        <ReviewsSection />
      </main>

      <FooterSection onOpenEnquiry={openEnquiry} />

      <EnquiryModal
        open={modalOpen}
        initialContext={enquiryContext}
        quickPayload={quickPayload}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
