import React from 'react';
import { motion } from 'motion/react';
import { OrnateCorner, GoldDivider } from './Decorations.tsx';

export const InvitationSection: React.FC = () => {
  return (
    <section
      id="invitation"
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 bg-gradient-to-b from-[#f8f4ec] via-[#fffaf2] to-[#f8f4ec] overflow-hidden"
    >
      {/* Background Subtle Radial Dot Pattern */}
      <div className="absolute inset-0 bg-subtle-pattern opacity-15 pointer-events-none" />

      {/* Main Luxury Invitation Card */}
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/45 rounded-3xl p-7 sm:p-12 md:p-20 shadow-[0_30px_90px_rgba(0,0,0,0.08)] text-center overflow-hidden"
        >
          {/* Inner Golden Hairline Inset Border */}
          <div className="absolute inset-3 sm:inset-5 border border-[#d4af37]/35 rounded-2xl pointer-events-none" />

          {/* Ornate Corner Flourishes */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 pointer-events-none opacity-80">
            <OrnateCorner position="top-left" className="w-6 h-6 sm:w-10 sm:h-10 text-[#d4af37]" />
          </div>
          <div className="absolute top-4 sm:top-6 right-4 sm:right-6 pointer-events-none opacity-80">
            <OrnateCorner position="top-right" className="w-6 h-6 sm:w-10 sm:h-10 text-[#d4af37]" />
          </div>
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 pointer-events-none opacity-80">
            <OrnateCorner position="bottom-left" className="w-6 h-6 sm:w-10 sm:h-10 text-[#d4af37]" />
          </div>
          <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 pointer-events-none opacity-80">
            <OrnateCorner position="bottom-right" className="w-6 h-6 sm:w-10 sm:h-10 text-[#d4af37]" />
          </div>

          {/* Top Star Emblem */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#d4af37] text-2xl sm:text-3xl mb-3 select-none"
            aria-hidden="true"
          >
            ✦
          </motion.div>

          {/* Small Title */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="font-montserrat text-xs sm:text-sm font-semibold tracking-[0.35em] sm:tracking-[0.45em] text-[#b78b3d] uppercase mb-4"
          >
            Wedding Invitation
          </motion.p>

          {/* Gold Gradient Line */}
          <GoldDivider className="my-4 sm:my-6" />

          {/* Main Invocation Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-cormorant text-2xl sm:text-4xl md:text-5xl font-medium text-[#2f4f3e] leading-snug sm:leading-relaxed max-w-2xl mx-auto"
          >
            In the Name of Allah,
            <br />
            The Most Gracious,
            <br />
            The Most Merciful
          </motion.h2>

          {/* Floral Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-[#d4af37] text-2xl sm:text-3xl my-5 sm:my-7 select-none"
            aria-hidden="true"
          >
            ❦
          </motion.div>

          {/* Invitation Verse / Message */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="font-montserrat text-sm sm:text-base md:text-lg text-[#555] leading-loose sm:leading-[2.2] max-w-xl mx-auto font-light"
          >
            With the blessings of the Almighty,
            <br />
            together with our families,
            <br />
            we joyfully invite you to celebrate
            <br />
            the wedding ceremony of
          </motion.p>

          {/* Bride Family Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-8 sm:mt-12 mb-3"
          >
            <p className="font-montserrat text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#b78b3d] font-semibold mb-2">
              Daughter of
            </p>
            <h3 className="font-cormorant text-xl sm:text-2xl md:text-3xl font-medium text-[#333]">
              Mr. Subair P.P
              <span className="block text-[#d4af37] text-lg sm:text-xl font-normal my-0.5 select-none">&amp;</span>
              Mrs. Hannath Subair
            </h3>
          </motion.div>

          {/* Bride Name Calligraphy */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="font-script text-5xl sm:text-7xl md:text-8xl text-[#b78b3d] font-normal my-4 sm:my-6 leading-tight drop-shadow-[0_3px_12px_rgba(183,139,61,0.22)]"
          >
            Amina Subair
          </motion.h1>

          {/* Ampersand */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="font-cormorant text-4xl sm:text-6xl text-[#d4af37] font-normal my-1 sm:my-3 select-none"
            aria-hidden="true"
          >
            &amp;
          </motion.div>

          {/* Groom Name Calligraphy */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="font-script text-5xl sm:text-7xl md:text-8xl text-[#2f4f3e] font-normal my-4 sm:my-6 leading-tight drop-shadow-[0_3px_12px_rgba(47,79,62,0.18)]"
          >
            Shahul Hameed
          </motion.h1>

          {/* Groom Family Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-3 mb-8 sm:mb-12"
          >
            <p className="font-montserrat text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#b78b3d] font-semibold mb-2">
              Son of
            </p>
            <h3 className="font-cormorant text-xl sm:text-2xl md:text-3xl font-medium text-[#333]">
              Mr. Muhammed Basheer H
              <span className="block text-[#d4af37] text-lg sm:text-xl font-normal my-0.5 select-none">&amp;</span>
              Mrs. Nezeema Basheer
            </h3>
          </motion.div>

          {/* Bottom Ornament */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.35, duration: 0.6 }}
            className="text-[#d4af37] text-xl sm:text-2xl tracking-[0.6em] select-none mt-6 sm:mt-10"
            aria-hidden="true"
          >
            ✧ ✦ ✧
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
