import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_INFO, SPECIALTIES } from '../data/clinicData';

type FilterGroup = 'all' | 'imaging' | 'biology' | 'consult' | 'emergency';

export function SpecialtiesPage() {
  const { lang, t, navigate } = useClinic();
  const [filter, setFilter] = useState<FilterGroup>('all');

  const filteredSpecialties = SPECIALTIES.filter((spec) => {
    if (filter === 'all') return true;
    if (filter === 'imaging') {
      return (
        spec.category === 'Diagnostic' ||
        spec.category === 'Imagerie' ||
        spec.category === 'Explorations'
      );
    }
    if (filter === 'biology') return spec.category === 'Biologie';
    if (filter === 'consult') return spec.category === 'Consultation';
    if (filter === 'emergency') return spec.category === 'Urgences';
    return true;
  });

  const filterButtons: { id: FilterGroup; label: string }[] = [
    { id: 'all', label: t('spec_filter_all') },
    { id: 'imaging', label: t('spec_filter_imaging') },
    { id: 'biology', label: t('spec_filter_biology') },
    { id: 'consult', label: t('spec_filter_consult') },
    { id: 'emergency', label: t('spec_filter_emergency') },
  ];

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 flex flex-col gap-4">
          <span className="font-label text-[12px] font-bold text-light-primary">
            {t('spec_page_count')}
          </span>
          <h1 className="font-headline text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-light-on-surface text-balance">
            {t('spec_page_title')}
          </h1>
          <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant max-w-prose">
            {t('spec_page_lead')}
          </p>

          {/* Interactive Category Filter */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`px-3.5 py-2 rounded font-label text-[13px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredSpecialties.map((spec) => {
            const name = lang === 'ar' ? spec.nameAr : spec.nameFr;
            const category = lang === 'ar' ? spec.categoryAr : spec.category;
            const description = lang === 'ar' ? spec.descriptionAr : spec.descriptionFr;

            if (spec.isEmergency) {
              return (
                <article
                  key={spec.id}
                  id={spec.anchor}
                  className="bg-light-error-container border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[12px] font-bold text-light-on-error-container">
                        {t('spec_direct_contact_only')}
                      </span>
                      <SpecialtyIcon
                        iconKey={spec.iconKey}
                        className="w-5 h-5 text-light-on-error-container"
                      />
                    </div>
                    <h2 className="font-title text-[18px] leading-[26px] font-bold text-light-on-error-container">
                      {name}
                    </h2>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-error-container">
                      {description}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-light-outline-variant">
                    <a
                      href="tel:+21300000000"
                      className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-on-error-container underline"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums" dir="ltr">
                        {CLINIC_INFO.phonePlaceholder} {t('emergency_call_suffix')}
                      </span>
                    </a>
                  </footer>
                </article>
              );
            }

            return (
              <article
                key={spec.id}
                id={spec.anchor}
                className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[12px] font-bold text-light-primary">
                      {category}
                    </span>
                    <SpecialtyIcon
                      iconKey={spec.iconKey}
                      className="w-5 h-5 text-light-primary"
                    />
                  </div>
                  <h2 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                    {name}
                  </h2>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                    {description}
                  </p>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('rendez-vous', { specialty: spec.nameFr })
                    }
                    className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-primary hover:underline cursor-pointer"
                  >
                    <span>{t('request_appointment')}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
