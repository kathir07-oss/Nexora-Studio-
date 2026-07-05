import { motion } from 'motion/react';
import { ArrowRight, PhoneCall } from 'lucide-react';

interface FinalCTAProps {
  onOpenContact: (service?: string, budget?: string) => void;
}

export default function FinalCTA({ onOpenContact }: FinalCTAProps) {
  return (
    <section className="py-24 bg-white select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Large Premium Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="relative bg-black text-white rounded-[32px] p-8 sm:p-12 lg:p-16 overflow-hidden border border-gray-900 shadow-2xl flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          {/* Ambient Dark Radial Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 via-transparent to-transparent pointer-events-none opacity-40" />
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

          {/* Icon indicator */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/5 mb-6 relative z-10">
            <span className="text-[9px] font-bold tracking-widest uppercase text-gray-300">
              Get Started Now
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight leading-tight max-w-2xl relative z-10">
            Ready to build your <br className="hidden sm:block" />
            next website?
          </h2>

          {/* Text */}
          <p className="text-xs sm:text-sm text-gray-400 max-w-lg mt-4 leading-relaxed relative z-10 font-sans">
            Let's create a website that makes your business stand out and converts visitors into customers. Fast onboarding. Absolute transparency.
          </p>

          {/* Buttons Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 w-full sm:w-auto relative z-10">
            <button
              id="cta-card-primary"
              onClick={() => onOpenContact('Website Design & Development', '₹5,999 - Business Plan')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-[18px] text-xs font-semibold tracking-wide hover:bg-gray-100 transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
            <button
              id="cta-card-secondary"
              onClick={() => onOpenContact('Request: Discovery briefing call')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-white text-white rounded-[18px] text-xs font-semibold tracking-wide hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Book a Free Call</span>
            </button>
          </div>

          {/* Footnotes */}
          <div className="mt-8 flex items-center gap-6 text-[10px] text-gray-500 relative z-10">
            <span>✓ No hidden costs</span>
            <span>✓ Secure checkout</span>
            <span>✓ Delivery in 1-4 Weeks</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
