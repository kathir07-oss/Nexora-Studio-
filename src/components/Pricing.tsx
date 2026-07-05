import { motion } from 'motion/react';
import { Check, Flame, ArrowRight } from 'lucide-react';
import { pricingPlans } from '../data';

interface PricingProps {
  onOpenContact: (service?: string, budget?: string) => void;
}

export default function Pricing({ onOpenContact }: PricingProps) {
  return (
    <section id="pricing" className="py-24 bg-[#F8F8F8] border-y border-gray-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-gray-900">
            Transparent Pricing
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Premium, handcrafted design, built for conversion. No hidden fees or recurring subscriptions.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {pricingPlans.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative p-8 sm:p-10 rounded-[24px] bg-white border flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? 'border-black shadow-[0_15px_45px_rgba(0,0,0,0.05)] md:scale-[1.03]'
                    : 'border-gray-200 shadow-sm hover:border-gray-300'
                }`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                    <Flame className="w-2.5 h-2.5 text-orange-400 fill-orange-400" />
                    <span>POPULAR</span>
                  </div>
                )}

                {/* Pricing Heading */}
                <div className="space-y-4">
                  <span className="text-lg font-bold uppercase tracking-wider text-gray-900 font-display block">
                    {plan.name}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed min-h-[36px]">
                    {plan.description}
                  </p>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 font-mono block mb-1">
                      Single payment
                    </span>
                    <span className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
                      {plan.price}
                    </span>
                  </div>
                </div>

                {/* Features Checklist */}
                <ul className="mt-8 space-y-4 py-6 border-y border-gray-100 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full bg-gray-100 border border-gray-200/50 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-black" />
                      </div>
                      <span className="text-xs text-gray-600 font-sans font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Action Section */}
                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => onOpenContact('Website Design & Development', `${plan.price} - ${plan.name} Plan`)}
                    className="w-full py-4 bg-black text-white rounded-[18px] text-xs font-semibold tracking-wide hover:bg-gray-800 transition-all duration-200 shadow-lg shadow-black/5 flex items-center justify-center gap-1.5 hover:gap-2 cursor-pointer active:scale-98"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex justify-between items-center px-2 text-[10px] text-gray-400">
                    <span>Guaranteed Delivery:</span>
                    <span className="font-semibold text-gray-900 font-mono">{plan.delivery}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
