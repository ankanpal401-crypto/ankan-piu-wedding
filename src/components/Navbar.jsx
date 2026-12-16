import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Languages, Menu, X, MailOpen } from 'lucide-react';
import { BanarasiBorder } from './AlponaMotifs';

export default function Navbar({ onReplayCard }) {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isBn = i18n.language === 'bn';

  const toggleLanguage = () => {
    i18n.changeLanguage(isBn ? 'en' : 'bn');
  };

  const navLinks = [
    { href: '#home', label: t('nav.home') },
    { href: '#families', label: t('nav.families') },
    { href: '#promise', label: t('nav.promise') },
    { href: '#outing', label: t('nav.outing') },
    { href: '#home-visit', label: t('nav.homeVisit') },
    { href: '#eternal-glance', label: t('nav.eternalGlance') },
    { href: '#journey', label: t('nav.journey') },
    { href: '#ceremonies', label: t('nav.ceremonies') },
    { href: '#rsvp', label: t('nav.rsvp') },
  ];

  return (
    <header className="sticky top-0 z-30 bg-silk-texture text-[#FFF9EE] shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-3 py-2 sm:px-6 sm:py-2.5">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FDF6E7] text-[11px] font-bold text-[#8B0016] shadow-xs group-hover:scale-105 transition">
            {isBn ? 'অ♥পি' : 'A♥P'}
          </span>
          <span className="font-display text-sm sm:text-base font-bold text-[#FFF6D6] tracking-tight">
            {t('brand.couple')}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium text-[#FFF6D6]/90 hover:text-[#D4AF37] transition relative after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplayCard}
            title={t('nav.replayCard')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#5E0410]/80 px-3 py-1 text-xs font-medium text-[#FFF6D6] hover:bg-[#A40E26] transition cursor-pointer"
          >
            <MailOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t('nav.replayCard')}</span>
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language between English and Bengali"
            className="inline-flex items-center gap-1 rounded-full border border-[#FFF9EE]/70 bg-gradient-to-r from-[#C59B27] via-[#E5C158] to-[#C59B27] px-3 py-1 text-xs font-bold text-[#4D030C] shadow-sm hover:brightness-105 transition cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[#4D030C]" />
            <span>{isBn ? 'English' : 'বাংলা'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/60 text-[#FFF6D6] hover:bg-[#5E0410] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Banarasi Saree Temple Border Trim */}
      <BanarasiBorder className="!h-1.5 opacity-85" />

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/30 bg-[#5E0410] px-3 py-2 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#FFF6D6] hover:bg-[#8B0016]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onReplayCard();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-[#D4AF37] hover:bg-[#8B0016] cursor-pointer"
          >
            <MailOpen className="w-3.5 h-3.5" />
            <span>{t('nav.replayCard')}</span>
          </button>
        </div>
      )}
    </header>
  );
}
