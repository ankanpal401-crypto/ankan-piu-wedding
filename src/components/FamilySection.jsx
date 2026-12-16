import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Users, MapPin, ExternalLink, Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { AlponaCorner, BanarasiBorder, LotusDivider } from './AlponaMotifs';

export default function FamilySection({ settings }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const fallback = WEDDING_CONFIG.couple;

  const groom = {
    badge: t('families.groomBadge'),
    name: isBn
      ? settings?.groomBn || fallback.groomBn
      : settings?.groomEn || fallback.groomEn,
    father: isBn
      ? settings?.groomFatherBn || fallback.groomFatherBn
      : settings?.groomFatherEn || fallback.groomFatherEn,
    mother: isBn
      ? settings?.groomMotherBn || fallback.groomMotherBn
      : settings?.groomMotherEn || fallback.groomMotherEn,
    sister: isBn
      ? settings?.groomSisterBn || fallback.groomSisterBn
      : settings?.groomSisterEn || fallback.groomSisterEn,
    address: isBn
      ? settings?.groomAddressBn || fallback.groomAddressBn
      : settings?.groomAddressEn || fallback.groomAddressEn,
    mapQuery: settings?.groomAddressEn || fallback.groomAddressEn,
  };

  const bride = {
    badge: t('families.brideBadge'),
    name: isBn
      ? settings?.brideBn || fallback.brideBn
      : settings?.brideEn || fallback.brideEn,
    father: isBn
      ? settings?.brideFatherBn || fallback.brideFatherBn
      : settings?.brideFatherEn || fallback.brideFatherEn,
    mother: isBn
      ? settings?.brideMotherBn || fallback.brideMotherBn
      : settings?.brideMotherEn || fallback.brideMotherEn,
    sister: null,
    address: isBn
      ? settings?.brideAddressBn || fallback.brideAddressBn
      : settings?.brideAddressEn || fallback.brideAddressEn,
    mapQuery: settings?.brideAddressEn || fallback.brideAddressEn,
  };

  const families = [
    { key: 'groom', data: groom },
    { key: 'bride', data: bride },
  ];

  return (
    <section
      id="families"
      className="relative bg-[#FDF6E7]"
    >
      <BanarasiBorder className="opacity-90" />

      <div className="relative py-10 sm:py-16 bg-alpona-pattern">
        <div className="mx-auto max-w-5xl px-3.5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-xl mx-auto"
          >
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#1B5E3A]">
              {t('families.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#8B0016]">
              {t('families.title')}
            </h2>
            <LotusDivider />
            <p className="font-serif-body text-sm sm:text-base text-[#4D030C]/90 leading-relaxed">
              {t('families.subtitle')}
            </p>
          </motion.div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {families.map(({ key, data }, idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: idx === 0 ? -24 : 24, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden flex flex-col justify-between rounded-2xl sm:rounded-3xl biye-piri-frame bg-[#FFF9EE] p-4 sm:p-6 transition-shadow hover:shadow-xl"
              >
                <AlponaCorner position="top-right" className="absolute top-1.5 right-1.5 w-12 h-12 text-[#A40E26]/20" />
                <AlponaCorner position="bottom-left" className="absolute bottom-1.5 left-1.5 w-12 h-12 text-[#D4AF37]/30" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-silk-texture border border-[#D4AF37] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#FFF6D6]">
                      <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                      {data.badge}
                    </span>
                    <Users className="w-4 h-4 text-[#A40E26]" />
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#8B0016]">
                    {data.name}
                  </h3>

                  <dl className="mt-3.5 space-y-2 border-t border-[#D4AF37]/40 pt-3 text-xs sm:text-sm text-[#3A0910]">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="font-semibold text-[#8B0016] shrink-0">{t('families.fatherLabel')}</dt>
                      <dd className="text-right font-medium">{data.father}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="font-semibold text-[#8B0016] shrink-0">{t('families.motherLabel')}</dt>
                      <dd className="text-right font-medium">{data.mother}</dd>
                    </div>
                    {data.sister && (
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="font-semibold text-[#8B0016] shrink-0">{t('families.sisterLabel')}</dt>
                        <dd className="text-right font-medium">{data.sister}</dd>
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-3 pt-1">
                      <dt className="font-semibold text-[#8B0016] shrink-0 inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#1B5E3A]" />
                        {t('families.addressLabel')}
                      </dt>
                      <dd className="text-right text-[#4D030C]">{data.address}</dd>
                    </div>
                  </dl>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(data.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#8B0016] bg-[#FDF6E7] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#8B0016] hover:bg-[#8B0016] hover:text-[#FFF6D6] transition"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t('families.viewAddressMap')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
