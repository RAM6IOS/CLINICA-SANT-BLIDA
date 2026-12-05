import { FlaskConical, Scan, Stethoscope } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';

export function AboutPage() {
  const { lang, t } = useClinic();

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-4">
          <span className="font-label text-[12px] font-bold text-light-primary">
            {t('about_eyebrow')}
          </span>
          <h1 className="font-headline text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-light-on-surface max-w-3xl text-balance">
            {t('about_title')}
          </h1>
          <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant max-w-prose">
            {t('about_lead')}
          </p>
        </div>
      </section>

      {/* Institutional Presentation */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
              {t('about_mission_title')}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
              {t('about_mission_p1')}
            </p>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
              {t('about_mission_p2')}
            </p>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-2">
              <span className="font-label text-[12px] font-bold text-light-primary">
                {t('about_note_title')}
              </span>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                {t('about_note_body_1')}
                <strong>{CLINIC_INFO.brandName}</strong>
                {t('about_note_body_2')}
                <em>{t('about_note_alt_name')}</em>
                {t('about_note_body_3')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.exterior}
                alt={
                  lang === 'ar'
                    ? 'مدخل كلينيكا سانتي البليدة'
                    : 'Entrée de Clinica Santé Blida'
                }
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h3 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                {t('about_milestones')}
              </h3>
              <dl className="flex flex-col gap-3 divide-y divide-light-outline-variant">
                <div className="pt-2 flex justify-between gap-4">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t('about_status_label')}
                  </dt>
                  <dd className="font-label text-[12px] font-bold text-light-on-surface text-end">
                    {t('about_status_val')}
                  </dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t('about_loc_label')}
                  </dt>
                  <dd className="font-label text-[12px] font-bold text-light-on-surface text-end">
                    {lang === 'ar' ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
                  </dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t('about_team_label')}
                  </dt>
                  <dd className="font-label text-[12px] font-bold text-light-on-surface text-end">
                    {t('about_team_val')}
                  </dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t('about_emerg_label')}
                  </dt>
                  <dd className="font-label text-[12px] font-bold text-light-error text-end">
                    {t('about_emerg_val')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Three Clinical Pillars */}
      <section className="bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-8">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
            {t('about_pillars_title')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <Scan className="w-7 h-7 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                {t('about_pillar_1')}
              </h3>
              <ul className="font-body text-[15px] leading-[24px] text-light-on-surface-variant flex flex-col gap-1.5 list-disc list-inside">
                <li>{lang === 'ar' ? 'الطب النووي' : 'Médecine nucléaire'}</li>
                <li>{lang === 'ar' ? 'التصوير الومضاني' : 'Scintigraphie'}</li>
                <li>{lang === 'ar' ? 'الأشعة التقليدية' : 'Radiologie conventionnelle'}</li>
                <li>{lang === 'ar' ? 'السكانير (TDM)' : 'Scanner (TDM)'}</li>
                <li>{lang === 'ar' ? 'الإيكوغرافيا والدوبلر' : 'Échographie et Doppler'}</li>
              </ul>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <FlaskConical className="w-7 h-7 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                {t('about_pillar_2')}
              </h3>
              <ul className="font-body text-[15px] leading-[24px] text-light-on-surface-variant flex flex-col gap-1.5 list-disc list-inside">
                <li>{lang === 'ar' ? 'التحاليل الطبية' : 'Analyses médicales'}</li>
              </ul>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-2">
                {t('about_pillar_2_note')}
              </p>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <Stethoscope className="w-7 h-7 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-[18px] leading-[26px] font-bold text-light-on-surface">
                {t('about_pillar_3')}
              </h3>
              <ul className="font-body text-[15px] leading-[24px] text-light-on-surface-variant flex flex-col gap-1.5 list-disc list-inside">
                <li>{lang === 'ar' ? 'الطب العام' : 'Médecine générale'}</li>
                <li>{lang === 'ar' ? 'الطب الداخلي' : 'Médecine interne'}</li>
                <li>{lang === 'ar' ? 'جراحة العظام' : 'Orthopédie'}</li>
                <li>{lang === 'ar' ? 'طب الأطفال' : 'Pédiatrie'}</li>
                <li>{lang === 'ar' ? 'طب الأمراض الصدرية' : 'Pneumologie'}</li>
                <li>{lang === 'ar' ? 'الاستعجالات الطبية (24/24)' : 'Urgences médicales (24h/24)'}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
