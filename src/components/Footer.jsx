import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heart, MailOpen, Database } from 'lucide-react';
import { AlponaCorner, BanarasiBorder, LotusDivider } from './AlponaMotifs';

export default function Footer({ onReplayCard, onOpenManager }) {
  const { t } = useTranslation();

  return (
    <footer className="relative bg-silk-texture text-[#FFF9EE] text-center overflow-hidden">
      <BanarasiBorder />

      <AlponaCorner position="bottom-left" className="hidden sm:block absolute bottom-2 left-2 w-20 h-20 text-[#FFF9EE]/20" />
      <AlponaCorner position="bottom-right" className="hidden sm:block absolute bottom-2 right-2 w-20 h-20 text-[#FFF9EE]/20" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto max-w-2xl py-8 px-4"
      >
        <p className="font-display text-xl sm:text-2xl font-bold text-[#FFF6D6]">
          {t('hero.groom')}{' '}
          <motion.span
            className="inline-block mx-1"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart className="inline w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
          </motion.span>{' '}
          {t('hero.bride')}
        </p>

        <LotusDivider />

        <p className="font-serif-body text-xs sm:text-base text-[#FFF9EE]/90">
          {t('footer.blessing')}
        </p>

        <p className="mt-1.5 text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
          {t('footer.closing')}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onReplayCard}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#4D030C]/80 px-4 py-1.5 text-xs font-medium text-[#FFF6D6] hover:bg-[#8B0016] transition cursor-pointer"
          >
            <MailOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t('footer.replay')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#4D030C]/50 px-3.5 py-1.5 text-xs font-medium text-[#FFF6D6]/85 hover:bg-[#8B0016] transition cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t('footer.manageDb')}</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
