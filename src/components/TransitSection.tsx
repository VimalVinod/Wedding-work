import React from 'react';
import { motion } from 'motion/react';
import { Train, Bus, MapPin, ExternalLink, Navigation } from 'lucide-react';
import { OrnateCorner } from './Decorations.tsx';

export const TransitSection: React.FC = () => {
  const mapUrl = "https://maps.app.goo.gl/UAbqVZ43AQ76QPeV6";

  return (
    <section
      id="how-to-reach"
      className="relative py-20 sm:py-28 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#f8f4ec] via-[#fffaf2] to-[#f8f4ec] overflow-hidden"
    >
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#d4af37]/45 rounded-3xl p-6 sm:p-12 md:p-16 shadow-[0_30px_70px_rgba(0,0,0,0.06)] overflow-hidden"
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
          <div className="text-center text-[#d4af37] text-2xl sm:text-3xl mb-2 select-none" aria-hidden="true">
            ✦
          </div>

          {/* Section Heading */}
          <h2 className="text-center font-cormorant text-3xl sm:text-4xl md:text-5xl font-medium text-[#2f4f3e] tracking-tight">
            How To Reach The Venue
          </h2>

          {/* Gold Divider Line */}
          <div className="w-24 sm:w-36 h-[2px] bg-[#d4af37] mx-auto my-5 sm:my-6 rounded-full" aria-hidden="true" />

          {/* Train Transport Section */}
          <div className="mt-8 sm:mt-12 mb-10">
            <div className="flex items-center justify-center gap-2.5 mb-6">
              <Train className="w-6 h-6 text-[#b78b3d]" />
              <h3 className="font-cormorant text-2xl sm:text-3xl font-medium text-[#b78b3d]">
                Reaching by Train
              </h3>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Train Option 1 */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  Alappuzha Railway Station (ALLP)
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light mb-3">
                  The major railway hub of Alappuzha district. Most long-distance and express trains stop here.
                </p>
                <div className="bg-[#f5eedf]/60 rounded-xl p-3.5 border border-[#d4af37]/20">
                  <p className="font-montserrat text-xs sm:text-sm text-[#444] leading-relaxed">
                    <strong className="text-[#b78b3d] font-semibold uppercase tracking-wider block sm:inline sm:mr-1">
                      Travel to Venue:
                    </strong>
                    Prepaid autos and taxis are available outside the station. The venue is around 15–20 minutes away.
                  </p>
                </div>
              </motion.div>

              {/* Train Option 2 */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  Kalavur Halt Railway Station (KAVR)
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light mb-3">
                  The closest railway stop to the venue. Suitable for local passenger trains and MEMU services.
                </p>
                <div className="bg-[#f5eedf]/60 rounded-xl p-3.5 border border-[#d4af37]/20">
                  <p className="font-montserrat text-xs sm:text-sm text-[#444] leading-relaxed">
                    <strong className="text-[#b78b3d] font-semibold uppercase tracking-wider block sm:inline sm:mr-1">
                      Travel to Venue:
                    </strong>
                    Auto, taxi, or local buses are available towards Mannanchery.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bus Transport Section */}
          <div className="mb-10">
            <div className="flex items-center justify-center gap-2.5 mb-6">
              <Bus className="w-6 h-6 text-[#b78b3d]" />
              <h3 className="font-cormorant text-2xl sm:text-3xl font-medium text-[#b78b3d]">
                Reaching by Bus
              </h3>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Bus Option 1 */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  From Alappuzha Town
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light mb-2">
                  From KSRTC Bus Stand or Private Bus Stand, take buses via:
                  <br />
                  <span className="font-medium text-[#2f4f3e]">Alappuzha – Mannanchery – Muhamma – Thanneermukkom route.</span>
                </p>
                <p className="font-montserrat text-xs sm:text-sm text-[#8f6b25] font-medium bg-[#f5eedf]/60 p-3 rounded-xl border border-[#d4af37]/20">
                  Get down at Ambanakulangara Junction or Blue Sapphire Convention Centre.
                </p>
              </motion.div>

              {/* Bus Option 2 */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  From Cherthala / Kochi Side
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light">
                  Take NH 66 buses towards Alappuzha. Get down at <strong className="font-medium text-[#2f4f3e]">Kalavoor Junction</strong> and continue by local bus, auto, or taxi towards Mannanchery.
                </p>
              </motion.div>

              {/* Bus Option 3 */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  From Vaikom / Kottayam Side
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light">
                  Take buses through Thanneermukkom Bund Road via Muhamma towards Alappuzha. The route passes directly through <strong className="font-medium text-[#2f4f3e]">Mannanchery</strong>.
                </p>
              </motion.div>

              {/* Bus Option 4 - From Thiruvalla */}
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-gradient-to-br from-[#ffffff] via-[#fffdfa] to-[#faf5ec] border border-[#d4af37]/35 rounded-2xl p-5 sm:p-7 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-left transition-all"
              >
                <h4 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#2f4f3e] mb-2">
                  From Thiruvalla
                </h4>
                <p className="font-montserrat text-sm sm:text-base text-[#555] leading-relaxed font-light mb-3">
                  <strong className="text-[#b78b3d] font-semibold">By Bus:</strong> Alternatively, board a KSRTC or private bus from Thiruvalla KSRTC Bus Stand heading toward Alappuzha via Changanassery / AC Road.
                </p>
                <div className="bg-[#f5eedf]/60 rounded-xl p-4 border border-[#d4af37]/20 space-y-2">
                  <p className="font-montserrat text-xs sm:text-sm text-[#444] leading-relaxed">
                    <strong className="text-[#b78b3d] font-semibold uppercase tracking-wider block mb-1">
                      Alappuzha to the Venue (Local Bus):
                    </strong>
                    From the Alappuzha KSRTC Bus Stand or nearby Shavakotta Paalam, board any local private or KSRTC bus heading toward Muhamma, Thanneermukkom, or Cherthala (via the local coastal/inner road).
                  </p>
                  <p className="font-montserrat text-xs sm:text-sm text-[#444] leading-relaxed">
                    Inform the conductor to drop you off at the <strong className="font-medium text-[#2f4f3e]">Ambanakulangara Bus Stop</strong>.
                  </p>
                  <p className="font-montserrat text-xs sm:text-sm text-[#8f6b25] font-medium pt-1">
                    ✦ Walk 2–3 minutes from the bus stop to reach the Blue Sapphire Convention Centre.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation CTA Button */}
          <div className="text-center pt-2">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="transit-maps-btn"
              className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#2f4f3e] hover:bg-[#b78b3d] text-white font-montserrat text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-[0_10px_25px_rgba(47,79,62,0.25)] hover:shadow-[0_15px_30px_rgba(183,139,61,0.35)] hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <Navigation className="w-4 h-4 text-[#d4af37]" />
              <span>📍 Open Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
