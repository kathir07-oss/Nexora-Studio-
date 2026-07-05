import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X, ExternalLink, Sparkles, Eye } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

interface PortfolioProps {
  onOpenContact: (service?: string, budget?: string) => void;
}

export default function Portfolio({ onOpenContact }: PortfolioProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-24 bg-[#F8F8F8] border-y border-gray-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gray-400">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-gray-900">
              Selected Work
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-sans max-w-lg">
              Explore our latest premium websites engineered for beauty, speed, and massive business growth.
            </p>
          </div>
          <button
            onClick={() => onOpenContact('Website Design & Development', '₹5,999 - Business Plan')}
            className="self-start md:self-auto px-5 py-3 bg-black text-white text-xs font-semibold tracking-wide rounded-[18px] hover:bg-gray-800 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <span>Start Your Build</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setActiveProject(project)}
              className="group bg-white rounded-[24px] border border-gray-200/60 overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
            >
              {/* Browser Header Chrome */}
              <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
                {/* Dots */}
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-red-400 transition-colors" />
                  <div className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-yellow-400 transition-colors" />
                  <div className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-green-400 transition-colors" />
                </div>
                {/* Mock Address bar */}
                <div className="bg-white px-5 py-0.5 rounded-md border border-gray-100 text-[9px] text-gray-400 font-mono tracking-tight group-hover:text-black transition-colors">
                  {project.link.replace('https://', '')}
                </div>
                <Eye className="w-3.5 h-3.5 text-gray-300 group-hover:text-black transition-colors" />
              </div>

              {/* Zooming Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-semibold text-black tracking-wider flex items-center gap-1.5 shadow-md">
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </div>

              {/* Project Card Footer Detail */}
              <div className="p-6 space-y-3 border-t border-gray-50">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 font-mono">
                    {project.category}
                  </span>
                  <div className="flex gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded-md text-[9px] text-gray-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-display font-medium text-gray-900 group-hover:text-black transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Details Dialog / Modal */}
      <AnimatePresence>
        {activeProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
            />

            {/* Case Study Window */}
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-[28px] border border-gray-100 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col"
              >
                {/* Browser bar in case study modal */}
                <div className="px-5 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <button onClick={() => setActiveProject(null)} className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-yellow-300" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="bg-white px-8 py-1 rounded-lg border border-gray-100 text-xs text-gray-500 font-mono select-none">
                    {activeProject.link.replace('https://', '')}
                  </div>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-1 text-gray-400 hover:text-black rounded-lg hover:bg-gray-200/50 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                  {/* Hero Screenshot */}
                  <div className="relative rounded-2xl overflow-hidden border border-gray-100 aspect-video bg-gray-100">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details Header */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase font-mono">
                      {activeProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-gray-900">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Performance stats bento columns */}
                  {activeProject.stats && (
                    <div className="grid grid-cols-2 gap-4">
                      {activeProject.stats.map((stat) => (
                        <div key={stat.label} className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-1">
                          <span className="text-2xl font-display font-semibold text-black tracking-tight">
                            {stat.value}
                          </span>
                          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Scope checklist */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Key Architectural Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Custom Styled UI Design',
                        'SEO Optimized Semantic Markup',
                        'Lightning Fast Performance Delivery',
                        'Fully Responsive Mobile-First Viewports',
                        'Serverless Fast Deployment integration',
                        'Safe, GDPR compliant Analytics setup'
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                          <span className="text-[11px] text-gray-600 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setActiveProject(null);
                        onOpenContact(`Inquiry: ${activeProject.title} Style`);
                      }}
                      className="flex-1 py-3 bg-black hover:bg-gray-800 text-white text-xs font-semibold tracking-wide rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                    >
                      <span>Inquire About This Design</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-6 bg-white border border-gray-200 text-black text-xs font-semibold tracking-wide rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Launch Site Preview</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
