import { motion } from 'motion/react';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import Logo from './Logo';
import heroLogoImg from '../assets/images/regenerated_image_1782920866418.jpg';

interface HeroProps {
  onOpenContact: (service?: string, budget?: string) => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-white grid-pattern"
    >
      {/* Background Radial Overlays */}
      <div className="absolute inset-0 radial-glow-hero pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] radial-glow pointer-events-none" />

      {/* Floating Abstract Blur Elements */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-40 right-10 md:right-1/4 w-72 h-72 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 40, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-20 left-10 md:left-1/4 w-96 h-96 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Copy (Left 7 Columns on Large, 12 on mobile) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline / Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-100 rounded-full"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
              <span className="text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                Premium Design & Development Studio
              </span>
            </motion.div>

            {/* Main Premium Typography Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-gray-900 leading-[1.1]">
              We create premium websites <br className="hidden sm:block" />
              <motion.span
                initial={{ backgroundPosition: '200% 0' }}
                animate={{ backgroundPosition: '0% 0' }}
                className="text-black bg-clip-text"
              >
                that elevate your Business.
              </motion.span>
            </h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm sm:text-base text-gray-500 max-w-xl leading-relaxed font-sans"
            >
              We design and develop premium websites that help businesses build trust, attract premium customers, and increase sales conversions.
            </motion.p>

            {/* Conversion Focus Call-to-Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="hero-cta-primary"
                onClick={() => onOpenContact()}
                className="px-8 py-4 bg-black text-white rounded-[18px] text-xs font-semibold tracking-wide hover:bg-gray-800 transition-all duration-200 shadow-xl shadow-black/5 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                id="hero-cta-secondary"
                href="#portfolio"
                className="px-8 py-4 bg-white text-black border border-gray-200 rounded-[18px] text-xs font-semibold tracking-wide hover:bg-gray-50 transition-all duration-200 text-center hover:-translate-y-0.5 active:translate-y-0"
              >
                View Portfolio
              </a>
            </motion.div>

            {/* Subtle trust micro-copy */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-6 pt-4 text-xs text-gray-400"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-black" />
                <span>Fixed Pricing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-black" />
                <span>1–4 Weeks Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-black" />
                <span>100% Custom Code</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive CSS Browser Mockup (Right 5 Columns on Large) */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[440px] bg-white rounded-2xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden"
            >
              {/* Browser Chrome Header */}
              <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
                {/* Dots */}
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                </div>
                {/* Address bar */}
                <div className="bg-white px-6 py-0.5 rounded-md border border-gray-100 text-[9px] text-gray-400 font-mono tracking-tight select-none">
                  nexora.studio
                </div>
                {/* Spacer */}
                <div className="w-10" />
              </div>

              {/* Inside Browser Mockup */}
              <div className="p-6 space-y-6 bg-white select-none">
                {/* Nav Bar in Mockup */}
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <div className="flex items-center gap-1">
                    <Logo size="xs" src={heroLogoImg} />
                  </div>
                  <div className="flex gap-3 text-[9px] text-gray-400">
                    <span>Home</span>
                    <span>About</span>
                    <span>Work</span>
                  </div>
                </div>

                {/* Main Hero in Mockup */}
                <div className="space-y-3 py-4 text-center">
                  <h3 className="text-xl font-display font-semibold tracking-tight text-gray-900 leading-snug">
                    Building digital <br /> experiences that <br />
                    <span className="underline decoration-black underline-offset-4">drive results.</span>
                  </h3>
                  <p className="text-[9px] text-gray-400 max-w-xs mx-auto">
                    We design and develop premium modern websites that represent your business professionally.
                  </p>
                  <div className="pt-2 flex justify-center gap-2">
                    <div className="px-3 py-1.5 bg-black text-white text-[8px] font-medium rounded-md">
                      Get Started
                    </div>
                    <div className="px-3 py-1.5 bg-white border border-gray-200 text-gray-900 text-[8px] font-medium rounded-md flex items-center gap-1">
                      <Play className="w-1.5 h-1.5 fill-black" /> Watch Demo
                    </div>
                  </div>
                </div>

                {/* Sub features mockup */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                    <div className="w-4 h-4 rounded-full bg-gray-200" />
                    <div className="h-2 w-12 bg-gray-300 rounded" />
                    <div className="h-1.5 w-16 bg-gray-200 rounded" />
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                    <div className="w-4 h-4 rounded-full bg-gray-200" />
                    <div className="h-2 w-16 bg-gray-300 rounded" />
                    <div className="h-1.5 w-10 bg-gray-200 rounded" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* floating visual accent - minimal dot */}
            <div className="absolute top-1/2 -right-4 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 shadow-md pointer-events-none hidden sm:flex">
              <span className="text-[10px] font-mono text-gray-400">95+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
