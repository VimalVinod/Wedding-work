import React from 'react';

/**
 * Botanical Olive/Laurel Sprig (Crisp Vector SVG)
 */
export const BotanicalSprigLeft: React.FC<{ className?: string }> = ({ className = "w-48 h-48 opacity-25" }) => (
  <svg
    viewBox="0 0 200 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M30 280 C60 220 90 140 140 30"
      stroke="#b78b3d"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Leaves along the stem */}
    <path
      d="M140 30 C130 15 110 20 115 38 C120 50 135 45 140 30 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M125 65 C100 50 85 68 98 82 C110 95 125 80 125 65 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M130 75 C155 60 170 80 155 95 C140 108 128 90 130 75 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M105 120 C78 110 65 130 80 145 C95 158 110 138 105 120 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M110 130 C140 120 155 142 138 158 C122 170 108 148 110 130 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M85 180 C55 170 45 195 62 210 C78 222 95 200 85 180 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M90 190 C120 180 132 205 115 220 C98 232 85 210 90 190 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
    <path
      d="M60 240 C35 230 25 255 42 268 C58 278 72 258 60 240 Z"
      fill="#b78b3d"
      fillOpacity="0.4"
      stroke="#b78b3d"
      strokeWidth="1.2"
    />
  </svg>
);

export const BotanicalSprigRight: React.FC<{ className?: string }> = ({ className = "w-48 h-48 opacity-25" }) => (
  <div className={`transform scale-x-[-1] ${className}`} aria-hidden="true">
    <BotanicalSprigLeft className="w-full h-full" />
  </div>
);

/**
 * Ornate Corner Accent for Luxury Cards
 */
export const OrnateCorner: React.FC<{ position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; className?: string }> = ({
  position,
  className = "w-8 h-8 text-[#d4af37]",
}) => {
  const rotationClass = {
    'top-left': '',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${rotationClass} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 38 V 14 C 2 7.37 7.37 2 14 2 H 38"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M6 38 V 16 C 6 10.48 10.48 6 16 6 H 38"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 2"
      />
      <circle cx="14" cy="14" r="2.5" fill="currentColor" />
    </svg>
  );
};

/**
 * Luxury Gold Divider with Star Accent
 */
export const GoldDivider: React.FC<{ className?: string }> = ({ className = "my-6" }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#d4af37] to-[#d4af37]" />
    <span className="text-[#d4af37] text-sm tracking-widest select-none">✦</span>
    <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#d4af37] to-[#d4af37]" />
  </div>
);

/**
 * Islamic 8-Point Geometric Star Accent
 */
export const GeometricStar: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-[#d4af37]" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2L14.8 6.5L20 6.5L18 11.5L22 15.5L16.8 17.5L14.8 22L12 18.5L9.2 22L7.2 17.5L2 15.5L6 11.5L4 6.5L9.2 6.5L12 2Z" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);
