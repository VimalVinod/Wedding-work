import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, BellRing } from 'lucide-react';
import { TimeLeft } from '../types.ts';

export const CountdownSection: React.FC = () => {
  const targetDate = new Date('August 23, 2026 11:30:00 GMT+0530').getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Google Calendar link for guests
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'Amina Subair & Shahul Hameed Wedding Ceremony'
  )}&dates=20260823T060000Z/20260823T063000Z&details=${encodeURIComponent(
    'Wedding Ceremony of Amina Subair & Shahul Hameed at Blue Sapphire Convention Centre, Ambanakulangara, Alappuzha, Kerala.'
  )}&location=${encodeURIComponent('Blue Sapphire Convention Centre, Ambanakulangara, Alappuzha, Kerala')}`;

  return (
    <section
      id="countdown"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#f8f4ec] overflow-hidden"
    >
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white border border-[#d4af37]/40 rounded-3xl p-8 sm:p-14 md:p-18 text-center shadow-[0_25px_70px_rgba(0,0,0,0.06)] overflow-hidden"
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#d4af37]/10 to-transparent pointer-events-none rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#d4af37]/10 to-transparent pointer-events-none rounded-bl-3xl" />

          {/* Section Title */}
          <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-medium text-[#2f4f3e] tracking-tight">
            The Celebration Begins In
          </h2>

          {/* Gold Line */}
          <div className="w-28 sm:w-40 h-[2px] bg-[#d4af37] mx-auto my-5 sm:my-6 rounded-full" aria-hidden="true" />

          {/* Date & Time display */}
          <div className="font-montserrat text-lg sm:text-2xl text-[#555] leading-relaxed font-light mb-8 sm:mb-12">
            <p className="font-medium text-[#333]">Sunday, 23 August 2026</p>
            <p className="text-[#b78b3d] font-normal text-base sm:text-xl mt-1">11:30 AM - 12:00 Noon</p>
          </div>

          {/* Timer Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 max-w-2xl mx-auto my-4 sm:my-8">
            <TimeCard value={timeLeft.days} label="Days" />
            <TimeCard value={timeLeft.hours} label="Hours" />
            <TimeCard value={timeLeft.minutes} label="Minutes" />
            <TimeCard value={timeLeft.seconds} label="Seconds" isSeconds />
          </div>

          {/* Add to Calendar Shortcut */}
          <div className="mt-8 sm:mt-10 flex justify-center">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="add-to-calendar-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f8f4ec] hover:bg-[#efe6d5] text-[#2f4f3e] border border-[#d4af37]/50 font-montserrat text-xs sm:text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <Calendar className="w-4 h-4 text-[#b78b3d]" />
              <span>Save The Date to Calendar</span>
            </a>
          </div>

          {/* Emotional Quote */}
          <p className="font-script text-2xl sm:text-4xl text-[#2f4f3e] mt-10 sm:mt-14 max-w-xl mx-auto leading-relaxed">
            &ldquo;Together with our families, we begin a beautiful journey&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const TimeCard: React.FC<{ value: number; label: string; isSeconds?: boolean }> = ({
  value,
  label,
  isSeconds = false,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -2 }}
      className={`relative bg-gradient-to-br from-[#ffffff] via-[#faf5ec] to-[#f5edd9] border border-[#d4af37]/40 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.04)] transition-all ${
        isSeconds ? 'ring-1 ring-[#d4af37]/30' : ''
      }`}
    >
      <span className="font-cormorant text-4xl sm:text-6xl font-semibold text-[#b78b3d] leading-none tabular-nums">
        {String(value || 0).padStart(2, '0')}
      </span>
      <span className="font-montserrat text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#666] uppercase mt-2.5 select-none">
        {label}
      </span>
    </motion.div>
  );
};
