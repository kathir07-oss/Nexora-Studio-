import { motion } from 'motion/react';
import { Sparkles, Zap, Search, Smartphone, Shield, HeartHandshake } from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      title: 'Premium Design',
      description: 'Stunning minimalist designs customized for your unique brand voice. No standard pre-made templates or themes.',
      icon: Sparkles
    },
    {
      title: 'Lightning Fast',
      description: 'Engineered with static and serverless architectures to compile sub-second loading states and a 100/100 Lighthouse score.',
      icon: Zap
    },
    {
      title: 'SEO Optimized',
      description: 'Built-in semantic structure, indexable schema markings, clean URLs, and fast indexation configurations out-of-the-box.',
      icon: Search
    },
    {
      title: 'Mobile Responsive',
      description: 'Fully responsive designs verified to adapt pixel-perfectly across all possible mobile, tablet, and desktop viewports.',
      icon: Smartphone
    },
    {
      title: 'Secure Development',
      description: 'Rigorous modern coding standards without database overhead vulnerabilities, ensuring absolute safety for customer data.',
      icon: Shield
    },
    {
      title: 'Ongoing Support',
      description: 'Reliable, premium maintenance and optimization support, keeping your digital system upgraded and running smoothly.',
      icon: HeartHandshake
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
            Performance
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-gray-900">
            Built for Results.
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            We don't just write code — we build highly optimized digital tools that convert clicks into capital.
          </p>
        </div>

        {/* Highlights Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-6 sm:p-8 bg-[#F8F8F8] border border-gray-100 rounded-[22px] transition-all duration-300 hover:bg-white hover:border-gray-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center transition-all group-hover:scale-110 group-hover:border-black group-hover:bg-black group-hover:text-white mb-6">
                  <Icon className="w-4 h-4 text-black group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-black transition-colors font-display">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-2.5 leading-relaxed font-sans">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
