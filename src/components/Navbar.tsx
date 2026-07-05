import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Layers } from 'lucide-react';
import Logo from './Logo';
import logoImg from '../assets/images/regenerated_image_1782913389372.jpg';

interface NavbarProps {
  onOpenContact: (service?: string, budget?: string) => void;
  onOpenLeads: () => void;
  leadsCount: number;
}

export default function Navbar({ onOpenContact, onOpenLeads, leadsCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="group"
            id="brand-logo"
          >
            <Logo size="sm" src={logoImg} />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs font-medium text-gray-500 hover:text-black transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {leadsCount > 0 && (
              <button
                onClick={onOpenLeads}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-200 hover:border-black rounded-full text-[10px] font-medium transition-all text-gray-600 hover:text-black"
                title="View leads inbox"
              >
                <Layers className="w-3 h-3 text-black animate-pulse" />
                <span>Inbox ({leadsCount})</span>
              </button>
            )}
            <button
              id="nav-cta-btn"
              onClick={() => onOpenContact()}
              className="px-5 py-2.5 bg-black text-white hover:bg-gray-800 text-xs font-medium tracking-wide rounded-full transition-all duration-200 shadow-md flex items-center gap-1 hover:gap-1.5 cursor-pointer active:scale-95"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            {leadsCount > 0 && (
              <button
                onClick={onOpenLeads}
                className="flex items-center justify-center w-8 h-8 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-600 relative"
              >
                <Layers className="w-3.5 h-3.5 text-black" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                  {leadsCount}
                </span>
              </button>
            )}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-gray-500 hover:text-black rounded-lg hover:bg-gray-50 transition-all"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden absolute top-full inset-x-0 bg-white border-b border-gray-100 shadow-xl py-6 px-6 space-y-4 flex flex-col"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors py-1.5 border-b border-gray-50"
            >
              {item.name}
            </a>
          ))}
          <button
            id="mobile-nav-cta-btn"
            onClick={() => {
              setIsOpen(false);
              onOpenContact();
            }}
            className="w-full py-3 bg-black text-white rounded-full text-xs font-medium tracking-wide hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
          >
            Start Your Project
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </nav>
  );
}
