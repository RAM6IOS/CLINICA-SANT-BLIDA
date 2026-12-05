export type Language = 'fr' | 'ar';

export type PageId =
  | 'accueil'
  | 'a-propos'
  | 'specialites'
  | 'equipe-medicale'
  | 'rendez-vous'
  | 'contact'
  | 'admin';

export type SpecialtyCategory =
  | 'Diagnostic'
  | 'Imagerie'
  | 'Explorations'
  | 'Biologie'
  | 'Consultation'
  | 'Urgences';

export interface SpecialtyItem {
  id: string;
  anchor: string;
  nameFr: string;
  nameAr: string;
  category: SpecialtyCategory;
  categoryAr: string;
  descriptionFr: string;
  descriptionAr: string;
  iconKey:
    | 'science'
    | 'flare'
    | 'radiology'
    | 'scanner'
    | 'ultrasound'
    | 'lab'
    | 'stethoscope'
    | 'notes'
    | 'orthopedics'
    | 'pediatrics'
    | 'pulmonology'
    | 'emergency';
  isEmergency?: boolean;
}

export interface DoctorProfile {
  id: number;
  name: string;
  specialtyFr: string;
  specialtyAr: string;
  scheduleFr: string;
  scheduleAr: string;
}

export type AppointmentStatus = 'pending' | 'approved' | 'rescheduled' | 'rejected';

export interface AppointmentRequest {
  id: string;
  name: string;
  phone: string;
  specialty: string;
  doctor: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface BookingDateOption {
  labelFr: string;
  labelAr: string;
  value: string;
  available: boolean;
}

export interface BookingTimeOption {
  label: string;
  available: boolean;
}
