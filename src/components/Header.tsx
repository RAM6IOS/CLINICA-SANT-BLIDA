import { useState } from 'react';
import { ArrowLeft, Calendar, Menu, X } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { PageId } from '../types';
import { ClinicImage } from './ClinicImage';

export function Header() {
  const { lang, setLang, t, currentPage, navigate } = useClinic();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'accueil', label: t('nav_home') },
    { id: 'a-propos', label: t('nav_about') },
    { id: 'specialites', label: t('nav_specialties') },
    { id: 'equipe-medicale', label: t('nav_team') },
    { id: 'contact', label: t('nav_contact') },
  ];

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    navigate(page);
  };

  return (
    <header className="bg-light-surface border-b border-light-outline-variant sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNavClick('accueil')}
          className="flex items-center gap-3 shrink-0 text-start cursor-pointer"
        >
          <ClinicImage
            src={CLINIC_IMAGES.logo}
            alt="Logo Clinica Santé Blida"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-light-outline-variant shrink-0 bg-white"
            fallbackLabel="CSB"
          />
          <div className="flex flex-col">
            <span className="font-title text-[16px] font-bold text-light-primary tracking-tight whitespace-nowrap">
              {CLINIC_INFO.brandName}
            </span>
            <span className="font-label text-[12px] font-bold text-light-on-surface-variant whitespace-nowrap hidden sm:block">
              {t('brand_sub')}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-label text-[14px] font-bold py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded border border-light-outline-variant bg-light-surface-container-low p-0.5"
            role="group"
            aria-label="Sélecteur de langue"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`px-2.5 py-1 rounded-sm font-label text-[12px] font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'fr'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1 rounded-sm font-label text-[12px] font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                lang === 'ar'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              العربية
            </button>
          </div>

          {currentPage === 'rendez-vous' ? (
            <button
              type="button"
              onClick={() => handleNavClick('accueil')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              <span>{t('nav_back')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('rendez-vous')}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[14px] font-bold">{t('nav_cta')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-start font-label text-[15px] font-bold py-2.5 px-2 rounded transition-colors cursor-pointer ${
                    isActive
                      ? 'text-light-primary bg-light-secondary-container'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('rendez-vous')}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{t('nav_cta')}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
