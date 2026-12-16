import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heart, X, ChevronLeft, ChevronRight, ZoomIn, Calendar } from 'lucide-react';
import { DEFAULT_JOURNEY_YEARS } from '../data/weddingData';
import { AlponaCorner, BanarasiBorder, LotusDivider } from './AlponaMotifs';
import { localizeDigits } from '../utils/formatters';

export default function JourneyGallery({ dbChapters }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [selectedYear, setSelectedYear] = useState('all');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const chapters = useMemo(() => {
    if (Array.isArray(dbChapters) && dbChapters.length > 0) {
      return dbChapters;
    }
    return DEFAULT_JOURNEY_YEARS.map((ch) => ({
      year: ch.year,
      titleEn: t(`journey.chapters.${ch.year}.title`),
      titleBn: t(`journey.chapters.${ch.year}.title`),
      dateLabelEn: ch.dateLabelEn,
      dateLabelBn: ch.dateLabelBn,
      captionEn: t(`journey.chapters.${ch.year}.caption`),
      captionBn: t(`journey.chapters.${ch.year}.caption`),
      photos: ch.photos,
    }));
  }, [dbChapters, t]);

  const visibleChapters = useMemo(() => {
    if (selectedYear === 'all') return chapters;
    return chapters.filter((c) => c.year === selectedYear);
  }, [chapters, selectedYear]);

  const flatPhotos = useMemo(() => {
    return visibleChapters.flatMap((chapter) => {
      const title = isBn
        ? chapter.titleBn || t(`journey.chapters.${chapter.year}.title`)
        : chapter.titleEn || t(`journey.chapters.${chapter.year}.title`);
      const caption = isBn
        ? chapter.captionBn || t(`journey.chapters.${chapter.year}.caption`)
        : chapter.captionEn || t(`journey.chapters.${chapter.year}.caption`);
      const dateLabel = isBn ? chapter.dateLabelBn : chapter.dateLabelEn;

      return (chapter.photos || []).map((photo) => ({
        ...photo,
        chapterTitle: title,
        chapterCaption: (isBn ? photo.captionBn : photo.captionEn) || caption,
        dateLabel,
      }));
    });
  }, [visibleChapters, t, isBn]);

  const currentLightboxIndex = lightboxPhoto
    ? flatPhotos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  const navigateLightbox = (dir) => {
    if (flatPhotos.length === 0 || currentLightboxIndex === -1) return;
    const nextIdx = (currentLightboxIndex + dir + flatPhotos.length) % flatPhotos.length;
    setLightboxPhoto(flatPhotos[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto, currentLightboxIndex, flatPhotos]);

  const yearTabs = ['all', ...chapters.map((c) => c.year)];

  return (
    <section id="journey" className="relative bg-[#FDF6E7]">
      <BanarasiBorder className="opacity-90" />

      <div className="py-10 sm:py-16 bg-gradient-to-b from-[#F8EBD2]/45 via-[#FDF6E7] to-[#FDF6E7]">
        <div className="mx-auto max-w-5xl px-3.5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-xl mx-auto"
          >
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#1B5E3A]">
              {t('journey.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#8B0016]">
              {t('journey.title')}
            </h2>
            <LotusDivider />
            <p className="font-serif-body text-sm sm:text-base text-[#4D030C]/90 leading-relaxed">
              {t('journey.subtitle')}
            </p>
          </motion.div>

          {/* Compact Year Filter Tabs */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {yearTabs.map((tab) => {
              const active = selectedYear === tab;
              const label =
                tab === 'all' ? t('journey.filterAll') : localizeDigits(tab, i18n.language);
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedYear(tab)}
                  className={`rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-silk-texture text-[#FFF6D6] shadow-sm ring-2 ring-[#D4AF37]'
                      : 'border border-[#A40E26]/40 bg-[#FFF9EE] text-[#8B0016] hover:bg-[#F8EBD2]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Chronological Timeline */}
          <div className="relative mt-8 sm:mt-12">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{ transformOrigin: 'top center' }}
              className="absolute left-3.5 sm:left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#A40E26] via-[#D4AF37] to-transparent"
              aria-hidden="true"
            />

            <div className="space-y-6 sm:space-y-10">
              {visibleChapters.map((chapter, idx) => {
                const dateLabel = isBn ? chapter.dateLabelBn : chapter.dateLabelEn;
                const chapterTitle = isBn ? chapter.titleBn : chapter.titleEn;
                const chapterCaption = isBn ? chapter.captionBn : chapter.captionEn;
                const photoList = chapter.photos || [];

                return (
                  <motion.article
                    key={chapter.year}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="relative pl-9 sm:pl-16"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{ duration: 2.6, delay: idx * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-0 sm:left-1.5 top-0 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#8B0016] shadow-sm"
                    >
                      <Heart className="w-3.5 h-3.5 fill-[#FFF9EE] text-[#FFF9EE]" />
                    </motion.div>

                    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl biye-piri-frame bg-[#FFF9EE] p-3.5 sm:p-6">
                      <AlponaCorner position="top-right" className="hidden sm:block absolute top-1.5 right-1.5 w-14 h-14 text-[#A40E26]/15" />

                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex items-center gap-2">
                          <span className="inline-block rounded-full bg-silk-texture border border-[#D4AF37] px-2.5 py-0.5 font-display text-xs sm:text-sm font-bold text-[#FFF6D6]">
                            {localizeDigits(chapter.year, i18n.language)}
                          </span>
                          <h3 className="font-display text-base sm:text-xl font-bold text-[#8B0016]">
                            {chapterTitle}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#1B5E3A]">
                          <Calendar className="w-3 h-3 text-[#A40E26]" />
                          {dateLabel}
                        </span>
                      </div>

                      <p className="mt-2 font-serif-body text-xs sm:text-base text-[#4D030C]/90 leading-relaxed max-w-2xl">
                        {chapterCaption}
                      </p>

                      <div
                        className={`mt-3.5 grid gap-3 ${
                          photoList.length === 1
                            ? 'grid-cols-1 max-w-[230px] sm:max-w-[280px]'
                            : photoList.length === 2
                            ? 'grid-cols-2 max-w-md sm:max-w-xl'
                            : 'grid-cols-2 sm:grid-cols-3'
                        }`}
                      >
                        {photoList.map((photo) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                ...photo,
                                chapterTitle,
                                chapterCaption:
                                  (isBn ? photo.captionBn : photo.captionEn) || chapterCaption,
                                dateLabel,
                              })
                            }
                            aria-label={`${t('journey.openLightbox')} — ${chapter.year}`}
                            className="group relative overflow-hidden rounded-xl sm:rounded-2xl border-2 border-[#D4AF37] bg-[#320208] shadow-sm aspect-[4/5] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B0016]"
                          >
                            <img
                              src={photo.src}
                              alt={`${t('brand.couple')} — ${chapter.year}`}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#320208]/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition" />
                            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[#FFF9EE]">
                              <span className="text-[11px] font-semibold tracking-wide text-[#FFF6D6] truncate">
                                {(isBn ? photo.captionBn : photo.captionEn) ||
                                  localizeDigits(chapter.year, i18n.language)}
                              </span>
                              <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-[#5E0410]/85 border border-[#D4AF37]/70 text-[#FFF6D6]">
                                <ZoomIn className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0105]/92 p-3 sm:p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#5E0410] text-[#FFF6D6] hover:bg-[#8B0016] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {flatPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-6 z-10 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#5E0410]/90 text-[#FFF6D6] hover:bg-[#8B0016] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-6 z-10 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#5E0410]/90 text-[#FFF6D6] hover:bg-[#8B0016] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[88vh] flex flex-col items-center"
            >
              <img
                src={lightboxPhoto.src}
                alt={`${lightboxPhoto.chapterTitle} (${lightboxPhoto.year})`}
                className="max-h-[68vh] w-auto rounded-2xl border-2 border-[#D4AF37] object-contain shadow-2xl"
              />
              <div className="mt-3 text-center text-[#FFF9EE] max-w-md px-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37] font-semibold">
                  {localizeDigits(lightboxPhoto.year, i18n.language)} • {lightboxPhoto.dateLabel}
                </p>
                <h4 className="font-display text-base sm:text-lg font-bold text-[#FFF6D6] mt-0.5">
                  {lightboxPhoto.chapterTitle}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#FFF9EE]/85">
                  {lightboxPhoto.chapterCaption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
