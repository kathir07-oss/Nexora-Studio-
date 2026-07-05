import { motion } from 'motion/react';
import { Sparkles, Chrome, Notebook, Play, ChevronUp, CreditCard } from 'lucide-react';

export default function TrustedBy() {
  const brands = [
    { name: 'OpenAI', icon: Sparkles },
    { name: 'Google', icon: Chrome },
    { name: 'Notion', icon: Notebook },
    { name: 'Framer', icon: Play },
    { name: 'Vercel', icon: ChevronUp },
    { name: 'Stripe', icon: CreditCard },
  ];

  return (
    <section className="py-12 border-y border-gray-100 bg-white relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center space-y-4">
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-gray-400">
            Trusted By Forward-Thinking Teams
          </span>

          {/* Brands row */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 pt-2">
            {brands.map((brand) => {
              const Icon = brand.icon;
              return (
                <div
                  key={brand.name}
                  className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors duration-300 group"
                >
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                  <span className="font-display font-medium text-sm tracking-tight">
                    {brand.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
