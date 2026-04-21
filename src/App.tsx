import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { HeroSection } from './sections/HeroSection';
import { JourneySection } from './sections/JourneySection';
import { TestimonialSection } from './sections/TestimonialSection';
import { ProcessSection } from './sections/ProcessSection';
import { CTASection } from './sections/CTASection';
import { Loader } from './components/Loader';
import { Cursor } from './components/Cursor';
import { useSmoothScroll } from './animations/useSmoothScroll';
import { useSplitTextReveal } from './animations/useSplitTextReveal';
import { FeatureListSection } from './sections/FeatureListSection';
import { DashboardSection } from './sections/DashboardSection';
import { BenefitsSection } from './sections/BenefitsSection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const [heroSettled, setHeroSettled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroEntryRef = useRef<gsap.core.Timeline | null>(null);

  // Initialize smooth scroll
  useSmoothScroll();
  
  // Custom hook for text reveal if needed globally
  useSplitTextReveal();

  useEffect(() => {
    // Simulate loading or wait for assets
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timeout);
  }, []);

  const handleLoaderComplete = () => {
    setLoading(false);
  };

  return (
    <div className="relative font-inter selection:bg-brand-neon selection:text-brand-black">
      {/* Cinematic Grain Overlay */}
      <div className="grain-overlay" />

      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>

      {!loading && <Cursor />}
      {!loading && <Navbar />}

      <main ref={mainRef} className={`relative ${loading ? 'h-screen overflow-hidden' : ''}`}>
        {/* 1. Hero Section */}
        <HeroSection 
          onEntryComplete={() => setHeroSettled(true)} 
          isLoaded={!loading} 
        />

        {/* 2. Content Sections that reveal after Hero */}
        <div className={`next-section relative z-10 bg-white transition-opacity duration-1000 ${heroSettled ? 'opacity-100' : 'opacity-0'}`}>
          <FeatureListSection />
          <DashboardSection />
          {/* New Benefits Section */}
          <BenefitsSection />
          <JourneySection />
          <TestimonialSection />
          <ProcessSection />
          <CTASection />
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default App;





















