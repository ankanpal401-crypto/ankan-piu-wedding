import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heart, Sparkles, ZoomIn, X } from 'lucide-react';
import { AlponaCorner, BanarasiBorder, LotusDivider } from './AlponaMotifs';

/**
 * Reusable Bangali Biye milestone spotlight section (used for "First Promise" and "First Outing").
 */
export default function MomentSpotlightSection({
  id,
  i18nPrefix,
  imageSrc,
  aspectClass = 'aspect-[4/3]',
  imagePositionClass = 'object-center',
  reverseOnDesktop = false,
  bgClass = 'bg-[#F8EBD2]/55',
}) {
  const { t } = useTranslation();
  const [zoomed, setZoomed] = useState(false);

  const title = t(`${i18nPrefix}.title`);
  const quote = t(`${i18nPrefix}.quote`);

  return (
    <section id={id} className={`relative ${bgClass}`}>
      <BanarasiBorder className="opacity-90" />

      <div className="relative py-10 sm:py-16 bg-alpona-pattern">
        <div className="mx-auto max-w-4xl px-3.5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl biye-piri-frame bg-[#FFF9EE] p-4 sm:p-8"
          >
            <AlponaCorner position="top-left" className="hidden sm:block absolute top-2 left-2 w-14 h-14 text-[#A40E26]/20" />
            <AlponaCorner position="top-right" className="hidden sm:block absolute top-2 right-2 w-14 h-14 text-[#A40E26]/20" />
            <AlponaCorner position="bottom-left" className="hidden sm:block absolute bottom-2 left-2 w-14 h-14 text-[#D4AF37]/30" />
            <AlponaCorner position="bottom-right" className="hidden sm:block absolute bottom-2 right-2 w-14 h-14 text-[#D4AF37]/30" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-5 sm:gap-8 md:grid-cols-12">
              {/* Photo Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`md:col-span-6 flex justify-center ${
                  reverseOnDesktop ? 'md:order-2' : 'md:order-1'
                }`}
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setZoomed(true)}
                  aria-label={title}
                  className={`group relative w-full max-w-[280px] sm:max-w-[360px] overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#320208] shadow-md ${aspectClass} cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B0016]`}
                >
                  <img
                    src={imageSrc}
                    alt={title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${imagePositionClass} transition duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#320208]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[#FFF9EE]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#5E0410]/85 border border-[#D4AF37]/70 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-[#FFF6D6]">
                      <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37] animate-pulse" />
                      {t(`${i18nPrefix}.badge`)}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#5E0410]/85 border border-[#D4AF37]/70 text-[#FFF6D6]">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              </motion.div>

              {/* Story Copy */}
              <motion.div
                initial={{ opacity: 0, x: reverseOnDesktop ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`md:col-span-6 text-center md:text-left ${
                  reverseOnDesktop ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#1B5E3A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {t(`${i18nPrefix}.eyebrow`)}
                </span>

                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#8B0016]">
                  {title}
                </h2>

                <LotusDivider className="md:justify-start" />

                <p className="font-serif-body text-sm sm:text-lg text-[#4D030C]/90 leading-relaxed">
                  {quote}
                </p>

                <p className="mt-3 text-xs sm:text-sm font-medium text-[#8B0016]/85 italic">
                  {t(`${i18nPrefix}.caption`)}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0105]/92 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close photo"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#5E0410] text-[#FFF6D6] hover:bg-[#8B0016] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full flex flex-col items-center text-center"
            >
              <img
                src={imageSrc}
                alt={title}
                className="max-h-[72vh] w-auto rounded-2xl border-2 border-[#D4AF37] object-contain shadow-2xl"
              />
              <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#FFF6D6]">
                {title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#FFF9EE]/85 max-w-md">{quote}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
