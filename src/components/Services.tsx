import { motion } from 'motion/react';
import { ArrowRight, Check, Palette, Code } from 'lucide-react';
import { services } from '../data';

interface ServicesProps {
  onOpenContact: (service?: string, budget?: string) => void;
}

export default function Services({ onOpenContact }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
            Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-gray-900">
            Our Core Services
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            We focus on two elite disciplines to craft modern, ultra-high performance digital assets.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const isFirst = index === 0;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative p-8 sm:p-10 rounded-[24px] border border-gray-200/80 transition-all duration-300 hover:shadow-lg hover:border-gray-300 flex flex-col justify-between ${
                  isFirst ? 'bg-[#F8F8F8]' : 'bg-[#F3F3F3]'
                }`}
              >
                {/* Floating visual indicators */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold text-gray-300 group-hover:text-black transition-colors duration-300">
                    {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-sm">
                    {isFirst ? (
                      <Palette className="w-4 h-4 text-black" />
                    ) : (
                      <Code className="w-4 h-4 text-black" />
                    )}
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-display font-medium text-gray-900">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <ul className="mt-8 space-y-3 pt-6 border-t border-gray-200/50">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-xs text-gray-700 font-medium font-sans">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Action Button */}
                <div className="mt-10 pt-4">
                  <button
                    onClick={() => onOpenContact(service.name)}
                    className="w-full sm:w-auto px-6 py-3 bg-white text-black border border-gray-200 hover:border-black rounded-[18px] text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-black group-hover:text-white group-hover:border-black active:scale-95 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
