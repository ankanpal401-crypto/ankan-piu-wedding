import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hand-painted style Bengali Alpona corner (Kalka / Lotus / Rice-paste dots)
 */
export function AlponaCorner({ className = '', position = 'top-left' }) {
  const rotation = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  }[position];

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotation} ${className}`}
    >
      <path
        d="M8 8 C46 8, 60 22, 72 44 C48 36, 36 48, 44 72 C22 60, 8 46, 8 8 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M8 8 C28 8, 40 18, 48 28 M8 8 C8 28, 18 40, 28 48"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 96 C14 68, 32 54, 52 54 M96 12 C68 14, 54 32, 54 52"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2.5 4.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="19" r="3.2" fill="currentColor" />
      <circle cx="34" cy="14" r="1.8" fill="currentColor" />
      <circle cx="14" cy="34" r="1.8" fill="currentColor" />
      <circle cx="56" cy="16" r="2.2" fill="currentColor" opacity="0.85" />
      <circle cx="16" cy="56" r="2.2" fill="currentColor" opacity="0.85" />
      <circle cx="78" cy="20" r="1.8" fill="currentColor" opacity="0.7" />
      <circle cx="20" cy="78" r="1.8" fill="currentColor" opacity="0.7" />
      <path
        d="M36 36 C49 27, 62 36, 55 49 C49 59, 29 50, 36 36 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.06"
      />
    </svg>
  );
}

/**
 * Auspicious Bengali Biye Prajapati (Butterfly) Emblem with gentle wing-flutter animation
 */
export function PrajapatiEmblem({ className = 'w-10 h-8 text-[#D4AF37]' }) {
  return (
    <motion.svg
      viewBox="0 0 64 44"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ scaleX: [1, 0.84, 1], y: [0, -1.5, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M31 22 C23 8, 6 6, 8 19 C9 25, 20 26, 31 24 Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M31 25 C22 26, 12 31, 15 37 C18 41, 27 36, 31 27 Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M33 22 C41 8, 58 6, 56 19 C55 25, 44 26, 33 24 Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M33 25 C42 26, 52 31, 49 37 C46 41, 37 36, 33 27 Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <ellipse cx="32" cy="24" rx="2" ry="9" fill="#8B0016" stroke="currentColor" strokeWidth="1" />
      <path d="M31 15 C28 9, 24 7, 22 9 M33 15 C36 9, 40 7, 42 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </motion.svg>
  );
}

/**
 * Traditional Bengali Mangal Ghat (Sacred Pot with Aam Pata & Coconut)
 */
export function MangalGhat({ className = 'w-12 h-14' }) {
  return (
    <motion.svg
      viewBox="0 0 64 72"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M32 22 C26 12, 16 12, 14 20 C20 22, 26 23, 32 22 Z" fill="#1B5E3A" />
      <path d="M32 22 C38 12, 48 12, 50 20 C44 22, 38 23, 32 22 Z" fill="#1B5E3A" />
      <path d="M32 22 C22 16, 12 20, 12 27 C19 27, 26 25, 32 22 Z" fill="#2E7D4F" />
      <path d="M32 22 C42 16, 52 20, 52 27 C45 27, 38 25, 32 22 Z" fill="#2E7D4F" />
      <ellipse cx="32" cy="21" rx="8" ry="9" fill="#C59B27" stroke="#6E0714" strokeWidth="1.2" />
      <circle cx="32" cy="18" r="2" fill="#A40E26" />
      <path
        d="M22 29 L42 29 L39 34 C46 39, 47 52, 40 60 L24 60 C17 52, 18 39, 25 34 Z"
        fill="#D4AF37"
        stroke="#6E0714"
        strokeWidth="1.4"
      />
      <path d="M21 44 Q32 48 43 44" stroke="#A40E26" strokeWidth="2.5" fill="none" />
      <circle cx="32" cy="52" r="2.8" fill="#A40E26" />
      <rect x="23" y="60" width="18" height="4" rx="1.5" fill="#8B0016" />
    </motion.svg>
  );
}

/**
 * Bengali Biye Crest: Topor/Mukut crown + Shankha Alpona Ring + Monogram
 */
export function WeddingCrest({ monogram = 'A & P', className = '' }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <motion.svg
        viewBox="0 0 180 180"
        className="w-24 h-24 sm:w-32 sm:h-32 text-[#D4AF37]"
        fill="none"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 4" opacity="0.8" />
      </motion.svg>
      <svg viewBox="0 0 180 180" className="absolute inset-0 w-24 h-24 sm:w-32 sm:h-32 text-[#D4AF37]" fill="none">
        <circle cx="90" cy="90" r="72" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="90" cy="90" r="64" stroke="#FFF9EE" strokeWidth="0.9" opacity="0.55" />
        <path
          d="M78 28 L90 7 L102 28 C96 32, 84 32, 78 28 Z"
          fill="#FFF9EE"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="90" cy="18" r="2.2" fill="#A40E26" />
        <path
          d="M90 168 C95 158, 102 154, 90 146 C78 154, 85 158, 90 168 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle cx="18" cy="90" r="3" fill="#FFF9EE" />
        <circle cx="162" cy="90" r="3" fill="#FFF9EE" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-crest text-base sm:text-xl font-bold tracking-wider text-[#FFF9EE] drop-shadow">
          {monogram}
        </span>
      </div>
    </div>
  );
}

export function LotusDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 my-2.5 sm:my-3.5 ${className}`} aria-hidden="true">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ transformOrigin: 'right' }}
        className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-r from-transparent via-[#A40E26]/60 to-[#D4AF37]"
      />
      <PrajapatiEmblem className="w-8 h-6 sm:w-10 sm:h-7 text-[#D4AF37]" />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ transformOrigin: 'left' }}
        className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-l from-transparent via-[#A40E26]/60 to-[#D4AF37]"
      />
    </div>
  );
}

export function BanarasiBorder({ className = '' }) {
  return (
    <div
      className={`w-full h-3 sm:h-4 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="w-full h-full bg-banarasi-paar" />
    </div>
  );
}

/**
 * Genda Phool & Mango Leaf Toran with gentle breeze sway animation
 */
export function MarigoldGarland({ className = '' }) {
  const blossoms = Array.from({ length: 15 });
  return (
    <div
      className={`w-full overflow-hidden flex items-start justify-center gap-1.5 sm:gap-3.5 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {blossoms.map((_, i) => {
        const drop = Math.sin((i / (blossoms.length - 1)) * Math.PI) * 11;
        return (
          <motion.div
            key={i}
            style={{ y: drop, transformOrigin: 'top center' }}
            animate={{ rotate: [-2.5, 2.5, -2.5] }}
            transition={{
              duration: 3.2 + (i % 3) * 0.4,
              delay: i * 0.12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex flex-col items-center shrink-0"
          >
            <div className="w-2 h-2.5 sm:w-2.5 sm:h-3 rounded-b-full bg-[#1B5E3A] opacity-90" />
            <div
              className={`-mt-0.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full shadow-sm ${
                i % 3 === 0
                  ? 'bg-gradient-to-br from-[#FBBF24] to-[#D97706]'
                  : i % 3 === 1
                  ? 'bg-gradient-to-br from-[#FB923C] to-[#C2410C]'
                  : 'bg-gradient-to-br from-[#FFF9EE] to-[#F3E5AB]'
              } ring-1 ring-[#8B0016]/30`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
