import React from 'react';
import { motion } from 'motion/react';
import { BotanicalSprigLeft, BotanicalSprigRight } from './Decorations.tsx';
import { ChevronDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const scrollToInvitation = () => {
    const el = document.getElementById('invitation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-gradient-to-b from-[#fbf8f2] via-[#f7f0e4] to-[#f4ecdf] overflow-hidden px-4 py-16"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-subtle-pattern opacity-25 pointer-events-none" />

      {/* Ambient Lighting Orbs */}
      <div
        className="absolute -top-24 -left-24 w-80 sm:w-[480px] h-80 sm:h-[480px] rounded-full bg-[#ffe7b0]/30 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 sm:w-[400px] h-80 sm:h-[400px] rounded-full bg-[#d9c69d]/35 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Elegant Orbital Rings */}
      <div
        className="absolute w-[320px] h-[320px] sm:w-[560px] sm:h-[560px] lg:w-[780px] lg:h-[780px] rounded-full border border-[#b78b3d]/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] lg:w-[560px] lg:h-[560px] rounded-full border border-[#b78b3d]/10 border-dashed pointer-events-none"
        aria-hidden="true"
      />

      {/* Twinkling Ambient Sparkles */}
      <div className="absolute top-16 left-[12%] w-2 h-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37] animate-twinkle" />
      <div className="absolute top-28 right-[14%] w-2 h-2 rounded-full bg-[#f4d98e] shadow-[0_0_10px_#f4d98e] animate-twinkle" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-24 left-[18%] w-2.5 h-2.5 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37] animate-twinkle" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-32 right-[12%] w-2 h-2 rounded-full bg-[#b78b3d] shadow-[0_0_8px_#b78b3d] animate-twinkle" style={{ animationDelay: '1.5s' }} />

      {/* Decorative Botanical Sprigs */}
      <div className="absolute top-6 left-0 sm:left-6 pointer-events-none opacity-20 hidden sm:block">
        <BotanicalSprigLeft className="w-36 h-48 lg:w-48 lg:h-64" />
      </div>
      <div className="absolute bottom-6 right-0 sm:right-6 pointer-events-none opacity-20 hidden sm:block">
        <BotanicalSprigRight className="w-36 h-48 lg:w-48 lg:h-64" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Arabic Bismillah Calligraphy */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-amiri text-2xl sm:text-4xl md:text-5xl text-[#b78b3d] leading-relaxed tracking-wide mb-3 sm:mb-4 drop-shadow-sm select-text"
        >
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </motion.h2>

        {/* Golden Glowing Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="w-28 sm:w-44 h-[2px] bg-[#c7a54c] mb-6 shadow-[0_0_15px_rgba(199,165,76,0.6)]"
          aria-hidden="true"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="font-montserrat text-xs sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.35em] text-[#8f6b25] uppercase font-medium mb-6 sm:mb-8"
        >
          Together with their families
        </motion.p>

        {/* Couple Names */}
        <div className="flex flex-col items-center justify-center my-2 sm:my-4">
          {/* Bride Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="font-cormorant text-5xl sm:text-7xl md:text-8xl font-semibold text-[#b78b3d] tracking-tight drop-shadow-[0_2px_8px_rgba(183,139,61,0.25)] leading-[1.05]"
          >
            Amina Subair
          </motion.h1>

          {/* Ampersand */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="font-script text-4xl sm:text-6xl md:text-7xl text-[#d4af37] my-1 sm:my-3 select-none leading-none"
            aria-hidden="true"
          >
            &amp;
          </motion.div>

          {/* Groom Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.9 }}
            className="font-cormorant text-5xl sm:text-7xl md:text-8xl font-semibold text-[#2e4a39] tracking-tight drop-shadow-[0_2px_8px_rgba(46,74,57,0.2)] leading-[1.05]"
          >
            Shahul Hameed
          </motion.h1>
        </div>

        {/* Wedding Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="font-montserrat text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.28em] text-[#8b6b2f] uppercase font-medium mt-6 sm:mt-8"
        >
          Sunday • 23 August 2026
        </motion.p>

        {/* Open Invitation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          className="mt-8 sm:mt-12"
        >
          <button
            onClick={scrollToInvitation}
            id="hero-scroll-btn"
            className="group relative inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#2f4f3e] hover:bg-[#243d30] text-[#f8f4ec] font-montserrat text-xs sm:text-sm font-semibold tracking-widest uppercase border border-[#d4af37]/40 shadow-[0_12px_30px_rgba(47,79,62,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_40px_rgba(47,79,62,0.4)] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
          >
            <span>Open Invitation</span>
            <ChevronDown className="w-4 h-4 text-[#d4af37] group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
