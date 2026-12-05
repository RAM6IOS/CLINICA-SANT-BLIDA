import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Info,
  Mail,
  Pencil,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { AppointmentRequest, AppointmentStatus } from '../types';

export function AdminPage() {
  const {
    lang,
    setLang,
    navigate,
    appointments,
    updateAppointmentStatus,
    rescheduleAppointment,
    doctors,
    updateDoctor,
    messages,
    resetDemoData,
  } = useClinic();

  const [specFilter, setSpecFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Reschedule modal/inline editor state
  const [reschedulingItem, setReschedulingItem] =
    useState<AppointmentRequest | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>('');
  const [rescheduleTime, setRescheduleTime] = useState<string>('');

  // Doctor inline edit state
  const [editingDocId, setEditingDocId] = useState<number | null>(null);
  const [docNameDraft, setDocNameDraft] = useState<string>('');
  const [docScheduleDraft, setDocScheduleDraft] = useState<string>('');

  const stats = useMemo(() => {
    return {
      pending: appointments.filter((a) => a.status === 'pending').length,
      approved: appointments.filter((a) => a.status === 'approved').length,
      rescheduled: appointments.filter((a) => a.status === 'rescheduled').length,
      rejected: appointments.filter((a) => a.status === 'rejected').length,
    };
  }, [appointments]);

  const specialtyOptions = useMemo(() => {
    return Array.from(new Set(appointments.map((a) => a.specialty)));
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((r) => {
      const matchSpec = specFilter === 'all' || r.specialty === specFilter;
      const matchStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.specialty.toLowerCase().includes(q);
      return matchSpec && matchStatus && matchSearch;
    });
  }, [appointments, specFilter, statusFilter, searchQuery]);

  const statusBadge = (status: AppointmentStatus) => {
    const map: Record<
      AppointmentStatus,
      { labelFr: string; labelAr: string; cls: string }
    > = {
      pending: {
        labelFr: 'En attente',
        labelAr: 'قيد الانتظار',
        cls: 'bg-warning text-on-warning',
      },
      approved: {
        labelFr: 'Approuvé',
        labelAr: 'مؤكد',
        cls: 'bg-success text-on-success',
      },
      rescheduled: {
        labelFr: 'Reporté',
        labelAr: 'مؤجل',
        cls: 'bg-light-secondary-container text-light-on-secondary-container',
      },
      rejected: {
        labelFr: 'Refusé',
        labelAr: 'مرفوض',
        cls: 'bg-light-error-container text-light-on-error-container',
      },
    };
    const item = map[status];
    return {
      label: lang === 'ar' ? item.labelAr : item.labelFr,
      cls: item.cls,
    };
  };

  const openReschedule = (item: AppointmentRequest) => {
    setReschedulingItem(item);
    setRescheduleDate(item.date);
    setRescheduleTime(item.time);
  };

  const confirmReschedule = () => {
    if (!reschedulingItem || !rescheduleDate || !rescheduleTime) return;
    rescheduleAppointment(reschedulingItem.id, rescheduleDate, rescheduleTime);
    setReschedulingItem(null);
  };

  const startEditDoctor = (id: number, currentName: string, currentSchedule: string) => {
    setEditingDocId(id);
    setDocNameDraft(currentName);
    setDocScheduleDraft(currentSchedule);
  };

  const saveEditDoctor = (id: number) => {
    if (!docNameDraft.trim()) return;
    updateDoctor(id, {
      name: docNameDraft.trim(),
      ...(lang === 'ar'
        ? { scheduleAr: docScheduleDraft.trim() }
        : { scheduleFr: docScheduleDraft.trim() }),
    });
    setEditingDocId(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-low">
      {/* Demo Banner */}
      <div className="bg-light-secondary-container text-light-on-secondary-container border-b border-light-outline-variant px-4 md:px-6 py-2.5">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] font-bold">
              {lang === 'ar'
                ? 'نموذج واجهة إدارية — بيانات تجريبية للعرض فقط (لا توجد معطيات مرضى حقيقية).'
                : "Concept d'interface administrative — Données fictives de démonstration uniquement (aucune donnée patient réelle exposée)."}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('accueil')}
            className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold text-light-primary underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'العودة إلى الموقع العمومي' : 'Retour au site public'}
            </span>
          </button>
        </div>
      </div>

      {/* Admin Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ClinicImage
              src={CLINIC_IMAGES.logo}
              alt="Clinica Santé Blida"
              className="w-9 h-9 rounded-full object-cover border border-light-outline-variant shrink-0 bg-white"
              fallbackLabel="CSB"
            />
            <div className="min-w-0 truncate">
              <span className="font-title text-[16px] font-bold text-light-primary">
                {CLINIC_INFO.brandName}
              </span>
              <span className="font-label text-[12px] font-bold text-light-on-surface-variant ms-2 hidden sm:inline">
                {lang === 'ar'
                  ? '/ الأمانة الطبية والإدارة'
                  : '/ Secrétariat & Administration'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center rounded border border-light-outline-variant bg-light-surface-container-low p-0.5"
              role="group"
              aria-label="Sélecteur de langue"
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-2 py-1 rounded-sm font-label text-[12px] font-bold cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`px-2 py-1 rounded-sm font-label text-[12px] font-bold cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                العربية
              </button>
            </div>

            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant font-label text-[12px] font-bold hover:text-light-primary hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {lang === 'ar' ? 'إعادة ضبط العرض' : 'Réinitialiser démo'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-6 py-8 flex flex-col gap-8">
        {/* Basic Statistics */}
        <section
          aria-label="Statistiques de démonstration"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
              {lang === 'ar' ? 'قيد الانتظار' : 'En attente'}
            </span>
            <span className="font-headline text-[36px] leading-[42px] font-semibold text-warning tabular-nums">
              {stats.pending}
            </span>
          </div>
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
              {lang === 'ar' ? 'مؤكدة' : 'Approuvées'}
            </span>
            <span className="font-headline text-[36px] leading-[42px] font-semibold text-success tabular-nums">
              {stats.approved}
            </span>
          </div>
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
              {lang === 'ar' ? 'مؤجلة' : 'Reportées'}
            </span>
            <span className="font-headline text-[36px] leading-[42px] font-semibold text-light-primary tabular-nums">
              {stats.rescheduled}
            </span>
          </div>
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold text-light-on-surface-variant">
              {lang === 'ar' ? 'مرفوضة' : 'Refusées'}
            </span>
            <span className="font-headline text-[36px] leading-[42px] font-semibold text-light-error tabular-nums">
              {stats.rejected}
            </span>
          </div>
        </section>

        {/* Filters & Appointment Requests Table */}
        <section className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
                {lang === 'ar'
                  ? 'طلبات المواعيد (بيانات تجريبية)'
                  : 'Demandes de rendez-vous (données de démonstration)'}
              </h1>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                {lang === 'ar'
                  ? 'مقتصر على المعلومات الإدارية اللازمة لإعادة الاتصال بالمريض.'
                  : 'Limité aux informations administratives nécessaires au rappel du patient.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute top-1/2 -translate-y-1/2 start-3"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'ar' ? 'بحث...' : 'Rechercher...'}
                  className="ps-9 pe-3 py-2 rounded border border-light-outline-variant bg-light-surface text-[13px] w-44"
                />
              </div>
              <select
                value={specFilter}
                onChange={(e) => setSpecFilter(e.target.value)}
                aria-label="Filtrer par spécialité"
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-[13px]"
              >
                <option value="all">
                  {lang === 'ar' ? 'جميع التخصصات' : 'Toutes spécialités'}
                </option>
                {specialtyOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrer par statut"
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-[13px]"
              >
                <option value="all">
                  {lang === 'ar' ? 'جميع الحالات' : 'Tous statuts'}
                </option>
                <option value="pending">
                  {lang === 'ar' ? 'قيد الانتظار' : 'En attente'}
                </option>
                <option value="approved">
                  {lang === 'ar' ? 'مؤكد' : 'Approuvé'}
                </option>
                <option value="rescheduled">
                  {lang === 'ar' ? 'مؤجل' : 'Reporté'}
                </option>
                <option value="rejected">
                  {lang === 'ar' ? 'مرفوض' : 'Refusé'}
                </option>
              </select>
            </div>
          </div>

          <div className="w-full overflow-x-auto border border-light-outline-variant rounded-md">
            <table className="w-full text-start border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar' ? 'المرجع' : 'Réf.'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar' ? 'طالب الموعد' : 'Demandeur (Démo)'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar'
                      ? 'التخصص والممارس'
                      : 'Spécialité & Praticien'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar' ? 'الموعد المرغوب' : 'Créneau souhaité'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar' ? 'الحالة' : 'Statut'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-[12px] font-bold text-light-on-surface-variant text-start"
                  >
                    {lang === 'ar' ? 'إجراءات' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-[14px] text-light-on-surface-variant"
                    >
                      {lang === 'ar'
                        ? 'لا توجد طلبات مطابقة للمرشحات الحالية.'
                        : 'Aucune demande ne correspond aux filtres sélectionnés.'}
                    </td>
                  </tr>
                ) : (
                  filteredAppointments.map((r) => {
                    const b = statusBadge(r.status);
                    return (
                      <tr
                        key={r.id}
                        className="hover:bg-light-surface-container-low transition-colors"
                      >
                        <td
                          className="px-4 py-3.5 font-mono text-[13px] tabular-nums whitespace-nowrap"
                          dir="ltr"
                        >
                          {r.id}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-label text-[13px] font-bold text-light-on-surface">
                            {r.name}
                          </div>
                          <div
                            className="font-mono text-[12px] text-light-on-surface-variant tabular-nums"
                            dir="ltr"
                          >
                            {r.phone}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-body text-[14px] text-light-on-surface">
                            {r.specialty}
                          </div>
                          <div className="font-body text-[12px] text-light-on-surface-variant">
                            {r.doctor}
                          </div>
                        </td>
                        <td
                          className="px-4 py-3.5 font-mono text-[13px] tabular-nums whitespace-nowrap"
                          dir="ltr"
                        >
                          {r.date} {r.time}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded font-label text-[12px] font-bold ${b.cls}`}
                          >
                            {b.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(r.id, 'approved')}
                              className="px-2.5 py-1 rounded border border-light-outline-variant font-label text-[12px] font-bold text-light-primary hover:bg-light-secondary-container cursor-pointer whitespace-nowrap"
                            >
                              {lang === 'ar' ? 'تأكيد' : 'Approuver'}
                            </button>
                            <button
                              type="button"
                              onClick={() => openReschedule(r)}
                              className="px-2.5 py-1 rounded border border-light-outline-variant font-label text-[12px] font-bold text-light-on-surface hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
                            >
                              {lang === 'ar' ? 'تأجيل' : 'Reporter'}
                            </button>
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(r.id, 'rejected')}
                              className="px-2.5 py-1 rounded border border-light-outline-variant font-label text-[12px] font-bold text-light-error hover:bg-light-error-container cursor-pointer whitespace-nowrap"
                            >
                              {lang === 'ar' ? 'رفض' : 'Refuser'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reschedule Modal */}
        {reschedulingItem && (
          <div
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Reporter le rendez-vous"
          >
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-6 w-full max-w-md shadow-lg flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-light-primary">
                  <CalendarClock className="w-5 h-5" aria-hidden="true" />
                  <h2 className="font-title text-[18px] font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? `تأجيل الطلب ${reschedulingItem.id}`
                      : `Reporter la demande ${reschedulingItem.id}`}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setReschedulingItem(null)}
                  aria-label="Fermer"
                  className="p-1 rounded hover:bg-light-surface-container cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                {reschedulingItem.name} — {reschedulingItem.specialty}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold">
                    {lang === 'ar' ? 'التاريخ الجديد' : 'Nouvelle date'}
                  </span>
                  <input
                    type="date"
                    value={rescheduleDate}
                    onChange={(e) => setRescheduleDate(e.target.value)}
                    className="px-3 py-2 rounded border border-light-outline-variant text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold">
                    {lang === 'ar' ? 'التوقيت الجديد' : 'Nouvel horaire'}
                  </span>
                  <input
                    type="time"
                    value={rescheduleTime}
                    onChange={(e) => setRescheduleTime(e.target.value)}
                    className="px-3 py-2 rounded border border-light-outline-variant text-[14px]"
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReschedulingItem(null)}
                  className="px-4 py-2 rounded border border-light-outline-variant text-[13px] font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Annuler'}
                </button>
                <button
                  type="button"
                  onClick={confirmReschedule}
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-[13px] font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'حفظ التأجيل' : 'Enregistrer le report'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Doctor Schedule Management (Editable Placeholders synced with Team Page) */}
        <section className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4 shadow-sm">
          <div>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
              {lang === 'ar'
                ? 'تسيير جداول الممارسين (قيد التأكيد)'
                : 'Gestion des plannings praticiens (à confirmer)'}
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant">
              {lang === 'ar'
                ? 'يتيح للأمانة الطبية تعديل أسماء ومواقيت أعضاء الفريق العشرة (ينعكس مباشرة على صفحة الفريق الطبي).'
                : "Permet au secrétariat de définir les noms et créneaux ouverts pour les 10 membres de l'équipe (mis à jour en direct sur la page Équipe médicale)."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doc) => {
              const isEditing = editingDocId === doc.id;
              const schedule = lang === 'ar' ? doc.scheduleAr : doc.scheduleFr;
              return (
                <div
                  key={doc.id}
                  className="border border-light-outline-variant rounded-md p-4 flex flex-col justify-between gap-2 bg-light-surface-container-low"
                >
                  {isEditing ? (
                    <div className="flex flex-col gap-2">
                      <input
                        type="text"
                        value={docNameDraft}
                        onChange={(e) => setDocNameDraft(e.target.value)}
                        className="px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface text-[14px] font-bold"
                        aria-label="Nom du praticien"
                      />
                      <div className="font-body text-[13px] text-light-primary">
                        {lang === 'ar' ? doc.specialtyAr : doc.specialtyFr}
                      </div>
                      <input
                        type="text"
                        value={docScheduleDraft}
                        onChange={(e) => setDocScheduleDraft(e.target.value)}
                        className="px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface font-mono text-[12px]"
                        aria-label="Planning du praticien"
                      />
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => saveEditDoctor(doc.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-light-primary text-light-on-primary text-[12px] font-bold cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'حفظ' : 'Valider'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingDocId(null)}
                          className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface text-[12px] font-bold cursor-pointer"
                        >
                          {lang === 'ar' ? 'إلغاء' : 'Annuler'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-title text-[16px] font-bold text-light-on-surface">
                          {doc.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => startEditDoctor(doc.id, doc.name, schedule)}
                          aria-label={`Modifier ${doc.name}`}
                          className="p-1.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:text-light-primary cursor-pointer shrink-0"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="font-body text-[13px] text-light-primary">
                        {lang === 'ar' ? doc.specialtyAr : doc.specialtyFr}
                      </div>
                      <div className="font-mono text-[12px] text-light-on-surface-variant">
                        {schedule}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Form Messages Inbox */}
        <section className="bg-light-surface border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
              {lang === 'ar'
                ? 'الرسائل الواردة من صفحة الاتصال'
                : 'Messages reçus via le formulaire Contact'}
            </h2>
          </div>

          {messages.length === 0 ? (
            <p className="font-body text-[14px] text-light-on-surface-variant">
              {lang === 'ar'
                ? 'لم يتم تسجيل أي رسالة بعد. أرسل رسالة من صفحة الاتصال لمعاينتها هنا.'
                : 'Aucun message enregistré pour le moment. Envoyez un message depuis la page Contact pour le visualiser ici.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {messages.map((m) => (
                <article
                  key={m.id}
                  className="border border-light-outline-variant rounded-md p-4 bg-light-surface-container-low flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-[15px] font-bold text-light-on-surface">
                      {m.fullName}
                    </span>
                    <span
                      className="font-mono text-[12px] text-light-on-surface-variant tabular-nums"
                      dir="ltr"
                    >
                      {m.phone}
                    </span>
                  </div>
                  <div className="font-label text-[12px] font-bold text-light-primary">
                    {m.subject}
                  </div>
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    {m.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
