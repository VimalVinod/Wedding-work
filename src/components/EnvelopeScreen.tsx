import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { BotanicalSprigLeft, BotanicalSprigRight } from './Decorations.tsx';

interface EnvelopeScreenProps {
  onOpen: () => void;
}

export const EnvelopeScreen: React.FC<EnvelopeScreenProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleReveal = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Trigger golden celebratory confetti burst
    try {
      confetti({
        particleCount: 55,
        spread: 70,
        origin: { y: 0.62 },
        colors: ['#d4af37', '#f4d98e', '#b78b3d', '#2f4f3e', '#ffffff'],
        ticks: 200,
        gravity: 0.8,
        scalar: 1.1,
      });
    } catch {
      // Safe fallback
    }

    setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <div
      id="envelope-screen"
      className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#fbf8f2] via-[#f8f4ec] to-[#f4ecdf] overflow-hidden px-4 select-none"
    >
      {/* Subtle radial stipple pattern */}
      <div className="absolute inset-0 bg-subtle-pattern opacity-30 pointer-events-none" />

      {/* Ambient soft glow orbs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#f4d98e]/25 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#dcc49a]/30 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative concentric celestial gold rings */}
      <div
        className="absolute w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] md:w-[720px] md:h-[720px] rounded-full border border-[#d4af37]/20 pointer-events-none animate-[spin_120s_linear_infinite]"
        aria-hidden="true"
      />
      <div
        className="absolute w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] md:w-[560px] md:h-[560px] rounded-full border border-[#d4af37]/15 border-dashed pointer-events-none animate-[spin_90s_linear_infinite_reverse]"
        aria-hidden="true"
      />

      {/* Twinkling ambient sparkles */}
      <div className="absolute top-1/4 left-[15%] w-2 h-2 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37] animate-twinkle" style={{ animationDelay: '0.2s' }} />
      <div className="absolute top-1/3 right-[18%] w-2.5 h-2.5 rounded-full bg-[#f4d98e] shadow-[0_0_12px_#f4d98e] animate-twinkle" style={{ animationDelay: '1.4s' }} />
      <div className="absolute bottom-1/4 left-[20%] w-2 h-2 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37] animate-twinkle" style={{ animationDelay: '2.1s' }} />
      <div className="absolute bottom-1/3 right-[15%] w-2.5 h-2.5 rounded-full bg-[#b78b3d] shadow-[0_0_10px_#b78b3d] animate-twinkle" style={{ animationDelay: '0.9s' }} />

      {/* Botanical Leaf Sprigs */}
      <div className="absolute top-8 left-2 sm:left-12 pointer-events-none animate-leaf-float opacity-30">
        <BotanicalSprigLeft className="w-28 h-40 sm:w-44 sm:h-64" />
      </div>
      <div className="absolute bottom-8 right-2 sm:right-12 pointer-events-none animate-leaf-float opacity-30" style={{ animationDelay: '4s' }}>
        <BotanicalSprigRight className="w-28 h-40 sm:w-44 sm:h-64" />
      </div>

      {/* Main Interactive Envelope Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[460px] mx-auto flex flex-col items-center"
      >
        {/* Envelope Structure */}
        <div className="relative w-full aspect-[1.38/1] max-w-[440px] flex items-center justify-center">
          {/* Subtle Envelope Drop Shadow */}
          <div className="absolute inset-x-6 bottom-0 h-10 bg-black/15 blur-xl rounded-full transform translate-y-3" />

          {/* SVG Envelope Base */}
          <svg
            viewBox="0 0 540 380"
            className="w-full h-full drop-shadow-[0_20px_45px_rgba(0,0,0,0.12)] overflow-visible"
            aria-hidden="true"
          >
            {/* Envelope Back Interior */}
            <rect x="20" y="20" width="500" height="340" rx="14" fill="#f3eae0" stroke="#d9be7a" strokeWidth="2.5" />
            <rect x="35" y="35" width="470" height="310" rx="8" fill="#e9ddcd" />

            {/* Left Flap */}
            <polygon points="20,20 270,200 20,360" fill="#ede1cf" stroke="#d9be7a" strokeWidth="1.5" />

            {/* Right Flap */}
            <polygon points="520,20 270,200 520,360" fill="#ede1cf" stroke="#d9be7a" strokeWidth="1.5" />

            {/* Bottom Flap */}
            <polygon points="20,360 270,175 520,360" fill="#f6efe5" stroke="#d9be7a" strokeWidth="2" />

            {/* Top Flap (Animated opening on click) */}
            <motion.polygon
              points="20,20 270,185 520,20"
              fill="#faf4ea"
              stroke="#d9be7a"
              strokeWidth="2"
              animate={isOpening ? { scaleY: -1, y: -40, opacity: 0.85 } : { scaleY: 1, y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ transformOrigin: 'top center' }}
            />
          </svg>

          {/* Inner Invitation Letter Card (Pops out / lifts smoothly) */}
          <motion.div
            animate={
              isOpening
                ? { y: -90, scale: 1.05, opacity: 0.95 }
                : { y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -top-16 sm:-top-20 inset-x-4 sm:inset-x-8 bg-gradient-to-b from-[#ffffff] via-[#fffdf9] to-[#fbf7ee] border-2 border-[#d9be7a] rounded-2xl p-5 sm:p-7 shadow-[0_16px_38px_rgba(0,0,0,0.12)] flex flex-col items-center text-center animate-float-gentle"
          >
            {/* Inner Golden Hairline Border */}
            <div className="absolute inset-2 sm:inset-3 border border-[#b78b3d]/30 rounded-xl pointer-events-none" />

            {/* Top Decorative Spark */}
            <span className="text-[#d4af37] text-lg select-none mb-1">✦</span>

            {/* Arabic Bismillah Calligraphy */}
            <h2 className="font-amiri text-xl sm:text-2xl text-[#b78b3d] leading-relaxed tracking-wide mb-1 select-text">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </h2>

            {/* Main Title */}
            <h1 className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#2f4f3e] tracking-tight mt-1 mb-1">
              Wedding Invitation
            </h1>

            {/* Subtitle */}
            <p className="font-montserrat text-xs sm:text-sm text-[#7a7164] tracking-wider uppercase mb-5">
              With the blessings of Allah
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleReveal}
              id="reveal-invitation-btn"
              disabled={isOpening}
              className="relative group overflow-hidden gold-btn-gradient text-white font-montserrat font-semibold text-sm sm:text-base tracking-wider uppercase px-7 sm:px-9 py-3 sm:py-3.5 rounded-full shadow-[0_10px_25px_rgba(212,175,55,0.4)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2"
            >
              {/* Shimmer overlay sweep */}
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-[shimmerSweep_3.5s_infinite]" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span>{isOpening ? 'Opening...' : 'Reveal Invitation'}</span>
                <span className="text-base group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom helper prompt */}
        <p className="text-xs font-montserrat text-[#8f6b25]/70 tracking-widest uppercase mt-6 sm:mt-8">
          ✦ Touch to Open the Invitation ✦
        </p>
      </motion.div>
    </div>
  );
};
