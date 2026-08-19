import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { OrnateCorner } from './Decorations.tsx';

export const VenueSection: React.FC = () => {
  const mapUrl = "https://maps.app.goo.gl/UAbqVZ43AQ76QPeV6";

  return (
    <section
      id="venue"
      className="relative py-20 sm:py-28 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#f8f4ec] via-[#fffaf2] to-[#f8f4ec] overflow-hidden"
    >
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#d4af37]/45 rounded-3xl p-8 sm:p-14 md:p-18 text-center shadow-[0_25px_70px_rgba(0,0,0,0.06)] overflow-hidden"
        >
          {/* Inner Golden Hairline Inset Border */}
          <div className="absolute inset-3 sm:inset-5 border border-[#d4af37]/30 rounded-2xl pointer-events-none" />

          {/* Corner Flourishes */}
          <div className="absolute top-4 left-4 pointer-events-none opacity-70">
            <OrnateCorner position="top-left" className="w-6 h-6 sm:w-8 sm:h-8 text-[#d4af37]" />
          </div>
          <div className="absolute top-4 right-4 pointer-events-none opacity-70">
            <OrnateCorner position="top-right" className="w-6 h-6 sm:w-8 sm:h-8 text-[#d4af37]" />
          </div>
          <div className="absolute bottom-4 left-4 pointer-events-none opacity-70">
            <OrnateCorner position="bottom-left" className="w-6 h-6 sm:w-8 sm:h-8 text-[#d4af37]" />
          </div>
          <div className="absolute bottom-4 right-4 pointer-events-none opacity-70">
            <OrnateCorner position="bottom-right" className="w-6 h-6 sm:w-8 sm:h-8 text-[#d4af37]" />
          </div>

          {/* Icon */}
          <div className="text-[#d4af37] text-2xl sm:text-3xl mb-2 select-none" aria-hidden="true">
            ✦
          </div>

          {/* Section Heading */}
          <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-medium text-[#2f4f3e] tracking-tight">
            Wedding Venue
          </h2>

          {/* Gold Divider Line */}
          <div className="w-24 sm:w-36 h-[2px] bg-[#d4af37] mx-auto my-5 sm:my-6 rounded-full" aria-hidden="true" />

          {/* Venue Name */}
          <h1 className="font-cormorant text-3xl sm:text-5xl md:text-6xl font-semibold text-[#b78b3d] leading-tight my-4">
            Blue Sapphire
            <br />
            Convention Centre
          </h1>

          {/* Location details */}
          <p className="font-montserrat text-base sm:text-xl text-[#666] leading-relaxed max-w-lg mx-auto font-light mt-3 mb-8">
            Ambanakulangara,
            <br />
            Alappuzha, Kerala
          </p>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 max-w-xl mx-auto my-6 sm:my-8 text-center">
            {/* Date Card */}
            <div className="bg-[#fcfaf5] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center">
              <span className="text-2xl sm:text-3xl mb-2" role="img" aria-label="Calendar">📅</span>
              <p className="font-montserrat text-sm font-semibold tracking-wider text-[#2f4f3e] uppercase">
                Sunday
              </p>
              <p className="font-cormorant text-xl sm:text-2xl font-medium text-[#b78b3d] mt-1">
                23 August 2026
              </p>
            </div>

            {/* Time Card */}
            <div className="bg-[#fcfaf5] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center">
              <span className="text-2xl sm:text-3xl mb-2" role="img" aria-label="Clock">⏰</span>
              <p className="font-montserrat text-sm font-semibold tracking-wider text-[#2f4f3e] uppercase">
                Time
              </p>
              <p className="font-cormorant text-xl sm:text-2xl font-medium text-[#b78b3d] mt-1">
                11:30 AM to 12:00 Noon
              </p>
            </div>
          </div>

          {/* Map CTA Button */}
          <div className="mt-8">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="venue-map-btn"
              className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#2f4f3e] hover:bg-[#b78b3d] text-white font-montserrat text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-[0_10px_25px_rgba(47,79,62,0.25)] hover:shadow-[0_15px_30px_rgba(183,139,61,0.35)] hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>Open Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
