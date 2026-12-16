import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Send, HeartHandshake, CheckCircle2, Users } from 'lucide-react';
import { AlponaCorner, BanarasiBorder, LotusDivider } from './AlponaMotifs';

const LOCAL_STORAGE_KEY = 'ankan_piu_rsvps_fallback';
const EVENT_KEYS = ['gayeHolud', 'biye', 'bouBhat'];

export default function RsvpSection({ refreshKey = 0 }) {
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState(['biye', 'bouBhat']);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [blessings, setBlessings] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/rsvp')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.rsvps)) {
          setBlessings(data.rsvps);
        }
      })
      .catch(() => {
        try {
          const cached = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
          if (active && Array.isArray(cached)) setBlessings(cached);
        } catch {
          // ignore
        }
      });
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const toggleEvent = (eventKey) => {
    setSelectedEvents((prev) =>
      prev.includes(eventKey) ? prev.filter((item) => item !== eventKey) : [...prev, eventKey]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(t('rsvp.form.errorName'));
      return;
    }

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      contact: contact.trim(),
      attending,
      guests: attending === 'yes' ? Number(guests) || 1 : 0,
      events: attending === 'yes' ? selectedEvents : [],
      message: message.trim(),
    };

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setBlessings((prev) => [data.rsvp, ...prev]);
      } else {
        throw new Error('Server rejected request');
      }
    } catch {
      const localEntry = {
        ...payload,
        id: `local-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setBlessings((prev) => {
        const next = [localEntry, ...prev];
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setContact('');
      setMessage('');
    }
  };

  return (
    <section id="rsvp" className="relative bg-[#FDF6E7]">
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
              {t('rsvp.eyebrow')}
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#8B0016]">
              {t('rsvp.title')}
            </h2>
            <LotusDivider />
            <p className="font-serif-body text-sm sm:text-base text-[#4D030C]/90 leading-relaxed">
              {t('rsvp.subtitle')}
            </p>
          </motion.div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
            {/* Ashirbaad Patro Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden lg:col-span-7 rounded-2xl sm:rounded-3xl biye-piri-frame bg-[#FFF9EE] p-4 sm:p-6"
            >
              <AlponaCorner position="top-right" className="hidden sm:block absolute top-1.5 right-1.5 w-12 h-12 text-[#A40E26]/15" />

              {submitted && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#1B5E3A]/40 bg-[#1B5E3A]/10 p-3 text-[#1B5E3A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-xs sm:text-sm">{t('rsvp.form.successTitle')}</p>
                    <p className="text-[11px] sm:text-xs opacity-90 mt-0.5">
                      {t('rsvp.form.successDesc')}
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-3 rounded-xl border border-rose-400 bg-rose-50 px-3 py-2 text-xs sm:text-sm text-rose-800">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="relative z-10 space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rsvp-name" className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1">
                      {t('rsvp.form.nameLabel')}
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('rsvp.form.namePlaceholder')}
                      className="w-full rounded-xl border border-[#D4AF37]/70 bg-[#FDF6E7] px-3 py-2 text-xs sm:text-sm text-[#3A0910] placeholder:text-[#8B0016]/40 focus:border-[#8B0016] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rsvp-contact" className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1">
                      {t('rsvp.form.contactLabel')}
                    </label>
                    <input
                      id="rsvp-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t('rsvp.form.contactPlaceholder')}
                      className="w-full rounded-xl border border-[#D4AF37]/70 bg-[#FDF6E7] px-3 py-2 text-xs sm:text-sm text-[#3A0910] placeholder:text-[#8B0016]/40 focus:border-[#8B0016] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1.5">
                    {t('rsvp.form.attendingLabel')}
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                        attending === 'yes'
                          ? 'border-[#8B0016] bg-silk-texture text-[#FFF6D6] shadow-xs'
                          : 'border-[#D4AF37]/70 bg-[#FDF6E7] text-[#5E0410] hover:bg-[#F8EBD2]'
                      }`}
                    >
                      {t('rsvp.form.attendingYes')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                        attending === 'no'
                          ? 'border-[#8B0016] bg-silk-texture text-[#FFF6D6] shadow-xs'
                          : 'border-[#D4AF37]/70 bg-[#FDF6E7] text-[#5E0410] hover:bg-[#F8EBD2]'
                      }`}
                    >
                      {t('rsvp.form.attendingNo')}
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label htmlFor="rsvp-guests" className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1">
                        {t('rsvp.form.guestsLabel')}
                      </label>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={15}
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-xl border border-[#D4AF37]/70 bg-[#FDF6E7] px-3 py-2 text-xs sm:text-sm text-[#3A0910] focus:border-[#8B0016] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <span className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1">
                        {t('rsvp.form.eventsLabel')}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {EVENT_KEYS.map((key) => {
                          const checked = selectedEvents.includes(key);
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => toggleEvent(key)}
                              className={`rounded-full border px-3 py-1 text-[11px] sm:text-xs font-medium transition cursor-pointer ${
                                checked
                                  ? 'border-[#8B0016] bg-[#8B0016]/12 text-[#8B0016] font-semibold'
                                  : 'border-[#D4AF37]/60 bg-[#FDF6E7] text-[#5E0410]/80'
                              }`}
                            >
                              {t(`events.items.${key}.name`).split('(')[0].trim()}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="rsvp-message" className="block text-xs sm:text-sm font-semibold text-[#8B0016] mb-1">
                    {t('rsvp.form.messageLabel')}
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('rsvp.form.messagePlaceholder')}
                    className="w-full rounded-xl border border-[#D4AF37]/70 bg-[#FDF6E7] px-3 py-2 text-xs sm:text-sm text-[#3A0910] placeholder:text-[#8B0016]/40 focus:border-[#8B0016] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-silk-texture border border-[#D4AF37] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFF6D6] shadow-sm hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{submitting ? t('rsvp.form.submitting') : t('rsvp.form.submit')}</span>
                </button>
              </form>
            </motion.div>

            {/* Wall of Blessings */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-5 rounded-2xl sm:rounded-3xl biye-piri-frame bg-[#FFF9EE] p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/40 pb-2.5">
                <HeartHandshake className="w-4 h-4 text-[#8B0016]" />
                <h3 className="font-display text-base sm:text-lg font-bold text-[#8B0016]">
                  {t('rsvp.wall.title')}
                </h3>
              </div>

              <div className="mt-3 space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {blessings.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#4D030C]/75 py-4 text-center">{t('rsvp.wall.empty')}</p>
                ) : (
                  blessings.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                      className="rounded-xl border border-[#D4AF37]/50 bg-[#FDF6E7] p-3 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-xs sm:text-sm text-[#8B0016]">{item.name}</span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            item.attending === 'yes'
                              ? 'bg-[#1B5E3A]/12 text-[#1B5E3A] border border-[#1B5E3A]/30'
                              : 'bg-[#E59400]/15 text-[#8B0016] border border-[#E59400]/40'
                          }`}
                        >
                          {item.attending === 'yes' ? (
                            <>
                              <Users className="w-2.5 h-2.5" />
                              {t('rsvp.wall.guestCount', { count: item.guests || 1 })}
                            </>
                          ) : (
                            t('rsvp.wall.blessingBadge')
                          )}
                        </span>
                      </div>
                      {item.message && (
                        <p className="mt-1.5 font-serif-body text-xs sm:text-sm text-[#4D030C]/90 leading-relaxed">
                          “{item.message}”
                        </p>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
