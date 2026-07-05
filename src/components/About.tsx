import { motion } from 'motion/react';
import { Award, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Completed Projects', value: '50+' },
    { label: 'Client Satisfaction', value: '100%' },
    { label: 'Years Active Experience', value: '2+ Yrs' }
  ];

  return (
    <section id="about" className="py-24 bg-[#F8F8F8] border-y border-gray-100 scroll-mt-20 relative overflow-hidden">
      {/* Background soft blurs */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gray-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Title (Left 5 columns) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
              Agency Story
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-gray-900 leading-tight">
              Crafting Digital <br className="hidden lg:block" />
              Experiences.
            </h2>
            <div className="w-12 h-0.5 bg-black rounded" />
          </div>

          {/* Column 2: Paragraph & Stats (Right 7 columns) */}
          <div className="lg:col-span-7 space-y-12">
            <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              At Nexora Studio, we specialize in designing and developing premium websites that combine beautiful design with exceptional performance. Every project is crafted with precision, ensuring a fast, responsive, and conversion-focused experience for your customers.
            </p>

            {/* Statistics grid */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-5 sm:p-6 bg-white border border-gray-200/60 rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-black transition-colors duration-300 text-center"
                >
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-gray-900 tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mt-2">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Quality seal badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-gray-500 font-medium font-sans">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <Award className="w-3 h-3 text-black" />
                </div>
                <span>Award-winning designs</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <CheckCircle2 className="w-3 h-3 text-black" />
                </div>
                <span>Standard compliance check</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
