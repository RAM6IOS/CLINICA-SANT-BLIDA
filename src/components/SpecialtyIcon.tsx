import {
  Activity,
  Baby,
  Bone,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  Radiation,
  Scan,
  Siren,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react';
import { SpecialtyItem } from '../types';

interface SpecialtyIconProps {
  iconKey: SpecialtyItem['iconKey'];
  className?: string;
}

export function SpecialtyIcon({ iconKey, className = 'w-5 h-5' }: SpecialtyIconProps) {
  switch (iconKey) {
    case 'science':
      return <Radiation className={className} aria-hidden="true" />;
    case 'flare':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'radiology':
      return <Activity className={className} aria-hidden="true" />;
    case 'scanner':
      return <Scan className={className} aria-hidden="true" />;
    case 'ultrasound':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'lab':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'notes':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'orthopedics':
      return <Bone className={className} aria-hidden="true" />;
    case 'pediatrics':
      return <Baby className={className} aria-hidden="true" />;
    case 'pulmonology':
      return <Wind className={className} aria-hidden="true" />;
    case 'emergency':
      return <Siren className={className} aria-hidden="true" />;
  }
}
