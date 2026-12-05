import { useState } from 'react';
import { LocateFixed, MapPin, Minus, Plus } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

interface Landmark {
  id: string;
  x: number;
  y: number;
  labelFr: string;
  labelAr: string;
  noteFr: string;
  noteAr: string;
  isPrimary?: boolean;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'clinic',
    x: 245,
    y: 130,
    labelFr: 'Clinica Santé Blida',
    labelAr: 'كلينيكا سانتي البليدة',
    noteFr: 'Cité des Frères Hadji, N°4, Bab Dzair — Accueil principal',
    noteAr: 'حي الإخوة حاجي، رقم 4، باب الجزائر — الاستقبال الرئيسي',
    isPrimary: true,
  },
  {
    id: 'emergencies',
    x: 295,
    y: 162,
    labelFr: 'Entrée Urgences 24h/24',
    labelAr: 'مدخل الاستعجالات 24/24',
    noteFr: 'Accès direct côté est pour prise en charge urgente',
    noteAr: 'مدخل مباشر من الجهة الشرقية للحالات المستعجلة',
  },
  {
    id: 'bab-dzair',
    x: 115,
    y: 88,
    labelFr: 'Carrefour Bab Dzair',
    labelAr: 'مفترق طرق باب الجزائر',
    noteFr: 'Point de repère principal à environ 250 m',
    noteAr: 'معلم رئيسي على بعد حوالي 250 متر',
  },
  {
    id: 'parking',
    x: 175,
    y: 185,
    labelFr: 'Zone de dépose & stationnement',
    labelAr: 'منطقة التوقف وركن السيارات',
    noteFr: 'Accès véhicules le long de la Cité des Frères Hadji',
    noteAr: 'وصول السيارات على طول حي الإخوة حاجي',
  },
];

export function BlidaAccessMap() {
  const { lang } = useClinic();
  const [zoom, setZoom] = useState<number>(1);
  const [activeId, setActiveId] = useState<string>('clinic');

  const activeLandmark =
    LANDMARKS.find((l) => l.id === activeId) || LANDMARKS[0];

  return (
    <div className="border border-light-outline-variant rounded-md overflow-hidden bg-light-surface-container-low">
      <div className="px-4 py-3 bg-light-surface border-b border-light-outline-variant flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-title text-[14px] font-bold text-light-on-surface truncate">
            {lang === 'ar'
              ? 'خريطة الوصول — باب الجزائر، البليدة'
              : 'Plan d’accès — Bab Dzair, Blida'}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
            aria-label={lang === 'ar' ? 'تصغير' : 'Dézoomer'}
            className="w-8 h-8 rounded border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            aria-label={lang === 'ar' ? 'تكبير' : 'Zoomer'}
            className="w-8 h-8 rounded border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setActiveId('clinic');
            }}
            aria-label={lang === 'ar' ? 'توسيط' : 'Recentrer'}
            className="w-8 h-8 rounded border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-primary hover:bg-light-secondary-container cursor-pointer"
          >
            <LocateFixed className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Schematic Interactive Map */}
      <div className="relative h-[230px] overflow-hidden bg-[#EDF3EE]">
        <svg
          viewBox="0 0 440 240"
          className="w-full h-full transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoom})`, transformOrigin: '245px 130px' }}
          role="img"
          aria-label="Plan du quartier Bab Dzair à Blida"
        >
          {/* City Blocks */}
          <rect x="0" y="0" width="440" height="240" fill="#EDF3EE" />
          <rect x="24" y="20" width="95" height="58" rx="6" fill="#E2EBE3" />
          <rect x="145" y="20" width="118" height="58" rx="6" fill="#E2EBE3" />
          <rect x="292" y="20" width="124" height="58" rx="6" fill="#E2EBE3" />
          <rect x="24" y="106" width="84" height="92" rx="6" fill="#E2EBE3" />
          <rect x="136" y="102" width="175" height="96" rx="8" fill="#DCE8DE" />
          <rect x="336" y="106" width="80" height="92" rx="6" fill="#E2EBE3" />

          {/* Roads */}
          <path d="M 0 92 L 440 92" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M 0 212 L 440 212" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M 124 0 L 124 240" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M 322 0 L 322 240" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M 276 92 L 276 212" stroke="#FFFFFF" strokeWidth="8" />

          {/* Road Labels */}
          <text
            x="215"
            y="95"
            textAnchor="middle"
            fill="#404940"
            fontSize="8.5"
            fontFamily="Lato, sans-serif"
            fontWeight="700"
          >
            BAB DZAIR · CITÉ DES FRÈRES HADJI
          </text>
          <text
            x="220"
            y="215"
            textAnchor="middle"
            fill="#707A6F"
            fontSize="7.5"
            fontFamily="Lato, sans-serif"
          >
            BLIDA CENTRE
          </text>

          {/* Clinic Footprint */}
          <rect
            x="220"
            y="116"
            width="62"
            height="42"
            rx="5"
            fill="#FFFFFF"
            stroke="#004C22"
            strokeWidth="2"
          />

          {/* Interactive Pins */}
          {LANDMARKS.map((lm) => {
            const isSelected = lm.id === activeId;
            const fillColor =
              lm.id === 'emergencies'
                ? '#BA1A1A'
                : lm.isPrimary
                ? '#004C22'
                : '#49654D';
            return (
              <g
                key={lm.id}
                className="cursor-pointer"
                onClick={() => setActiveId(lm.id)}
              >
                <circle
                  cx={lm.x}
                  cy={lm.y}
                  r={isSelected ? 11 : 8}
                  fill={fillColor}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <circle cx={lm.x} cy={lm.y} r="3" fill="#FFFFFF" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Landmark Details + Quick Switcher */}
      <div className="p-4 bg-light-surface border-t border-light-outline-variant flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {LANDMARKS.map((lm) => {
            const active = lm.id === activeId;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => setActiveId(lm.id)}
                className={`px-2.5 py-1 rounded text-[12px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {lang === 'ar' ? lm.labelAr : lm.labelFr}
              </button>
            );
          })}
        </div>
        <p className="font-body text-[13px] text-light-on-surface-variant">
          {lang === 'ar' ? activeLandmark.noteAr : activeLandmark.noteFr}
        </p>
      </div>
    </div>
  );
}
