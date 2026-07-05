import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative scroll-mt-20 select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
            Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-gray-900">
            What Our Clients Say
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Hear from our visionary clients who elevated their brand aesthetics and doubled their conversion.
          </p>
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((test, index) => {
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group p-8 sm:p-10 bg-[#F8F8F8] border border-gray-100 rounded-[24px] flex flex-col justify-between hover:bg-white hover:border-gray-200 hover:shadow-[0_15px_40px_rgba(0,0,0,0.03)] transition-all duration-300 relative overflow-hidden"
              >
                {/* Accent Background Quote Icon */}
                <Quote className="absolute -top-4 -right-4 w-28 h-28 text-gray-200/20 group-hover:text-gray-200/40 transition-colors pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  {/* Stars Row */}
                  <div className="flex gap-1">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-black fill-black" />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-sans italic font-light">
                    "{test.quote}"
                  </p>
                </div>

                {/* Profile Detail */}
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200/50 relative z-10">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-105"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 font-display">
                      {test.author}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium font-sans mt-0.5">
                      {test.role}
                    </p>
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
