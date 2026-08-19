import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Heart, Instagram, ExternalLink } from 'lucide-react';
import { OrnateCorner } from './Decorations.tsx';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const instagramUrl = "https://www.instagram.com/_vimal__20_?igsh=MXVtZTBpMHcxb3l5ZA==";

  return (
    <footer
      id="footer-section"
      className="relative bg-gradient-to-br from-[#2f4f3e] via-[#1f372b] to-[#12221a] text-white py-20 sm:py-28 px-4 sm:px-6 overflow-hidden text-center"
    >
      {/* Background Subtle Star Mesh */}
      <div className="absolute inset-0 bg-subtle-pattern opacity-10 pointer-events-none" />

      {/* Ambient Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-[#d4af37]/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          {/* Top Gold Ornament */}
          <div className="text-[#d4af37] text-xl sm:text-2xl tracking-[0.5em] mb-4 select-none" aria-hidden="true">
            ✦ ✧ ✦
          </div>

          {/* Heading */}
          <h2 className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-medium text-[#d4af37] tracking-tight">
            Thank You
          </h2>

          {/* Emotional Message */}
          <p className="font-montserrat text-sm sm:text-base md:text-lg text-[#eee] leading-loose sm:leading-[2.2] max-w-md mx-auto my-6 font-light">
            Your presence and blessings
            <br />
            will make our special day
            <br />
            even more memorable.
          </p>

          {/* Divider */}
          <div className="w-24 sm:w-36 h-[1.5px] bg-[#d4af37] mx-auto my-8 rounded-full opacity-80" aria-hidden="true" />

          {/* Compliments Block */}
          <div className="mt-8 mb-6">
            <p className="font-cormorant text-2xl sm:text-3xl italic font-normal text-[#d4af37] tracking-wide mb-3">
              With Compliments
            </p>
            <div className="font-script text-3xl sm:text-5xl text-white font-normal leading-relaxed space-y-1">
              <p>Swaliha</p>
              <p className="text-xl sm:text-2xl font-cormorant text-[#d4af37] not-italic my-0.5 select-none">&amp;</p>
              <p>Shake Muhammad Adham</p>
            </div>
          </div>

          {/* Bottom Floral Symbol */}
          <div className="text-[#d4af37] text-3xl sm:text-4xl my-8 select-none" aria-hidden="true">
            ❦
          </div>

          {/* Contact Us for More Works / Instagram Section */}
          <div className="my-8 flex flex-col items-center">
            <p className="font-montserrat text-xs tracking-[0.25em] text-[#d4af37] uppercase mb-3 font-medium">
              Contact us for more works
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="instagram-contact-btn"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-[#d4af37]/20 hover:to-[#b78b3d]/30 border border-[#d4af37]/50 text-xs sm:text-sm font-montserrat text-[#f4d98e] tracking-wider transition-all duration-300 hover:scale-105 hover:border-[#d4af37] hover:shadow-[0_8px_20px_rgba(212,175,55,0.2)] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <Instagram className="w-4 h-4 text-[#d4af37]" />
              <span>@_vimal__20_</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#d4af37]/40 text-xs font-montserrat tracking-widest uppercase text-[#f4d98e] transition-all hover:scale-105 active:scale-95 mb-8 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Back to Top</span>
          </button>

          {/* Credit */}
          <p className="font-montserrat text-xs sm:text-sm tracking-widest uppercase text-[#aaa] flex items-center justify-center gap-1.5 pt-4 border-t border-white/10">
            <span>Made With</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline-block animate-pulse" />
            <span className="text-[#f4d98e] font-semibold">A&amp;P</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

