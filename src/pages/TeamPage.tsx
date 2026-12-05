import { useMemo, useState } from 'react';
import { ArrowRight, User } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export function TeamPage() {
  const { lang, t, doctors, navigate } = useClinic();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');

  const specialtyOptions = useMemo(() => {
    const unique = Array.from(new Set(doctors.map((d) => d.specialtyFr)));
    return unique;
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    if (selectedSpecialty === 'all') return doctors;
    return doctors.filter((d) => d.specialtyFr === selectedSpecialty);
  }, [doctors, selectedSpecialty]);

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 flex flex-col gap-4">
          <span className="font-label text-[12px] font-bold text-light-primary">
            {t('team_page_badge')}
          </span>
          <h1 className="font-headline text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-light-on-surface text-balance">
            {t('team_page_title')}
          </h1>
          <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant max-w-prose">
            {t('team_page_lead')}
          </p>

          {/* Filter by Specialty */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <label
              htmlFor="filter-specialty"
              className="font-label text-[12px] font-bold text-light-on-surface"
            >
              {t('team_filter_label')}
            </label>
            <select
              id="filter-specialty"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-4 py-2 rounded bg-light-surface border border-light-outline-variant text-[15px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="all">{t('team_filter_all')}</option>
              {specialtyOptions.map((spec) => {
                const matchDoc = doctors.find((d) => d.specialtyFr === spec);
                const label =
                  lang === 'ar' && matchDoc ? matchDoc.specialtyAr : spec;
                return (
                  <option key={spec} value={spec}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </section>

      <section className="bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredDoctors.length === 0 ? (
            <div className="col-span-full py-12 text-center text-light-on-surface-variant font-body text-[15px]">
              {t('team_empty')}
            </div>
          ) : (
            filteredDoctors.map((doc) => {
              const specialtyLabel =
                lang === 'ar' ? doc.specialtyAr : doc.specialtyFr;
              const scheduleLabel =
                lang === 'ar' ? doc.scheduleAr : doc.scheduleFr;
              const bookingSpec =
                doc.specialtyFr === 'Radiologie & Scanner (TDM)'
                  ? 'Scanner (TDM)'
                  : doc.specialtyFr;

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
                        <h2 className="font-title text-[18px] leading-[24px] font-bold text-light-on-surface">
                          {doc.name}
                        </h2>
                        <p className="font-body text-[13px] text-light-primary">
                          {specialtyLabel}
                        </p>
                      </div>
                    </header>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {scheduleLabel}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
                      {t('team_editable_tag')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('rendez-vous', {
                          specialty: bookingSpec,
                          doctor: `${doc.name} — ${doc.specialtyFr}`,
                        })
                      }
                      className="inline-flex items-center gap-1 font-label text-[14px] font-bold text-light-primary hover:underline cursor-pointer"
                    >
                      <span>{t('request_rdv_short')}</span>
                      <ArrowRight
                        className="w-4 h-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>
                  </footer>
                </article>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
