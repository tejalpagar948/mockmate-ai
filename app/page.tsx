import Navbar from '@/components/homepage/sections/navbar';
import HeroSection from '@/components/homepage/sections/hero-section';
import BentoFeatures from '@/components/homepage/sections/bento-features';
import ProcessStrip from '@/components/homepage/sections/process-strip';
import FaqSection from '@/components/homepage/sections/faq-section';
import CtaSection from '@/components/homepage/sections/cta-section';
import Footer from '@/components/homepage/sections/footer';
import InterviewModalClient from '@/components/homepage/modal/interview-modal-client';
import { InterviewModalProvider } from './context/interview-modal-context';

export default function Homepage() {
  return (
    <InterviewModalProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar variant='landing' />
        <main className="flex-1">
          <HeroSection />
          <BentoFeatures />
          <ProcessStrip />
          <FaqSection />
          <CtaSection />
        </main>
        <Footer variant='landing' />
        <InterviewModalClient />
      </div>
    </InterviewModalProvider>
  );
}

