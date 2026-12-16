import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sun, Flame, Sparkles, Calendar, Clock, MapPin, Shirt, ExternalLink } from 'lucide-react';
import { CEREMONIES } from '../data/weddingData';
import { BanarasiBorder, LotusDivider } from './AlponaMotifs';

const ICON_MAP = {
  sun: Sun,
  flame: Flame,
  sparkles: Sparkles,
};

const CEREMONY_THEME = {
  gayeHolud: {
    badgeBg: 'bg-[#E59400] text-[#3A0910]',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-[#3A0910]',
    borderAccent: 'border-t-4 border-t-[#E59400]',
  },
  biye: {
    badgeBg: 'bg-[#8B0016] text-[#FFF6D6]',
    iconBg: 'bg-silk-texture text-[#FFF6D6]',
    borderAccent: 'border-t-4 border-t-[#8B0016]',
  },
  bouBhat: {
    badgeBg: 'bg-[#1B5E3A] text-[#FFF9EE]',
    iconBg: 'bg-gradient-to-br from-[#1B5E3A] to-[#14472B] text-[#FFF9EE]',
    borderAccent: 'border-t-4 border-t-[#1B5E3A]',
  },
};

export default function EventsSection({ dbCeremonies }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const ceremonies =
    Array.isArray(dbCeremonies) && dbCeremonies.length > 0
      ? dbCeremonies
      : CEREMONIES.map((c) => ({
          ...c,
          nameEn: t(`events.items.${c.id}.name`),
          nameBn: t(`events.items.${c.id}.name`),
          tagEn: t(`events.items.${c.id}.bengaliTag`),
          tagBn: t(`events.items.${c.id}.bengaliTag`),
          dateEn: t(`events.items.${c.id}.date`),
          dateBn: t(`events.items.${c.id}.date`),
          timeEn: t(`events.items.${c.id}.time`),
          timeBn: t(`events.items.${c.id}.time`),
          venueEn: t(`events.items.${c.id}.venue`),
          venueBn: t(`events.items.${c.id}.venue`),
          dressEn: t(`events.items.${c.id}.dressCode`),
          dressBn: t(`events.items.${c.id}.dressCode`),
          descriptionEn: t(`events.items.${c.id}.description`),
          descriptionBn: t(`events.items.${c.id}.description`),
        }));

  return (
    <section id="ceremonies" className="relative bg-[#F8EBD2]/65">
      <BanarasiBorder className="opacity-90" />

      <div className="py-10 sm:py-16 bg-alpona-pattern">
        <div className="mx-auto max-w-5xl px-3.5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-xl mx-auto"
          >
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#1B5E3A]">
              {t('events.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#8B0016]">
              {t('events.title')}
            </h2>
            <LotusDivider />
            <p className="font-serif-body text-sm sm:text-base text-[#4D030C]/90 leading-relaxed">
              {t('events.subtitle')}
            </p>
          </motion.div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
            {ceremonies.map((event, index) => {
              const Icon = ICON_MAP[event.icon] || Sparkles;
              const theme = CEREMONY_THEME[event.id] || CEREMONY_THEME.biye;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-col justify-between rounded-2xl sm:rounded-3xl biye-piri-frame ${theme.borderAccent} bg-[#FFF9EE] p-4 sm:p-5 hover:shadow-xl transition-shadow`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4.5, delay: index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${theme.iconBg} shadow-xs`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.badgeBg}`}>
                        {isBn ? event.tagBn : event.tagEn}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-lg sm:text-xl font-bold text-[#8B0016]">
                      {isBn ? event.nameBn : event.nameEn}
                    </h3>

                    <p className="mt-1.5 text-xs sm:text-sm text-[#4D030C]/90 leading-relaxed">
                      {isBn ? event.descriptionBn : event.descriptionEn}
                    </p>

                    <div className="mt-3.5 space-y-2 border-t border-[#D4AF37]/40 pt-3 text-xs sm:text-sm text-[#3A0910]">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#A40E26] shrink-0 mt-0.5" />
                        <span className="font-medium">{isBn ? event.dateBn : event.dateEn}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#A40E26] shrink-0 mt-0.5" />
                        <span>{isBn ? event.timeBn : event.timeEn}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#1B5E3A] shrink-0 mt-0.5" />
                        <span>{isBn ? event.venueBn : event.venueEn}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Shirt className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold">{t('events.dressCodeLabel')}:</strong>{' '}
                          {isBn ? event.dressBn : event.dressEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#8B0016] bg-[#FDF6E7] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#8B0016] hover:bg-[#8B0016] hover:text-[#FFF6D6] transition"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t('events.viewMap')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
