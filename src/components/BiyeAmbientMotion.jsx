import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

const AMBIENT_PETALS = [
  { left: '5%', delay: 0, duration: 11, size: 9, color: '#F59E0B', drift: 22 },
  { left: '16%', delay: 2.5, duration: 13, size: 7, color: '#FFF6D6', drift: -18 },
  { left: '29%', delay: 5.2, duration: 12, size: 8, color: '#FB923C', drift: 26 },
  { left: '44%', delay: 1.4, duration: 14, size: 7, color: '#F59E0B', drift: -20 },
  { left: '58%', delay: 4.1, duration: 11.5, size: 8, color: '#A40E26', drift: 18 },
  { left: '71%', delay: 0.8, duration: 13.5, size: 9, color: '#FB923C', drift: -24 },
  { left: '84%', delay: 3.3, duration: 12.2, size: 7, color: '#FFF6D6', drift: 20 },
  { left: '94%', delay: 6.0, duration: 14.5, size: 8, color: '#F59E0B', drift: -16 },
];

/**
 * Full-page Bangali Biye ambient animations:
 * - Zari scroll progress ribbon at top of viewport
 * - Gentle drifting Genda Phool (marigold), jasmine & sindoor rose petals across the page
 */
export default function BiyeAmbientMotion({ active }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  if (!active) return null;

  return (
    <>
      {/* Zari Gold Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: 'left center' }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-40 h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FFF6D6] to-[#E59400] shadow-[0_0_8px_rgba(212,175,55,0.8)] pointer-events-none"
      />

      {/* Ambient Falling Marigold & Jasmine Petals */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-20 overflow-hidden pointer-events-none select-none"
        >
          {AMBIENT_PETALS.map((petal, i) => (
            <motion.span
              key={i}
              style={{
                left: petal.left,
                width: petal.size,
                height: petal.size,
                backgroundColor: petal.color,
              }}
              initial={{ top: '-5%', opacity: 0, rotate: 0, x: 0 }}
              animate={{
                top: '105%',
                opacity: [0, 0.55, 0.55, 0],
                rotate: [0, 180, 360],
                x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.4],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className={`absolute rounded-tl-full rounded-br-full shadow-2xs ${
                i > 4 ? 'hidden sm:block' : ''
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
