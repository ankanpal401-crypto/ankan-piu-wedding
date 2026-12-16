import React from 'react';
import { motion } from 'framer-motion';

const PETALS = [
  { left: '12%', delay: 0, duration: 5.5, color: '#F59E0B', size: 7 },
  { left: '28%', delay: 1.4, duration: 6.2, color: '#FB923C', size: 6 },
  { left: '52%', delay: 0.7, duration: 5.8, color: '#FFF6D6', size: 6 },
  { left: '72%', delay: 2.1, duration: 6.5, color: '#F59E0B', size: 7 },
  { left: '86%', delay: 0.9, duration: 5.2, color: '#E11D48', size: 5 },
];

const SPARKLES = [
  { top: '14%', left: '18%', delay: 0.2 },
  { top: '20%', right: '16%', delay: 1.0 },
  { top: '42%', left: '10%', delay: 1.6 },
  { top: '48%', right: '11%', delay: 0.6 },
];

export default function BorBouShowcase({
  src = '/assets/images/bangali-bor-bou.jpg',
  alt = 'Bangali Bor & Bou',
  isAnimatedArt = true,
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#320208]">
      {/* Animated Couple Image (subtle living motion for Bor & Bou art) */}
      <motion.img
        key={src}
        src={src}
        alt={alt}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={
          isAnimatedArt
            ? {
                opacity: 1,
                scale: [1, 1.025, 1],
                y: [0, -3, 0],
              }
            : {
                opacity: 1,
                scale: 1.08,
                y: 0,
              }
        }
        transition={
          isAnimatedArt
            ? {
                opacity: { duration: 0.5 },
                scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              }
            : { duration: 0.5 }
        }
        className={`h-full w-full object-cover ${
          isAnimatedArt ? 'object-center' : 'object-top origin-top'
        }`}
      />

      {/* Warm Chhadnatala Golden Shimmer */}
      {isAnimatedArt && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,246,214,0.35),transparent_65%)]"
        />
      )}

      {/* Drifting Genda Phool & Jasmine Petals */}
      {isAnimatedArt &&
        PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
              backgroundColor: petal.color,
            }}
            initial={{ top: '-8%', opacity: 0, rotate: 0 }}
            animate={{
              top: '108%',
              opacity: [0, 0.9, 0.9, 0],
              rotate: [0, 140, 280],
              x: [0, idx % 2 === 0 ? 10 : -10, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="pointer-events-none absolute rounded-tl-full rounded-br-full shadow-xs"
          />
        ))}

      {/* Twinkling Mandap Sparkles */}
      {isAnimatedArt &&
        SPARKLES.map((sp, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            style={{ top: sp.top, left: sp.left, right: sp.right }}
            animate={{ scale: [0.4, 1.2, 0.4], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2.6, delay: sp.delay, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#FFF6D6] shadow-[0_0_8px_#F7E39C]"
          />
        ))}
    </div>
  );
}
