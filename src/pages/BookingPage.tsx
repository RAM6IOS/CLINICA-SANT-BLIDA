import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  User,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import {
  BOOKING_DATES,
  BOOKING_SPECIALTIES,
  BOOKING_TIMES,
  getDoctorSpecialtyMatch,
} from '../data/clinicData';

export function BookingPage() {
  const {
    lang,
    t,
    doctors,
    addAppointment,
    navigate,
    preselectedSpecialty,
    preselectedDoctor,
    clearBookingPreselection,
  } = useClinic();

  const [step, setStep] = useState<number>(1);
  const [specialty, setSpecialty] = useState<string>(
    preselectedSpecialty || 'Scanner (TDM)'
  );
  const [doctor, setDoctor] = useState<string>(
    preselectedDoctor || 'Dr. [Nom à confirmer 02] — Radiologie & Scanner (TDM)'
  );
  const [date, setDate] = useState<string>('2026-12-07');
  const [time, setTime] = useState<string>('10:30');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [consent, setConsent] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [createdRefId, setCreatedRefId] = useState<string>('');

  const matchingDoctors = useMemo(() => {
    const list = doctors.filter((d) => getDoctorSpecialtyMatch(specialty, d));
    return list.length > 0 ? list : doctors.slice(0, 1);
  }, [doctors, specialty]);

  useEffect(() => {
    if (preselectedSpecialty) {
      setSpecialty(preselectedSpecialty);
    }
    if (preselectedDoctor) {
      setDoctor(preselectedDoctor);
    }
    if (preselectedSpecialty || preselectedDoctor) {
      clearBookingPreselection();
    }
  }, [preselectedSpecialty, preselectedDoctor, clearBookingPreselection]);

  useEffect(() => {
    const validLabels = matchingDoctors.map(
      (d) => `${d.name} — ${d.specialtyFr}`
    );
    if (!validLabels.includes(doctor) && validLabels.length > 0) {
      setDoctor(validLabels[0]);
    }
  }, [matchingDoctors, doctor]);

  const stepLabels =
    lang === 'ar'
      ? [
          'التخصص',
          'الطبيب',
          'التاريخ',
          'التوقيت',
          'البيانات',
          'المراجعة',
          'التأكيد',
        ]
      : [
          'Spécialité',
          'Praticien',
          'Date',
          'Horaire',
          'Coordonnées',
          'Vérification',
          'Confirmation',
        ];

  const handleNext = () => {
    setErrorMsg('');

    if (step === 5) {
      const trimmedName = fullName.trim();
      const trimmedPhone = phone.trim();
      if (!trimmedName || !trimmedPhone) {
        setErrorMsg(
          lang === 'ar'
            ? 'يرجى إدخال الاسم الكامل ورقم الهاتف.'
            : 'Veuillez renseigner votre nom complet et votre numéro de téléphone.'
        );
        return;
      }
      if (trimmedPhone.replace(/\D/g, '').length < 8) {
        setErrorMsg(
          lang === 'ar'
            ? 'يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).'
            : 'Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).'
        );
        return;
      }
      if (!consent) {
        setErrorMsg(
          lang === 'ar'
            ? 'يرجى تحديد خانة الموافقة للمتابعة.'
            : 'Veuillez cocher la case de consentement pour poursuivre.'
        );
        return;
      }
    }

    if (step === 6) {
      const created = addAppointment({
        name: fullName.trim(),
        phone: phone.trim(),
        specialty,
        doctor: doctor.split(' — ')[0],
        date,
        time,
      });
      setCreatedRefId(created.id);
      setStep(7);
      return;
    }

    if (step < 7) {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const resetFlow = () => {
    setStep(1);
    setFullName('');
    setPhone('');
    setConsent(false);
    setErrorMsg('');
    setCreatedRefId('');
  };

  const selectedSpecObj = BOOKING_SPECIALTIES.find(
    (s) => s.nameFr === specialty
  );
  const displaySpecialty =
    lang === 'ar' && selectedSpecObj ? selectedSpecObj.nameAr : specialty;

  return (
    <div className="flex-1 bg-light-surface-container-low">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-10 flex flex-col gap-6">
        {/* Title & Clear Pending Approval Notice */}
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface text-balance">
            {t('book_title')}
          </h1>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            {t('book_intro_1')}
            <strong>{t('book_intro_strong')}</strong>
            {t('book_intro_2')}
          </p>
        </div>

        {/* 7-Step Progress Indicator */}
        <nav
          aria-label={lang === 'ar' ? 'مراحل الطلب' : 'Étapes de la demande'}
          className="bg-light-surface border border-light-outline-variant rounded-md p-4"
        >
          <div className="flex items-center justify-between gap-2 overflow-x-auto">
            {stepLabels.map((lbl, idx) => {
              const n = idx + 1;
              const active = n === step;
              const done = n < step;
              const cls = active
                ? 'bg-light-primary text-light-on-primary'
                : done
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'bg-light-surface-container-low text-light-on-surface-variant';
              return (
                <button
                  key={lbl}
                  type="button"
                  disabled={n > step || step === 7}
                  onClick={() => {
                    if (n < step && step !== 7) setStep(n);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded shrink-0 whitespace-nowrap transition-colors ${cls} ${
                    n < step && step !== 7 ? 'cursor-pointer hover:opacity-90' : ''
                  }`}
                >
                  <span className="font-mono text-[13px] font-medium tabular-nums">
                    {n}
                  </span>
                  <span className="font-label text-[12px] font-bold">{lbl}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Booking Card */}
        <div className="bg-light-surface border border-light-outline-variant rounded-lg p-6 md:p-8 shadow-sm">
          <div className="flex flex-col gap-6">
            {step === 1 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? 'المرحلة 1: اختر التخصص الطبي'
                      : 'Étape 1 : Choisissez la spécialité médicale'}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'حدد المصلحة المعنية بطلبك.'
                      : 'Sélectionnez le service concerné par votre demande.'}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BOOKING_SPECIALTIES.map((s) => {
                    const sel = specialty === s.nameFr;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSpecialty(s.nameFr)}
                        className={`p-4 rounded-md text-start border flex items-center justify-between transition-colors cursor-pointer ${
                          sel
                            ? 'bg-light-secondary-container border-2 border-light-primary text-light-on-secondary-container'
                            : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span className="font-title text-[16px] font-bold">
                          {lang === 'ar' ? s.nameAr : s.nameFr}
                        </span>
                        {sel && (
                          <CheckCircle2
                            className="w-5 h-5 text-light-primary shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? `المرحلة 2: اختر الممارس (${displaySpecialty})`
                      : `Étape 2 : Sélectionnez un praticien (${displaySpecialty})`}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'نماذج قيد التأكيد في انتظار اعتماد الأسماء من طرف العيادة.'
                      : 'Emplacements réservés en attente de confirmation des noms par la clinique.'}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  {matchingDoctors.map((d) => {
                    const label = `${d.name} — ${d.specialtyFr}`;
                    const displayLabel =
                      lang === 'ar'
                        ? `${d.name} — ${d.specialtyAr}`
                        : label;
                    const sel = doctor === label;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDoctor(label)}
                        className={`p-4 rounded-md text-start border flex items-center justify-between transition-colors cursor-pointer ${
                          sel
                            ? 'bg-light-secondary-container border-2 border-light-primary text-light-on-secondary-container'
                            : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <User
                            className="w-5 h-5 text-light-primary shrink-0"
                            aria-hidden="true"
                          />
                          <div className="flex flex-col">
                            <span className="font-title text-[16px] font-bold">
                              {displayLabel}
                            </span>
                            <span className="font-body text-[12px] text-light-on-surface-variant">
                              {lang === 'ar' ? d.scheduleAr : d.scheduleFr}
                            </span>
                          </div>
                        </div>
                        {sel && (
                          <CheckCircle2
                            className="w-5 h-5 text-light-primary shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? 'المرحلة 3: التاريخ المرغوب'
                      : 'Étape 3 : Date souhaitée'}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'التواريخ الرمادية تمثل مواعيد غير متاحة (بيانات تجريبية).'
                      : 'Les dates grisées représentent des créneaux indisponibles (données de démonstration).'}
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BOOKING_DATES.map((d) => {
                    const sel = date === d.value;
                    const lbl = lang === 'ar' ? d.labelAr : d.labelFr;
                    if (!d.available) {
                      return (
                        <button
                          key={d.value}
                          type="button"
                          disabled
                          className="p-3.5 rounded-md border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant opacity-50 cursor-not-allowed flex flex-col items-center gap-1"
                        >
                          <span className="font-label text-[12px] font-bold">
                            {lbl}
                          </span>
                          <span className="font-body text-[13px]">
                            {lang === 'ar' ? 'غير متاح' : 'Indisponible'}
                          </span>
                        </button>
                      );
                    }
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setDate(d.value)}
                        className={`p-3.5 rounded-md border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                          sel
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span className="font-label text-[14px] font-bold">
                          {lbl}
                        </span>
                        <span className="font-body text-[13px]">
                          {sel
                            ? lang === 'ar'
                              ? 'مختار'
                              : 'Sélectionné'
                            : lang === 'ar'
                            ? 'متاح'
                            : 'Souhaitable'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? 'المرحلة 4: التوقيت المرغوب'
                      : 'Étape 4 : Horaire souhaité'}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'سيتم تأكيد التوقيت الدقيق عبر الهاتف حسب الجدول الفعلي للطبيب.'
                      : "L'horaire exact sera confirmé par téléphone selon le planning réel du praticien."}
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BOOKING_TIMES.map((tm) => {
                    const sel = time === tm.label;
                    if (!tm.available) {
                      return (
                        <button
                          key={tm.label}
                          type="button"
                          disabled
                          className="p-3.5 rounded-md border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant opacity-50 cursor-not-allowed font-mono text-[13px] tabular-nums"
                          dir="ltr"
                        >
                          {tm.label} ({lang === 'ar' ? 'غير متاح' : 'Indisp.'})
                        </button>
                      );
                    }
                    return (
                      <button
                        key={tm.label}
                        type="button"
                        onClick={() => setTime(tm.label)}
                        className={`p-3.5 rounded-md border font-mono text-[13px] tabular-nums transition-colors cursor-pointer ${
                          sel
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                        dir="ltr"
                      >
                        {tm.label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? 'المرحلة 5: بيانات الاتصال'
                      : 'Étape 5 : Vos coordonnées'}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'يرجى عدم ذكر أي أعراض أو تشخيص أو ملف طبي.'
                      : "Merci de n'indiquer aucun symptôme, diagnostic ou dossier médical."}
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[12px] font-bold text-light-on-surface">
                      {t('contact_fullname')}
                    </span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'ar' ? 'مثال: أمين بن علي' : 'Ex. Amine Benali'}
                      className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[12px] font-bold text-light-on-surface">
                      {lang === 'ar' ? 'رقم الهاتف *' : 'Numéro de téléphone *'}
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XX XX XX"
                      dir="ltr"
                      className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex items-start gap-3 p-4 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                      {lang === 'ar'
                        ? 'أوافق على استخدام هذه البيانات من طرف كلينيكا سانتي البليدة فقط لمعالجة وتأكيد طلب الموعد الخاص بي.'
                        : "J'accepte que ces coordonnées soient utilisées par Clinica Santé Blida uniquement pour traiter et confirmer ma demande de rendez-vous."}
                    </span>
                  </label>
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <div>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-1">
                    {lang === 'ar'
                      ? 'المرحلة 6: ملخص طلبكم'
                      : 'Étape 6 : Récapitulatif de votre demande'}
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'ar'
                      ? 'تحققوا من المعلومات قبل الإرسال إلى الأمانة الطبية.'
                      : "Vérifiez les informations avant l'envoi au secrétariat."}
                  </p>
                </div>
                <dl className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 divide-y divide-light-outline-variant">
                  <div className="pt-1 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'التخصص' : 'Spécialité'}
                    </dt>
                    <dd className="font-label text-[14px] font-bold text-light-on-surface">
                      {displaySpecialty}
                    </dd>
                  </div>
                  <div className="pt-3 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'الممارس' : 'Praticien'}
                    </dt>
                    <dd className="font-label text-[14px] font-bold text-light-on-surface">
                      {doctor}
                    </dd>
                  </div>
                  <div className="pt-3 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'التاريخ المرغوب' : 'Date souhaitée'}
                    </dt>
                    <dd
                      className="font-mono text-[13px] text-light-on-surface tabular-nums"
                      dir="ltr"
                    >
                      {date}
                    </dd>
                  </div>
                  <div className="pt-3 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'التوقيت المرغوب' : 'Horaire souhaité'}
                    </dt>
                    <dd
                      className="font-mono text-[13px] text-light-on-surface tabular-nums"
                      dir="ltr"
                    >
                      {time}
                    </dd>
                  </div>
                  <div className="pt-3 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'المريض' : 'Patient'}
                    </dt>
                    <dd className="font-label text-[14px] font-bold text-light-on-surface">
                      {fullName}
                    </dd>
                  </div>
                  <div className="pt-3 flex justify-between gap-4">
                    <dt className="text-[13px] text-light-on-surface-variant">
                      {lang === 'ar' ? 'الهاتف' : 'Téléphone'}
                    </dt>
                    <dd
                      className="font-mono text-[13px] text-light-on-surface tabular-nums"
                      dir="ltr"
                    >
                      {phone}
                    </dd>
                  </div>
                </dl>
              </>
            )}

            {step === 7 && (
              <div className="flex flex-col items-center text-center gap-4 py-4">
                <div className="w-14 h-14 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
                  <Clock className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="px-3 py-1 rounded bg-warning text-on-warning font-label text-[12px] font-bold">
                    {lang === 'ar'
                      ? 'الحالة: قيد التأكيد'
                      : 'Statut : En attente de validation'}
                  </span>
                  {createdRefId && (
                    <span className="font-mono text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                      {createdRefId}
                    </span>
                  )}
                </div>
                <h2 className="font-headline text-[32px] leading-[38px] font-semibold text-light-on-surface">
                  {lang === 'ar' ? 'تم تسجيل الطلب' : 'Demande enregistrée'}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-md">
                  {lang === 'ar' ? (
                    <>
                      تم إرسال طلبكم بخصوص <strong>{displaySpecialty}</strong> (
                      <span dir="ltr">{date}</span> على{' '}
                      <span dir="ltr">{time}</span>).{' '}
                      <strong>هذا الموعد غير مؤكد بعد</strong>: ستتصل بكم الأمانة
                      الطبية لكلينيكا سانتي البليدة على الرقم{' '}
                      <span className="font-mono tabular-nums" dir="ltr">
                        {phone}
                      </span>{' '}
                      لتأكيده.
                    </>
                  ) : (
                    <>
                      Votre demande pour <strong>{displaySpecialty}</strong> ({date}{' '}
                      à {time}) a bien été transmise.{' '}
                      <strong>Ce rendez-vous n&apos;est pas encore confirmé</strong> :
                      le secrétariat de Clinica Santé Blida vous contactera au{' '}
                      <span className="font-mono tabular-nums">{phone}</span> pour
                      validation.
                    </>
                  )}
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('accueil')}
                    className="px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'العودة إلى الرئيسية' : "Retour à l'accueil"}
                  </button>
                  <button
                    type="button"
                    onClick={resetFlow}
                    className="px-5 py-3 rounded border border-light-outline-variant text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'طلب جديد' : 'Nouvelle demande'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('admin')}
                    className="px-5 py-3 rounded border border-light-outline-variant text-light-primary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'معاينة في الإدارة' : "Voir dans l'administration"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div
              className="mt-4 p-3 rounded bg-light-error-container text-light-on-error-container font-label text-[12px] font-bold"
              role="alert"
            >
              {errorMsg}
            </div>
          )}

          {step < 7 && (
            <div className="mt-8 pt-6 border-t border-light-outline-variant flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container-low transition-colors cursor-pointer ${
                  step === 1 ? 'invisible' : ''
                }`}
              >
                <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t('book_prev')}</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>
                  {step === 5
                    ? t('book_verify')
                    : step === 6
                    ? t('book_submit')
                    : t('book_next')}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-light-surface border-t border-light-outline-variant py-6 px-4 md:px-6 mt-6">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[13px] text-light-on-surface-variant">
          <span>
            Clinica Santé Blida —{' '}
            {lang === 'ar'
              ? 'حي الإخوة حاجي، رقم 4، باب الجزائر، البليدة'
              : 'Cité des Frères Hadji, N°4, Bab Dzair, Blida'}
          </span>
          <span>{t('book_footer_note')}</span>
        </div>
      </div>
    </div>
  );
}
