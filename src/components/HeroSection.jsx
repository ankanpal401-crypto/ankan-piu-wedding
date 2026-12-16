import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CalendarHeart, ArrowDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { AlponaCorner, LotusDivider, MarigoldGarland, MangalGhat } from './AlponaMotifs';
import BorBouShowcase from './BorBouShowcase';
import { localizeDigits } from '../utils/formatters';

function getRemainingTime(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection({ settings }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const targetDateISO = settings?.weddingDateISO || WEDDING_CONFIG.weddingDateISO;
  const [countdown, setCountdown] = useState(() => getRemainingTime(targetDateISO));

  useEffect(() => {
    setCountdown(getRemainingTime(targetDateISO));
    const timer = setInterval(() => {
      setCountdown(getRemainingTime(targetDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDateISO]);

  const groomName = isBn
    ? settings?.groomBn || t('hero.groom')
    : settings?.groomEn || t('hero.groom');
  const brideName = isBn
    ? settings?.brideBn || t('hero.bride')
    : settings?.brideEn || t('hero.bride');
  const dateDisplay = isBn
    ? settings?.dateDisplayBn || t('hero.dateDisplay')
    : settings?.dateDisplayEn || t('hero.dateDisplay');

  const countdownUnits = [
    { key: 'days', value: countdown.days, label: t('hero.days') },
    { key: 'hours', value: String(countdown.hours).padStart(2, '0'), label: t('hero.hours') },
    { key: 'minutes', value: String(countdown.minutes).padStart(2, '0'), label: t('hero.minutes') },
    { key: 'seconds', value: String(countdown.seconds).padStart(2, '0'), label: t('hero.seconds') },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8EBD2] via-[#FDF6E7] to-[#FDF6E7] pb-10 sm:pb-16"
    >
      <div className="absolute inset-0 bg-alpona-pattern opacity-80 pointer-events-none" />
      <MarigoldGarland className="relative z-10 pt-0.5" />

      <AlponaCorner position="top-left" className="hidden lg:block absolute top-10 left-5 w-24 h-24 text-[#A40E26]/35" />
      <AlponaCorner position="top-right" className="hidden lg:block absolute top-10 right-5 w-24 h-24 text-[#A40E26]/35" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-4 sm:px-6 sm:pt-7">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A40E26]/40 bg-[#FFF9EE] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#8B0016] shadow-xs">
              <MangalGhat className="w-4 h-5 shrink-0" />
              <span>{t('hero.invocation')}</span>
            </div>

            <p className="mt-3 font-crest text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#1B5E3A] font-bold">
              {t('hero.headline')}
            </p>

            <h1 className="mt-1 font-display text-[26px] sm:text-5xl font-bold text-[#8B0016] leading-tight">
              {groomName}
              <span className="text-[#D4AF37] font-serif-body italic font-normal mx-1.5 sm:mx-2">
                &amp;
              </span>
              {brideName}
            </h1>

            <div className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5E0410]">
              <CalendarHeart className="w-3.5 h-3.5 text-[#A40E26]" />
              <span>{dateDisplay}</span>
            </div>

            <LotusDivider className="lg:justify-start" />

            <p className="font-serif-body text-sm sm:text-lg text-[#4D030C]/90 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {t('hero.quote')}
            </p>

            {/* Biye-r Piri Styled Countdown Boxes */}
            <div className="mt-4 sm:mt-6">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-[#8B0016] mb-2">
                {t('hero.countdownTitle')}
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-[300px] sm:max-w-md mx-auto lg:mx-0">
                {countdownUnits.map((unit, idx) => (
                  <motion.div
                    key={unit.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="rounded-xl sm:rounded-2xl border-2 border-[#A40E26]/70 bg-gradient-to-b from-[#FFF9EE] to-[#F8EBD2] px-1.5 py-2 sm:py-3 text-center shadow-xs ring-1 ring-[#D4AF37]/60 ring-inset"
                  >
                    <motion.div
                      key={String(unit.value)}
                      initial={{ scale: 0.92, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.22 }}
                      className="font-display text-lg sm:text-2xl font-bold text-[#8B0016]"
                    >
                      {localizeDigits(unit.value, i18n.language)}
                    </motion.div>
                    <div className="mt-0.5 text-[10px] sm:text-xs font-semibold text-[#1B5E3A]">
                      {unit.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <motion.a
                href="#ceremonies"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-silk-texture border border-[#D4AF37] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#FFF6D6] shadow-sm hover:brightness-110 transition"
              >
                <span>{t('hero.ctaEvents')}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              </motion.a>
              <motion.a
                href="#rsvp"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1B5E3A]/60 bg-[#FFF9EE] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#1B5E3A] hover:bg-[#1B5E3A] hover:text-[#FFF9EE] transition"
              >
                <span>{t('hero.ctaRsvp')}</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Chhadnatala Arch Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[235px] sm:max-w-[310px]">
              <div className="absolute -inset-2.5 rounded-t-[140px] rounded-b-2xl bg-gradient-to-br from-[#D4AF37]/40 via-[#E59400]/20 to-[#8B0016]/25 blur-lg" />

              <div className="relative rounded-t-[130px] rounded-b-2xl border-2 border-[#D4AF37] bg-silk-texture p-2 shadow-xl">
                <div className="overflow-hidden rounded-t-[122px] rounded-b-xl border-2 border-[#FFF9EE]/75 aspect-[3/4] bg-[#320208]">
                  <BorBouShowcase
                    src="/assets/images/bangali-bor-bou.jpg"
                    alt={`${groomName} & ${brideName}`}
                    isAnimatedArt
                  />
                </div>

                <div className="mt-2 rounded-lg bg-[#4D030C] px-3 py-1.5 text-center border border-[#D4AF37]/60">
                  <p className="font-crest text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#FFF6D6]">
                    {groomName} ♥ {brideName}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
