import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EnvelopeScreen } from './components/EnvelopeScreen.tsx';
import { FloatingNav } from './components/FloatingNav.tsx';
import { AudioPlayer } from './components/AudioPlayer.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { InvitationSection } from './components/InvitationSection.tsx';
import { CountdownSection } from './components/CountdownSection.tsx';
import { VenueSection } from './components/VenueSection.tsx';
import { TransitSection } from './components/TransitSection.tsx';
import { FooterSection } from './components/FooterSection.tsx';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f4ec] text-[#2f4f3e] selection:bg-[#d4af37]/20 selection:text-[#2f4f3e]">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <EnvelopeScreen onOpen={() => setIsOpened(true)} />
          </motion.div>
        ) : (
          <motion.main
            key="invitation-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <FloatingNav isOpened={isOpened} />
            <AudioPlayer isOpened={isOpened} />
            <HeroSection />
            <InvitationSection />
            <CountdownSection />
            <VenueSection />
            <TransitSection />
            <FooterSection />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
