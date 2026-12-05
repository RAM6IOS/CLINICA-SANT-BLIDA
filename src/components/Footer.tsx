import { ExternalLink, ShieldCheck } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from './ClinicImage';

export function Footer() {
  const { t, navigate } = useClinic();

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <ClinicImage
              src={CLINIC_IMAGES.logo}
              alt="Clinica Santé Blida"
              className="w-10 h-10 rounded-full object-cover border border-light-outline-variant bg-white"
              fallbackLabel="CSB"
            />
            <span className="font-title text-[16px] font-bold text-light-primary">
              {CLINIC_INFO.brandName}
            </span>
          </div>
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant max-w-prose">
            {t('footer_desc')}
          </p>
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant max-w-prose">
            {t('footer_disclaimer')}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <h3 className="font-label text-[14px] font-bold text-light-on-surface">
            {t('footer_nav')}
          </h3>
          <button
            type="button"
            onClick={() => navigate('accueil')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_home')}
          </button>
          <button
            type="button"
            onClick={() => navigate('a-propos')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_about')}
          </button>
          <button
            type="button"
            onClick={() => navigate('specialites')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_specialties')}
          </button>
          <button
            type="button"
            onClick={() => navigate('equipe-medicale')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_team')}
          </button>
          <button
            type="button"
            onClick={() => navigate('rendez-vous')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_cta')}
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="font-body text-[13px] text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            {t('nav_contact')}
          </button>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <h3 className="font-label text-[14px] font-bold text-light-on-surface">
            {t('footer_contact_admin')}
          </h3>
          <span
            className="font-mono text-[13px] text-light-on-surface-variant tabular-nums"
            dir="ltr"
          >
            {CLINIC_INFO.phonePlaceholder}
          </span>
          <a
            href={CLINIC_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-body text-[13px] text-light-primary hover:underline"
          >
            <span>{t('footer_fb')}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="mt-2 inline-flex items-center gap-1.5 font-label text-[12px] font-bold text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{t('footer_admin')}</span>
          </button>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-4 px-4 md:px-6 max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[13px] text-light-on-surface-variant">
        <span>{t('footer_copy')}</span>
        <span>{t('footer_langs')}</span>
      </div>
    </footer>
  );
}
