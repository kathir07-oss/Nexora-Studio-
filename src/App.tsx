import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import About from './components/About';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import LeadsInbox from './components/LeadsInbox';
import BrandKitModal from './components/BrandKitModal';
import { Layers } from 'lucide-react';
import Logo from './components/Logo';
import loadingLogoImg from './assets/images/regenerated_image_1782913389372.jpg';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLeadsOpen, setIsLeadsOpen] = useState(false);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [servicePreset, setServicePreset] = useState('');
  const [budgetPreset, setBudgetPreset] = useState('');
  const [leadsCount, setLeadsCount] = useState(0);

  // Loading timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenContact = (service = '', budget = '') => {
    setServicePreset(service);
    setBudgetPreset(budget);
    setIsContactOpen(true);
  };

  const handleUpdateLeadsCount = (count: number) => {
    setLeadsCount(count);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans relative">
      {/* Premium Loading Screen Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-black z-55 flex flex-col items-center justify-center select-none"
            id="loading-screen"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-white flex flex-col items-center gap-4"
            >
              <Logo size="xl" iconOnly invert src={loadingLogoImg} />
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-[10px] font-mono tracking-[0.3em] text-gray-400 uppercase mt-2"
              >
                Loading Experience
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Top Navigation */}
      <Navbar
        onOpenContact={handleOpenContact}
        onOpenLeads={() => setIsLeadsOpen(true)}
        leadsCount={leadsCount}
      />

      {/* Main Structural Page Flow */}
      <main>
        {/* Hero Banner Section */}
        <Hero onOpenContact={handleOpenContact} />

        {/* Corporate Endorsements */}
        <TrustedBy />

        {/* Core Capabilities */}
        <Services onOpenContact={handleOpenContact} />

        {/* Dynamic Project Portfolio */}
        <Portfolio onOpenContact={handleOpenContact} />

        {/* Product Guarantees & Why Us */}
        <WhyChooseUs />

        {/* Clear Investment Cards */}
        <Pricing onOpenContact={handleOpenContact} />

        {/* Customer Endorsements */}
        <Testimonials />

        {/* Editorial Narrative & Metrics */}
        <About />

        {/* Accordion FAQ Section */}
        <FAQ />

        {/* Immersive Dark Call To Action */}
        <FinalCTA onOpenContact={handleOpenContact} />
      </main>

      {/* Footer Branding Links */}
      <Footer
        onOpenContact={handleOpenContact}
        onOpenLeads={() => setIsLeadsOpen(true)}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        hasLeads={leadsCount > 0}
      />

      {/* Slide-over Contact Modal Form */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialService={servicePreset}
        initialBudget={budgetPreset}
      />

      {/* Brand Kit Exporter Modal */}
      <BrandKitModal
        isOpen={isBrandKitOpen}
        onClose={() => setIsBrandKitOpen(false)}
      />

      {/* CRM Leads Inbox Drawer */}
      <LeadsInbox
        isOpen={isLeadsOpen}
        onClose={() => setIsLeadsOpen(false)}
        onUpdateLeadsCount={handleUpdateLeadsCount}
      />

      {/* Subtle Floating Admin Portal Quick Toggle Button (Bottom-Right, positioned neatly) */}
      <div className="fixed bottom-6 left-6 z-35 select-none">
        <button
          onClick={() => setIsLeadsOpen(true)}
          className="group flex items-center gap-2 px-3.5 py-2.5 bg-white border border-gray-200/80 hover:border-black rounded-full shadow-lg transition-all text-xs font-semibold text-gray-600 hover:text-black hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          title="Open local leads workspace"
        >
          <Layers className="w-3.5 h-3.5 text-black animate-pulse" />
          <span>CRM Inbox</span>
          {leadsCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-black text-white text-[8px] font-bold flex items-center justify-center">
              {leadsCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
