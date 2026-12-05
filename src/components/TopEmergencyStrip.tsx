import { Siren } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

interface TopEmergencyStripProps {
  variant?: 'default' | 'booking';
}

export function TopEmergencyStrip({ variant = 'default' }: TopEmergencyStripProps) {
  const { t, navigate } = useClinic();

  return (
    <div className="bg-light-error-container text-light-on-error-container border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs md:text-[13px]">
          <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-bold">
            {variant === 'booking' ? t('top_emergency_booking') : t('top_emergency')}
          </span>
          <span className="font-mono text-[13px] font-medium tabular-nums" dir="ltr">
            {CLINIC_INFO.phonePlaceholder}{' '}
            {variant === 'booking' ? t('emergency_call_suffix') : ''}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate('contact')}
          className="text-xs font-bold underline hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          {variant === 'booking' ? t('top_emergency_contacts') : t('top_emergency_link')}
        </button>
      </div>
    </div>
  );
}
