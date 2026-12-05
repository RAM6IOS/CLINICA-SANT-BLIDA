import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_DOCTORS,
} from '../data/clinicData';
import { TRANSLATIONS } from '../data/translations';
import {
  AppointmentRequest,
  AppointmentStatus,
  ContactMessage,
  DoctorProfile,
  Language,
  PageId,
} from '../types';

interface NavigateOptions {
  specialty?: string;
  doctor?: string;
  anchor?: string;
}

interface ClinicContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  currentPage: PageId;
  navigate: (page: PageId, options?: NavigateOptions) => void;
  appointments: AppointmentRequest[];
  addAppointment: (input: {
    name: string;
    phone: string;
    specialty: string;
    doctor: string;
    date: string;
    time: string;
  }) => AppointmentRequest;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  rescheduleAppointment: (id: string, date: string, time: string) => void;
  doctors: DoctorProfile[];
  updateDoctor: (id: number, updates: Partial<DoctorProfile>) => void;
  messages: ContactMessage[];
  addMessage: (input: {
    fullName: string;
    phone: string;
    subject: string;
    message: string;
  }) => ContactMessage;
  resetDemoData: () => void;
  preselectedSpecialty: string | null;
  preselectedDoctor: string | null;
  clearBookingPreselection: () => void;
}

const STORAGE_KEYS = {
  appointments: 'clinica_blida_appointments_v1',
  doctors: 'clinica_blida_doctors_v1',
  messages: 'clinica_blida_messages_v1',
  lang: 'clinica_blida_lang_v1',
};

const VALID_PAGES: PageId[] = [
  'accueil',
  'a-propos',
  'specialites',
  'equipe-medicale',
  'rendez-vous',
  'contact',
  'admin',
];

function parseHashToPage(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('#')[0] as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'accueil';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export function ClinicProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = loadFromStorage<string>(STORAGE_KEYS.lang, 'fr');
    return saved === 'ar' ? 'ar' : 'fr';
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHashToPage());

  const [appointments, setAppointments] = useState<AppointmentRequest[]>(() =>
    loadFromStorage<AppointmentRequest[]>(STORAGE_KEYS.appointments, INITIAL_APPOINTMENTS)
  );

  const [doctors, setDoctors] = useState<DoctorProfile[]>(() =>
    loadFromStorage<DoctorProfile[]>(STORAGE_KEYS.doctors, INITIAL_DOCTORS)
  );

  const [messages, setMessages] = useState<ContactMessage[]>(() =>
    loadFromStorage<ContactMessage[]>(STORAGE_KEYS.messages, [])
  );

  const [preselectedSpecialty, setPreselectedSpecialty] = useState<string | null>(null);
  const [preselectedDoctor, setPreselectedDoctor] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
    } catch {
      // ignore storage errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(doctors));
    } catch {
      // ignore storage errors
    }
  }, [doctors]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[lang][key] ?? TRANSLATIONS.fr[key] ?? key;
  };

  const navigate = (page: PageId, options?: NavigateOptions) => {
    if (options?.specialty) {
      setPreselectedSpecialty(options.specialty);
    }
    if (options?.doctor) {
      setPreselectedDoctor(options.doctor);
    }

    setCurrentPage(page);
    const targetHash = `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (options?.anchor) {
      window.setTimeout(() => {
        const target = document.getElementById(options.anchor!);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addAppointment = (input: {
    name: string;
    phone: string;
    specialty: string;
    doctor: string;
    date: string;
    time: string;
  }): AppointmentRequest => {
    const existingNums = appointments
      .map((a) => parseInt(a.id.replace('DEM-', ''), 10))
      .filter((n) => !Number.isNaN(n));
    const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : 107;
    const created: AppointmentRequest = {
      id: `DEM-${nextNum}`,
      name: input.name,
      phone: input.phone,
      specialty: input.specialty,
      doctor: input.doctor,
      date: input.date,
      time: input.time,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [created, ...prev]);
    return created;
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const rescheduleAppointment = (id: string, date: string, time: string) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, date, time, status: 'rescheduled' } : item
      )
    );
  };

  const updateDoctor = (id: number, updates: Partial<DoctorProfile>) => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, ...updates } : doc))
    );
  };

  const addMessage = (input: {
    fullName: string;
    phone: string;
    subject: string;
    message: string;
  }): ContactMessage => {
    const created: ContactMessage = {
      id: `MSG-${Date.now().toString().slice(-4)}`,
      fullName: input.fullName,
      phone: input.phone,
      subject: input.subject || 'Renseignement général',
      message: input.message,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [created, ...prev]);
    return created;
  };

  const resetDemoData = () => {
    setAppointments(INITIAL_APPOINTMENTS);
    setDoctors(INITIAL_DOCTORS);
    setMessages([]);
  };

  const clearBookingPreselection = () => {
    setPreselectedSpecialty(null);
    setPreselectedDoctor(null);
  };

  return (
    <ClinicContext.Provider
      value={{
        lang,
        setLang,
        t,
        currentPage,
        navigate,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        rescheduleAppointment,
        doctors,
        updateDoctor,
        messages,
        addMessage,
        resetDemoData,
        preselectedSpecialty,
        preselectedDoctor,
        clearBookingPreselection,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return ctx;
}
