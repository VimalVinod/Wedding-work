import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Clock, MapPin, Navigation, Heart } from 'lucide-react';

export const FloatingNav: React.FC<{ isOpened: boolean }> = ({ isOpened }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'invitation' | 'countdown' | 'venue' | 'transit'>('hero');

  useEffect(() => {
    if (!isOpened) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 250);

      const sections = [
        { id: 'transit', name: 'transit' as const },
        { id: 'venue', name: 'venue' as const },
        { id: 'countdown', name: 'countdown' as const },
        { id: 'invitation', name: 'invitation' as const },
        { id: 'hero-section', name: 'hero' as const },
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSection(section.name);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpened]);

  if (!isOpened || !scrolled) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        transition={{ duration: 0.4 }}
        aria-label="Quick navigation"
        className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none"
      >
        <div className="pointer-events-auto bg-[#2f4f3e]/90 backdrop-blur-md border border-[#d4af37]/40 shadow-[0_10px_30px_rgba(0,0,0,0.15)] rounded-full px-3 py-1.5 flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => scrollTo('invitation')}
            id="nav-btn-invitation"
            className={`px-3 py-1.5 rounded-full text-xs font-montserrat tracking-wider uppercase font-medium transition-all ${
              activeSection === 'invitation'
                ? 'bg-[#d4af37] text-[#1a3026] font-semibold shadow-sm'
                : 'text-[#f8f4ec] hover:text-[#f4d98e]'
            }`}
          >
            Invitation
          </button>

          <button
            onClick={() => scrollTo('countdown')}
            id="nav-btn-countdown"
            className={`px-3 py-1.5 rounded-full text-xs font-montserrat tracking-wider uppercase font-medium transition-all ${
              activeSection === 'countdown'
                ? 'bg-[#d4af37] text-[#1a3026] font-semibold shadow-sm'
                : 'text-[#f8f4ec] hover:text-[#f4d98e]'
            }`}
          >
            Countdown
          </button>

          <button
            onClick={() => scrollTo('venue')}
            id="nav-btn-venue"
            className={`px-3 py-1.5 rounded-full text-xs font-montserrat tracking-wider uppercase font-medium transition-all ${
              activeSection === 'venue'
                ? 'bg-[#d4af37] text-[#1a3026] font-semibold shadow-sm'
                : 'text-[#f8f4ec] hover:text-[#f4d98e]'
            }`}
          >
            Venue
          </button>

          <button
            onClick={() => scrollTo('how-to-reach')}
            id="nav-btn-transit"
            className={`px-3 py-1.5 rounded-full text-xs font-montserrat tracking-wider uppercase font-medium transition-all ${
              activeSection === 'transit'
                ? 'bg-[#d4af37] text-[#1a3026] font-semibold shadow-sm'
                : 'text-[#f8f4ec] hover:text-[#f4d98e]'
            }`}
          >
            Directions
          </button>
        </div>
      </motion.nav>
    </AnimatePresence>
  );
};
