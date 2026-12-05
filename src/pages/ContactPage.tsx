import React, { useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  Phone,
  Send,
  Share2,
  Siren,
} from 'lucide-react';
import { BlidaAccessMap } from '../components/BlidaAccessMap';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_INFO } from '../data/clinicData';

export function ContactPage() {
  const { lang, t, addMessage } = useClinic();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const addressText = lang === 'ar' ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) return;
    addMessage({
      fullName: fullName.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 flex flex-col gap-3">
          <h1 className="font-headline text-[34px] leading-[40px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-light-on-surface text-balance">
            {t('contact_title')}
          </h1>
          <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant max-w-prose">
            {t('contact_lead')}
          </p>
        </div>
      </section>

      <section className="bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Coordinates & Hours */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-4 bg-light-surface">
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
                {t('contact_coords_title')}
              </h2>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-label text-[12px] font-bold text-light-on-surface-variant">
                      {t('verified_address_label')}
                    </div>
                    <div className="font-body text-[15px] text-light-on-surface">
                      {addressText}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-[12px] font-bold text-light-primary hover:bg-light-surface-container-low whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('contact_copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('contact_copy_address')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-label text-[12px] font-bold text-light-on-surface-variant">
                    {t('contact_std_label')}
                  </div>
                  <div
                    className="font-mono text-[13px] text-light-on-surface tabular-nums"
                    dir="ltr"
                  >
                    {CLINIC_INFO.phonePlaceholder}{' '}
                    {lang === 'ar' ? '[رقم 1]' : '[Numéro modifiable 1]'}
                  </div>
                  <div
                    className="font-mono text-[13px] text-light-on-surface tabular-nums"
                    dir="ltr"
                  >
                    {CLINIC_INFO.phoneSecondaryPlaceholder}{' '}
                    {lang === 'ar' ? '[رقم 2]' : '[Numéro modifiable 2]'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Share2
                  className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-label text-[12px] font-bold text-light-on-surface-variant">
                    {t('footer_fb')}
                  </div>
                  <a
                    href={CLINIC_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[15px] text-light-primary underline break-all"
                    dir="ltr"
                  >
                    {CLINIC_INFO.facebookUrl}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours clearly separating Emergency vs Routine */}
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-4 bg-light-surface-container-low">
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
                {t('contact_hours_title')}
              </h2>
              <div className="p-4 rounded bg-light-error-container text-light-on-error-container flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Siren className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-label text-[14px] font-bold">
                    {t('contact_hours_emerg')}
                  </span>
                </div>
                <span className="font-mono text-[13px] tabular-nums">
                  {t('contact_hours_emerg_val')}
                </span>
              </div>
              <div className="p-4 rounded bg-light-surface border border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                <span className="font-label text-[14px] font-bold text-light-on-surface">
                  {t('contact_hours_consult')}
                </span>
                <span className="font-body text-[13px] text-light-on-surface-variant">
                  {t('contact_hours_consult_val')}
                </span>
              </div>
            </div>

            {/* Interactive Neighborhood Map */}
            <BlidaAccessMap />
          </div>

          {/* Right Column: Simple Contact Form */}
          <div className="lg:col-span-6">
            <div className="border border-light-outline-variant rounded-lg p-6 md:p-8 bg-light-surface shadow-sm">
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mb-2">
                {t('contact_form_title')}
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mb-6">
                {t('contact_form_note')}
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-bold text-light-on-surface">
                    {t('contact_fullname')}
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Votre nom'}
                    className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-bold text-light-on-surface">
                    {t('contact_phone')}
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XX XX XX"
                    dir="ltr"
                    className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-bold text-light-on-surface">
                    {t('contact_subject')}
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'استفسار إداري أو حول المواقيت'
                        : 'Renseignement administratif ou horaire'
                    }
                    className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-bold text-light-on-surface">
                    {t('contact_message')}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'سؤالكم (دون معطيات طبية سرية)'
                        : 'Votre question (sans données médicales confidentielles)'
                    }
                    className="w-full px-4 py-3 rounded bg-light-surface border border-light-outline-variant text-[15px] focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t('contact_send')}</span>
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="p-4 rounded bg-light-secondary-container text-light-on-secondary-container font-body text-[13px]"
                  >
                    {t('contact_success')}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
