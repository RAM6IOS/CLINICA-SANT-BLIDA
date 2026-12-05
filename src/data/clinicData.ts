import {
  AppointmentRequest,
  BookingDateOption,
  BookingTimeOption,
  DoctorProfile,
  SpecialtyItem,
} from '../types';

export const CLINIC_IMAGES = {
  logo: '/assets/aistudio/download__1__79789439.jpeg',
  hero: '/src/assets/images/hero_diagnostic_center_1796501288379.jpg',
  imaging: '/src/assets/images/imaging_radiology_1796501289224.jpg',
  ultrasound: '/src/assets/images/ultrasound_consultation_1796501289298.jpg',
  lab: '/src/assets/images/medical_lab_1796501290927.jpg',
  exterior: '/src/assets/images/center_exterior_1796501290270.jpg',
} as const;

export const CLINIC_INFO = {
  brandName: 'CLINICA SANTÉ BLIDA',
  addressFr: 'Cité des Frères Hadji, N°4, Bab Dzair, Blida, Algérie',
  addressAr: 'حي الإخوة حاجي، رقم 4، باب الجزائر، البليدة، الجزائر',
  phonePlaceholder: '+213 (0) 25 XX XX XX',
  phoneSecondaryPlaceholder: '+213 (0) 5XX XX XX XX',
  facebookUrl: 'https://www.facebook.com/share/1EZFuVFSjp/',
};

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'medecine-nucleaire',
    anchor: 'medecine-nucleaire',
    nameFr: 'Médecine nucléaire',
    nameAr: 'الطب النووي',
    category: 'Diagnostic',
    categoryAr: 'التشخيص',
    descriptionFr:
      '[Description du service de médecine nucléaire à valider et approuver par la direction médicale de Clinica Santé Blida.]',
    descriptionAr:
      '[وصف مصلحة الطب النووي قيد المراجعة والاعتماد من طرف الإدارة الطبية لكلينيكا سانتي البليدة.]',
    iconKey: 'science',
  },
  {
    id: 'scintigraphie',
    anchor: 'scintigraphie',
    nameFr: 'Scintigraphie',
    nameAr: 'التصوير الومضاني',
    category: 'Diagnostic',
    categoryAr: 'التشخيص',
    descriptionFr:
      '[Description des examens scintigraphiques et consignes de préparation à approuver par la clinique.]',
    descriptionAr:
      '[وصف فحوصات التصوير الومضاني وتعليمات التحضير قيد الاعتماد من طرف العيادة.]',
    iconKey: 'flare',
  },
  {
    id: 'radiologie',
    anchor: 'radiologie',
    nameFr: 'Radiologie conventionnelle',
    nameAr: 'الأشعة التقليدية',
    category: 'Imagerie',
    categoryAr: 'التصوير الطبي',
    descriptionFr:
      '[Description du service de radiologie conventionnelle à confirmer par la direction médicale.]',
    descriptionAr:
      '[وصف مصلحة الأشعة التقليدية قيد التأكيد من طرف الإدارة الطبية.]',
    iconKey: 'radiology',
  },
  {
    id: 'scanner',
    anchor: 'scanner',
    nameFr: 'Scanner (TDM)',
    nameAr: 'السكانير (TDM)',
    category: 'Imagerie',
    categoryAr: 'التصوير الطبي',
    descriptionFr:
      '[Description du service de tomodensitométrie (TDM) et modalités de rendez-vous à approuver par la clinique.]',
    descriptionAr:
      '[وصف مصلحة التصوير المقطعي المحوسب (السكانير) وإجراءات المواعيد قيد الاعتماد من طرف العيادة.]',
    iconKey: 'scanner',
  },
  {
    id: 'echographie',
    anchor: 'echographie',
    nameFr: 'Échographie et Doppler',
    nameAr: 'الإيكوغرافيا والدوبلر',
    category: 'Explorations',
    categoryAr: 'الفحوصات الوظيفية',
    descriptionFr:
      "[Description des examens d'échographie et Doppler à valider par la clinique.]",
    descriptionAr:
      '[وصف فحوصات الإيكوغرافيا والدوبلر قيد المصادقة من طرف العيادة.]',
    iconKey: 'ultrasound',
  },
  {
    id: 'analyses',
    anchor: 'analyses',
    nameFr: 'Analyses médicales',
    nameAr: 'التحاليل الطبية',
    category: 'Biologie',
    categoryAr: 'البيولوجيا الطبية',
    descriptionFr:
      "[Description du laboratoire d'analyses médicales et horaires de prélèvement à confirmer par la clinique.]",
    descriptionAr:
      '[وصف مخبر التحاليل الطبية ومواقيت سحب العينات قيد التأكيد من طرف العيادة.]',
    iconKey: 'lab',
  },
  {
    id: 'medecine-generale',
    anchor: 'medecine-generale',
    nameFr: 'Médecine générale',
    nameAr: 'الطب العام',
    category: 'Consultation',
    categoryAr: 'الاستشارات',
    descriptionFr:
      '[Description des consultations de médecine générale à valider par la clinique.]',
    descriptionAr: '[وصف استشارات الطب العام قيد المصادقة من طرف العيادة.]',
    iconKey: 'stethoscope',
  },
  {
    id: 'medecine-interne',
    anchor: 'medecine-interne',
    nameFr: 'Médecine interne',
    nameAr: 'الطب الداخلي',
    category: 'Consultation',
    categoryAr: 'الاستشارات',
    descriptionFr:
      '[Description des consultations de médecine interne à valider par la clinique.]',
    descriptionAr: '[وصف استشارات الطب الداخلي قيد المصادقة من طرف العيادة.]',
    iconKey: 'notes',
  },
  {
    id: 'orthopedie',
    anchor: 'orthopedie',
    nameFr: 'Orthopédie',
    nameAr: 'جراحة العظام',
    category: 'Consultation',
    categoryAr: 'الاستشارات',
    descriptionFr:
      "[Description des consultations d'orthopédie à valider par la clinique.]",
    descriptionAr: '[وصف استشارات طب العظام قيد المصادقة من طرف العيادة.]',
    iconKey: 'orthopedics',
  },
  {
    id: 'pediatrie',
    anchor: 'pediatrie',
    nameFr: 'Pédiatrie',
    nameAr: 'طب الأطفال',
    category: 'Consultation',
    categoryAr: 'الاستشارات',
    descriptionFr:
      '[Description des consultations de pédiatrie à valider par la clinique.]',
    descriptionAr: '[وصف استشارات طب الأطفال قيد المصادقة من طرف العيادة.]',
    iconKey: 'pediatrics',
  },
  {
    id: 'pneumologie',
    anchor: 'pneumologie',
    nameFr: 'Pneumologie',
    nameAr: 'طب الأمراض الصدرية',
    category: 'Consultation',
    categoryAr: 'الاستشارات',
    descriptionFr:
      '[Description des consultations de pneumologie à valider par la clinique.]',
    descriptionAr:
      '[وصف استشارات الأمراض الصدرية قيد المصادقة من طرف العيادة.]',
    iconKey: 'pulmonology',
  },
  {
    id: 'urgences-medicales',
    anchor: 'urgences',
    nameFr: 'Urgences médicales (24h/24)',
    nameAr: 'الاستعجالات الطبية (24/24)',
    category: 'Urgences',
    categoryAr: 'الاستعجالات',
    descriptionFr:
      "Service d'urgences indiqué 24h/24 selon les annuaires publics. Aucune prise de rendez-vous en ligne : appelez directement le standard d'urgence.",
    descriptionAr:
      'مصلحة استعجالات متوفرة 24/24 حسب الأدلة العمومية. لا يوجد حجز موعد عبر الإنترنت: اتصلوا مباشرة برقم الاستعجالات.',
    iconKey: 'emergency',
    isEmergency: true,
  },
];

export const INITIAL_DOCTORS: DoctorProfile[] = [
  {
    id: 1,
    name: 'Dr. [Nom à confirmer 01]',
    specialtyFr: 'Médecine nucléaire',
    specialtyAr: 'الطب النووي',
    scheduleFr: 'Dim–Jeu : 08:30–16:00 [À confirmer]',
    scheduleAr: 'الأحد–الخميس: 08:30–16:00 [قيد التأكيد]',
  },
  {
    id: 2,
    name: 'Dr. [Nom à confirmer 02]',
    specialtyFr: 'Radiologie & Scanner (TDM)',
    specialtyAr: 'الأشعة والسكانير (TDM)',
    scheduleFr: 'Dim–Jeu : 08:30–16:00 [À confirmer]',
    scheduleAr: 'الأحد–الخميس: 08:30–16:00 [قيد التأكيد]',
  },
  {
    id: 3,
    name: 'Dr. [Nom à confirmer 03]',
    specialtyFr: 'Échographie et Doppler',
    specialtyAr: 'الإيكوغرافيا والدوبلر',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 4,
    name: 'Dr. [Nom à confirmer 04]',
    specialtyFr: 'Analyses médicales',
    specialtyAr: 'التحاليل الطبية',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 5,
    name: 'Dr. [Nom à confirmer 05]',
    specialtyFr: 'Médecine générale',
    specialtyAr: 'الطب العام',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 6,
    name: 'Dr. [Nom à confirmer 06]',
    specialtyFr: 'Médecine interne',
    specialtyAr: 'الطب الداخلي',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 7,
    name: 'Dr. [Nom à confirmer 07]',
    specialtyFr: 'Orthopédie',
    specialtyAr: 'جراحة العظام',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 8,
    name: 'Dr. [Nom à confirmer 08]',
    specialtyFr: 'Pédiatrie',
    specialtyAr: 'طب الأطفال',
    scheduleFr: 'Sur confirmation secrétariat',
    scheduleAr: 'حسب تأكيد الأمانة الطبية',
  },
  {
    id: 9,
    name: 'Dr. [Nom à confirmer 09]',
    specialtyFr: 'Pneumologie',
    specialtyAr: 'طب الأمراض الصدرية',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
  {
    id: 10,
    name: 'Dr. [Nom à confirmer 10]',
    specialtyFr: 'Médecine générale',
    specialtyAr: 'الطب العام',
    scheduleFr: 'Horaires : à confirmer par la clinique',
    scheduleAr: 'المواقيت: قيد التأكيد من طرف العيادة',
  },
];

export const BOOKING_SPECIALTIES = SPECIALTIES.filter((s) => !s.isEmergency);

export function getDoctorSpecialtyMatch(specialtyNameFr: string, doctor: DoctorProfile): boolean {
  if (
    specialtyNameFr === 'Médecine nucléaire' ||
    specialtyNameFr === 'Scintigraphie'
  ) {
    return doctor.specialtyFr === 'Médecine nucléaire';
  }
  if (
    specialtyNameFr === 'Radiologie conventionnelle' ||
    specialtyNameFr === 'Scanner (TDM)'
  ) {
    return doctor.specialtyFr === 'Radiologie & Scanner (TDM)';
  }
  return doctor.specialtyFr === specialtyNameFr;
}

export const BOOKING_DATES: BookingDateOption[] = [
  { labelFr: 'Dim. 06 Déc.', labelAr: 'الأحد 06 ديسمبر', value: '2026-12-06', available: true },
  { labelFr: 'Lun. 07 Déc.', labelAr: 'الإثنين 07 ديسمبر', value: '2026-12-07', available: true },
  { labelFr: 'Mar. 08 Déc.', labelAr: 'الثلاثاء 08 ديسمبر', value: '2026-12-08', available: false },
  { labelFr: 'Mer. 09 Déc.', labelAr: 'الأربعاء 09 ديسمبر', value: '2026-12-09', available: true },
  { labelFr: 'Jeu. 10 Déc.', labelAr: 'الخميس 10 ديسمبر', value: '2026-12-10', available: true },
  { labelFr: 'Ven. 11 Déc.', labelAr: 'الجمعة 11 ديسمبر', value: '2026-12-11', available: false },
  { labelFr: 'Sam. 12 Déc.', labelAr: 'السبت 12 ديسمبر', value: '2026-12-12', available: true },
];

export const BOOKING_TIMES: BookingTimeOption[] = [
  { label: '08:30', available: true },
  { label: '09:30', available: false },
  { label: '10:30', available: true },
  { label: '11:30', available: true },
  { label: '14:00', available: false },
  { label: '15:00', available: true },
  { label: '16:00', available: true },
];

export const INITIAL_APPOINTMENTS: AppointmentRequest[] = [
  {
    id: 'DEM-101',
    name: 'Patient Démo A',
    phone: '0550 XX XX 01',
    specialty: 'Scanner (TDM)',
    doctor: 'Dr. [Nom à confirmer 02]',
    date: '2026-12-07',
    time: '10:30',
    status: 'pending',
    createdAt: '2026-12-05T09:15:00Z',
  },
  {
    id: 'DEM-102',
    name: 'Patient Démo B',
    phone: '0661 XX XX 02',
    specialty: 'Pédiatrie',
    doctor: 'Dr. [Nom à confirmer 08]',
    date: '2026-12-07',
    time: '11:30',
    status: 'pending',
    createdAt: '2026-12-05T09:42:00Z',
  },
  {
    id: 'DEM-103',
    name: 'Patient Démo C',
    phone: '0770 XX XX 03',
    specialty: 'Échographie et Doppler',
    doctor: 'Dr. [Nom à confirmer 03]',
    date: '2026-12-06',
    time: '09:30',
    status: 'approved',
    createdAt: '2026-12-04T14:20:00Z',
  },
  {
    id: 'DEM-104',
    name: 'Patient Démo D',
    phone: '0552 XX XX 04',
    specialty: 'Analyses médicales',
    doctor: 'Dr. [Nom à confirmer 04]',
    date: '2026-12-06',
    time: '08:30',
    status: 'approved',
    createdAt: '2026-12-04T16:05:00Z',
  },
  {
    id: 'DEM-105',
    name: 'Patient Démo E',
    phone: '0663 XX XX 05',
    specialty: 'Médecine interne',
    doctor: 'Dr. [Nom à confirmer 06]',
    date: '2026-12-09',
    time: '15:00',
    status: 'rescheduled',
    createdAt: '2026-12-03T11:30:00Z',
  },
  {
    id: 'DEM-106',
    name: 'Patient Démo F',
    phone: '0771 XX XX 06',
    specialty: 'Scanner (TDM)',
    doctor: 'Dr. [Nom à confirmer 02]',
    date: '2026-12-08',
    time: '14:00',
    status: 'rejected',
    createdAt: '2026-12-03T08:50:00Z',
  },
];
