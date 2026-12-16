import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles, Volume2, Languages } from 'lucide-react';
import { AlponaCorner, WeddingCrest, LotusDivider, MangalGhat, PrajapatiEmblem } from './AlponaMotifs';

export default function InvitationCard({ isOpen, onOpen }) {
  const { t, i18n } = useTranslation();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false);
    }
  }, [isOpen]);

  const toggleLanguage = (e) => {
    e.stopPropagation();
    i18n.changeLanguage(i18n.language === 'bn' ? 'en' : 'bn');
  };

  const handleTapToOpen = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="invitation-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#320208] p-4 sm:p-6 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.22),transparent_65%)] pointer-events-none" />

          {/* Language Toggle on Cover */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#5E0410]/90 px-3 py-1 text-xs font-medium text-[#FFF6D6] backdrop-blur-md transition hover:bg-[#8B0016] cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t('nav.langSwitchLabel')}</span>
          </button>

          {/* Compact Bangali Biye Nimontron Card */}
          <div
            onClick={handleTapToOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTapToOpen();
              }
            }}
            aria-label={t('card.tapPrompt')}
            className="relative w-full max-w-[335px] sm:max-w-md min-h-[445px] sm:min-h-[530px] max-h-[84vh] perspective-1500 cursor-pointer group focus:outline-none"
          >
            {/* Inner Tussar Parchment Reveal */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0.7 }}
              animate={isOpening ? { scale: 1.03, opacity: 1 } : { scale: 0.95, opacity: 0.85 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-1.5 rounded-2xl bg-[#FDF6E7] biye-piri-frame flex flex-col items-center justify-center p-5 text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-alpona-pattern opacity-70 pointer-events-none" />
              <AlponaCorner position="top-left" className="absolute top-2 left-2 w-12 h-12 sm:w-16 sm:h-16 text-[#A40E26]/50" />
              <AlponaCorner position="top-right" className="absolute top-2 right-2 w-12 h-12 sm:w-16 sm:h-16 text-[#A40E26]/50" />
              <AlponaCorner position="bottom-left" className="absolute bottom-2 left-2 w-12 h-12 sm:w-16 sm:h-16 text-[#A40E26]/50" />
              <AlponaCorner position="bottom-right" className="absolute bottom-2 right-2 w-12 h-12 sm:w-16 sm:h-16 text-[#A40E26]/50" />
              <MangalGhat className="w-9 h-10 mb-1" />
              <p className="font-crest text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#8B0016]">
                {t('card.inviteHeader')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#8B0016] mt-1.5">
                {t('card.groom')} &amp; {t('card.bride')}
              </h2>
              <LotusDivider />
              <p className="font-serif-body text-sm sm:text-base text-[#5E0410] max-w-xs">
                {t('card.tagline')}
              </p>
            </motion.div>

            {/* Left Gatefold — Benarasi Sindoor Crimson with Rice-Paste White & Zari Gold Alpona */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={isOpening ? { rotateY: -115, opacity: 0.15 } : { rotateY: 0, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-y-0 left-0 w-1/2 rounded-l-2xl bg-silk-texture border-y-2 border-l-2 border-[#D4AF37] shadow-[10px_0_30px_rgba(0,0,0,0.5)] overflow-hidden backface-hidden z-10"
            >
              <div className="absolute inset-1.5 border border-[#FFF9EE]/45 rounded-l-xl pointer-events-none" />
              <AlponaCorner position="top-left" className="absolute top-2.5 left-2.5 w-14 h-14 sm:w-20 sm:h-20 text-[#FFF9EE]/75" />
              <AlponaCorner position="bottom-left" className="absolute bottom-2.5 left-2.5 w-14 h-14 sm:w-20 sm:h-20 text-[#FFF9EE]/75" />
              <div className="absolute inset-y-4 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-90" />
            </motion.div>

            {/* Right Gatefold */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={isOpening ? { rotateY: 115, opacity: 0.15 } : { rotateY: 0, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: 'right center' }}
              className="absolute inset-y-0 right-0 w-1/2 rounded-r-2xl bg-silk-texture border-y-2 border-r-2 border-[#D4AF37] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] overflow-hidden backface-hidden z-10"
            >
              <div className="absolute inset-1.5 border border-[#FFF9EE]/45 rounded-r-xl pointer-events-none" />
              <AlponaCorner position="top-right" className="absolute top-2.5 right-2.5 w-14 h-14 sm:w-20 sm:h-20 text-[#FFF9EE]/75" />
              <AlponaCorner position="bottom-right" className="absolute bottom-2.5 right-2.5 w-14 h-14 sm:w-20 sm:h-20 text-[#FFF9EE]/75" />
              <div className="absolute inset-y-4 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-90" />
            </motion.div>

            {/* Front Invitation Overlay */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={
                isOpening
                  ? { opacity: 0, scale: 1.08, y: -12 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="relative z-20 flex h-full min-h-[445px] sm:min-h-[530px] w-full flex-col items-center justify-between py-5 sm:py-7 px-4 sm:px-6 text-center pointer-events-none"
            >
              <div className="space-y-1 flex flex-col items-center">
                <PrajapatiEmblem className="w-8 h-6 text-[#F7E39C]" />
                <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#FFF6D6]/95 font-medium">
                  {t('card.auspicious')}
                </p>
                <p className="text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#D4AF37] font-semibold">
                  {t('card.inviteHeader')}
                </p>
              </div>

              <div className="flex flex-col items-center my-1">
                <WeddingCrest monogram={t('brand.monogram')} className="mb-1.5" />

                <p className="text-[10px] sm:text-xs text-[#FFF6D6]/85 tracking-widest uppercase mb-1">
                  {t('card.subHeader')}
                </p>

                <h1 className="font-display text-2xl sm:text-4xl font-bold gold-shimmer-text leading-tight">
                  {t('card.groom')}
                </h1>
                <p className="text-[10px] sm:text-[11px] text-[#FFF6D6]/80">
                  {t('card.groomParents')}
                </p>
                <span className="font-serif-body italic text-base sm:text-xl text-[#F59E0B] my-0.5">
                  {t('card.and')}
                </span>
                <h1 className="font-display text-2xl sm:text-4xl font-bold gold-shimmer-text leading-tight">
                  {t('card.bride')}
                </h1>
                <p className="text-[10px] sm:text-[11px] text-[#FFF6D6]/80">
                  {t('card.brideParents')}
                </p>

                <p className="mt-2 max-w-[240px] sm:max-w-xs text-[11px] sm:text-xs text-[#FFF9EE]/85 leading-relaxed">
                  {t('card.tagline')}
                </p>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative flex items-center justify-center"
                >
                  <div className="absolute -inset-1.5 rounded-full bg-[#D4AF37]/30 blur-md" />
                  <div className="relative flex items-center gap-1.5 rounded-full border-2 border-[#FFF9EE] bg-gradient-to-r from-[#C59B27] via-[#F3D878] to-[#C59B27] px-4 py-2 sm:px-6 sm:py-2 text-[#4D030C] font-bold text-xs sm:text-sm shadow-[0_6px_20px_rgba(212,175,55,0.45)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t('card.tapPrompt')}</span>
                  </div>
                </motion.div>

                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#FFF6D6]/85">
                  <Volume2 className="w-3 h-3 text-[#D4AF37]" />
                  <span>{t('card.tapSub')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
