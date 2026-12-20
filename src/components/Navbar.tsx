import { useState, useEffect } from 'react';
import { Scissors, Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#141313]/95 backdrop-blur-md border-[#444748]'
          : 'bg-[#141313] border-transparent'
      }`}
    >
      <div className="flex justify-between items-center gap-8 px-6 md:px-8 h-16 md:h-[72px] max-w-7xl mx-auto">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#e5e2e1] whitespace-nowrap shrink-0 group"
          aria-label="SALON Home"
        >
          <Scissors
            className="w-5 h-5 text-[#c8c6c5] group-hover:text-[#ebc168] transition-colors duration-200"
            aria-hidden="true"
          />
          <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0">
            {SALON_INFO.brand}
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.1em] text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#ebc168]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="bg-[#c8c6c5] text-[#313030] px-5 md:px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#ebc168] hover:text-[#402d00] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#e5e2e1] border border-[#444748] hover:border-[#ebc168] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-[#1c1b1b] border-t border-[#444748] px-6 py-5 space-y-1"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm font-medium uppercase tracking-[0.08em] text-[#e5e2e1] border-b border-[#444748]/50 hover:text-[#ebc168] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleMobileBook}
            className="w-full mt-4 bg-[#ebc168] text-[#402d00] py-3.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
          >
            Book Your Session
          </button>
        </nav>
      )}
    </header>
  );
}
