import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  brandShortName: string;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'training', label: 'Training' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  brandShortName,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 140) };
      });
      const closest = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (closest && closest.top < 900) {
        setActiveSection(closest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#090807]/90 backdrop-blur-xl border-white/10 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
            : 'bg-[#090807]/75 backdrop-blur-md border-white/10 py-5'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="font-display text-xl font-semibold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E6C378]"
          >
            {brandShortName}
          </a>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9E9589]"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-[#9E9589] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-gold-indicator"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D4A853]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action on desktop, menu toggle on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#membership"
              onClick={(e) => handleLinkClick(e, 'membership')}
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-num font-semibold uppercase tracking-[0.14em] text-[#090807] bg-gradient-to-r from-[#D4A853] to-[#E6C378] hover:from-[#E6C378] hover:to-[#F3D999] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C378]"
            >
              <span>Visit Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#090807]" />
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 bg-[#171411] hover:border-[#D4A853] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Volcanic Onyx Mobile Editorial Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#090807] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <div className="space-y-2 border-t border-white/10 pt-8">
              <p className="font-num text-xs uppercase tracking-[0.18em] text-[#E6C378] mb-6">
                INDEX · PUDUPALAYAM, CUDDALORE
              </p>
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="border-b border-white/10 py-3.5"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="flex items-baseline justify-between group"
                  >
                    <span className="font-editorial text-3xl text-white group-hover:text-[#E6C378] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-num text-xs text-[#9E9589]">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 space-y-4">
              <p className="text-xs text-[#9E9589] leading-relaxed">
                189/2, 2nd Floor, Bharathi Road, Valli Vilas Commercial Complex, Near A2B, Pudupalayam, Cuddalore.
              </p>
              <button
                type="button"
                onClick={(e) => handleLinkClick(e, 'membership')}
                className="w-full py-3.5 px-6 bg-[#D4A853] text-[#090807] font-num font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2"
              >
                <span>Visit Studio & Enquire</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
