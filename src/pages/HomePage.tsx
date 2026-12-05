import { ArrowRight, Calendar, MapPin, Phone, Siren, User } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_IMAGES, CLINIC_INFO, SPECIALTIES } from '../data/clinicData';

export function HomePage() {
  const { lang, t, navigate, doctors } = useClinic();

  const previewDoctors = doctors.slice(0, 3);

  const diagnosticPoles = [
    {
      image: CLINIC_IMAGES.imaging,
      alt:
        lang === 'ar'
          ? 'قاعة السكانير والأشعة'
          : 'Salle de Scanner TDM et radiologie',
      category: t('diag_card_1_cat'),
      title: t('diag_card_1_title'),
      description: t('diag_card_1_desc'),
      specialty: 'Scanner (TDM)',
    },
    {
      image: CLINIC_IMAGES.ultrasound,
      alt:
        lang === 'ar'
          ? 'قاعة الإيكوغرافيا والدوبلر'
          : "Salle d'échographie et Doppler",
      category: t('diag_card_2_cat'),
      title: t('diag_card_2_title'),
      description: t('diag_card_2_desc'),
      specialty: 'Échographie et Doppler',
    },
    {
      image: CLINIC_IMAGES.lab,
      alt:
        lang === 'ar'
          ? 'مخبر التحاليل الطبية'
          : "Laboratoire d'analyses médicales",
      category: t('diag_card_3_cat'),
      title: t('diag_card_3_title'),
      description: t('diag_card_3_desc'),
      specialty: 'Analyses médicales',
    },
  ];

  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-2 self-start text-[12px] font-bold text-light-on-secondary-container bg-light-secondary-container px-3 py-1.5 rounded">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('hero_badge')}</span>
            </div>

            <h1 className="font-headline text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-light-on-surface text-balance">
              {t('hero_title')}
            </h1>

            <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant max-w-prose">
              {t('hero_subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('rendez-vous')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-label text-[14px] font-bold whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{t('hero_cta_primary')}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('specialites')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low transition-colors duration-150 font-label text-[14px] font-bold whitespace-nowrap cursor-pointer"
              >
                <span>{t('hero_cta_secondary')}</span>
              </button>
            </div>

            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
              {t('hero_note')}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] md:min-h-[380px] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.hero}
                alt={
                  lang === 'ar'
                    ? 'استقبال وفضاء التشخيص في كلينيكا سانتي البليدة'
                    : 'Accueil et espace de diagnostic de Clinica Santé Blida'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Access to Verified Medical Specialties */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
                {t('spec_heading')}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
                {t('spec_sub')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('specialites')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-primary hover:underline shrink-0 cursor-pointer"
            >
              <span>{t('spec_all')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch">
            {SPECIALTIES.map((spec) => {
              const title = lang === 'ar' ? spec.nameAr : spec.nameFr;
              if (spec.isEmergency) {
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('urgences');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-light-error-container border border-light-outline-variant rounded-md p-4 flex items-center gap-3 hover:opacity-90 transition-opacity duration-150 text-start cursor-pointer"
                  >
                    <SpecialtyIcon
                      iconKey={spec.iconKey}
                      className="w-5 h-5 text-light-on-error-container shrink-0"
                    />
                    <span className="font-title text-[16px] font-bold text-light-on-error-container">
                      {title}
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => navigate('specialites', { anchor: spec.anchor })}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-4 flex items-center gap-3 hover:border-light-primary transition-colors duration-150 text-start cursor-pointer"
                >
                  <SpecialtyIcon
                    iconKey={spec.iconKey}
                    className="w-5 h-5 text-light-primary shrink-0"
                  />
                  <span className="font-title text-[16px] font-bold text-light-on-surface">
                    {title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Diagnostic Services */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
              {t('diag_heading')}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
              {t('diag_sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {diagnosticPoles.map((pole) => (
              <article
                key={pole.specialty}
                className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <ClinicImage
                    src={pole.image}
                    alt={pole.alt}
                    className="w-full h-48 object-cover border-b border-light-outline-variant"
                  />
                  <div className="p-6 flex flex-col gap-3">
                    <span className="font-label text-[12px] font-bold text-light-primary">
                      {pole.category}
                    </span>
                    <h3 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                      {pole.title}
                    </h3>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {pole.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('rendez-vous', { specialty: pole.specialty })
                    }
                    className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-primary hover:underline cursor-pointer"
                  >
                    <span>{t('request_appointment')}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Medical Team Preview */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-bold text-light-primary">
                {t('team_badge')}
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
                {t('team_heading')}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
                {t('team_sub')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('equipe-medicale')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-primary hover:underline shrink-0 cursor-pointer"
            >
              <span>{t('team_see_all')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {previewDoctors.map((doc) => {
              const docSpecialty = lang === 'ar' ? doc.specialtyAr : doc.specialtyFr;
              return (
                <article
                  key={doc.id}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                        <User className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-title text-[18px] leading-[24px] font-bold text-light-on-surface">
                          {doc.name}
                        </h3>
                        <p className="font-body text-[13px] text-light-primary">
                          {docSpecialty}
                        </p>
                      </div>
                    </header>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {lang === 'ar' ? doc.scheduleAr : doc.scheduleFr}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
                      {t('team_on_request')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('rendez-vous', {
                          specialty:
                            doc.specialtyFr === 'Radiologie & Scanner (TDM)'
                              ? 'Scanner (TDM)'
                              : doc.specialtyFr,
                          doctor: `${doc.name} — ${doc.specialtyFr}`,
                        })
                      }
                      className="font-label text-[14px] font-bold text-light-primary hover:underline cursor-pointer"
                    >
                      {t('request_rdv_short')}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Emergency Contact Section */}
      <section id="urgences" className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12">
          <div className="bg-light-error-container border border-light-outline-variant rounded-lg p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-light-on-error-container">
                <Siren className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-label text-[14px] font-bold">
                  {t('emergency_label')}
                </span>
              </div>
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-error-container text-balance">
                {t('emergency_title')}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-error-container">
                {t('emergency_desc')}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <a
                href="tel:+21300000000"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-light-error text-light-on-error font-label text-[14px] font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums" dir="ltr">
                  {CLINIC_INFO.phonePlaceholder} {t('emergency_call_suffix')}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Center Information & Location */}
      <section className="bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.exterior}
                alt={
                  lang === 'ar'
                    ? 'واجهة كلينيكا سانتي البليدة في باب الجزائر'
                    : 'Façade de Clinica Santé Blida à Bab Dzair'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
              {t('location_title')}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              {t('location_desc')}
            </p>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-label text-[12px] font-bold text-light-on-surface-variant">
                    {t('verified_address_label')}
                  </div>
                  <div className="font-body text-[15px] text-light-on-surface">
                    {lang === 'ar' ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-label text-[12px] font-bold text-light-on-surface-variant">
                    {t('reception_phone_label')}
                  </div>
                  <div
                    className="font-mono text-[13px] text-light-on-surface tabular-nums"
                    dir="ltr"
                  >
                    {CLINIC_INFO.phonePlaceholder} {t('phone_confirm_note')}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-light-surface border border-light-outline-variant text-light-primary font-label text-[14px] font-bold hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                <span>{t('access_map_hours_cta')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
