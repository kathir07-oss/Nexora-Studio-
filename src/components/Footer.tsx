import { Linkedin, Github, Instagram, ArrowUp } from 'lucide-react';
import Logo from './Logo';
import footerLogoImg from '../assets/images/regenerated_image_1782913395065.jpg';

interface FooterProps {
  onOpenContact: (service?: string, budget?: string) => void;
  onOpenLeads: () => void;
  onOpenBrandKit: () => void;
  hasLeads: boolean;
}

export default function Footer({ onOpenContact, onOpenLeads, onOpenBrandKit, hasLeads }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-150 py-16 relative select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          
          {/* Logo & Brand Details Column (5 Columns on Large) */}
          <div className="md:col-span-5 space-y-6">
            <Logo size="sm" src={footerLogoImg} />
            <p className="text-xs text-gray-400 font-sans max-w-sm leading-relaxed">
              We design and develop premium, minimalist, ultra-high performance websites that represent brands professionally and maximize conversion.
            </p>

            {/* Socials Row */}
            <div className="flex items-center gap-3">
              {[
                { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
                { name: 'GitHub', icon: Github, href: 'https://github.com/kathir07-oss' },
                { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/nxora.studio?igsh=MWt4aGVtODdzZHIxaQ==' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 hover:border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                    title={social.name}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation Columns (4 Columns on Large) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                Nexora Studio
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#home" className="text-xs text-gray-500 hover:text-black transition-colors font-medium">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-xs text-gray-500 hover:text-black transition-colors font-medium">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="text-xs text-gray-500 hover:text-black transition-colors font-medium">
                    Selected Work
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                Resources
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#pricing" className="text-xs text-gray-500 hover:text-black transition-colors font-medium">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-xs text-gray-500 hover:text-black transition-colors font-medium">
                    About Agency
                  </a>
                </li>

                <li>
                  <button
                    onClick={() => onOpenContact()}
                    className="text-xs text-gray-500 hover:text-black transition-colors font-medium cursor-pointer focus:outline-none"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Call To Action / Admin Workspace Column (3 Columns on Large) */}
          <div className="md:col-span-3 space-y-4 md:text-right flex flex-col md:items-end">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
              Inquire
            </h4>
            <p className="text-[11px] text-gray-400 font-sans md:max-w-xs leading-relaxed">
              Have an active timeline in mind? Let's book a briefing call.
            </p>
            <div className="flex flex-col gap-2 w-full max-w-[180px]">
              <button
                onClick={() => onOpenContact('Website Design & Development', '₹5,999 - Business Plan')}
                className="py-2 px-4 bg-black text-white hover:bg-gray-800 text-[10px] font-bold tracking-wide rounded-full transition-colors shadow-sm cursor-pointer text-center"
              >
                Book Briefing Call
              </button>
              {hasLeads && (
                <button
                  onClick={onOpenLeads}
                  className="py-2 px-4 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 hover:text-black text-[10px] font-bold rounded-full transition-colors cursor-pointer text-center"
                >
                  Workspace Leads
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Bottom copyright details row */}
        <div className="mt-16 pt-8 border-t border-gray-150 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <span className="text-[10px] text-gray-400 font-medium">
            &copy; {new Date().getFullYear()} Nexora Studio. All rights reserved.
          </span>
          
          {/* Scroll to Top Trigger */}
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full border border-gray-200 hover:border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
