import { ArrowRight, Clock, MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';
import { ACADEMY_LOCATION, MONTHLY_TUITION_UZS, formatUZS } from '../data/academy';
import { useReveal } from '../hooks/useReveal';

interface LocationSectionProps {
  onOpenEnroll: () => void;
}

type LandmarkId = 'campus' | 'post' | 'center';

const LANDMARKS: Record<LandmarkId, { title: string; detail: string }> = {
  campus: {
    title: 'CAMPUS AYTI akademiyasi',
    detail: 'Oltinko‘l tumani markaziy pochtasi yaqinida, asosiy yo‘ldan piyoda qisqa masofada.',
  },
  post: {
    title: 'Markaziy pochta binosi',
    detail: 'Asosiy mo‘ljal. Pochtadan ko‘chaga chiqqanda akademiyaga yo‘l qulay ko‘rinadi.',
  },
  center: {
    title: 'Oltinko‘l markaziy ko‘chasi',
    detail: 'Jamoat transporti va avtomobillar uchun qulay yetib kelish va to‘xtash imkoniyati.',
  },
};

export function LocationSection({ onOpenEnroll }: LocationSectionProps) {
  const reveal = useReveal();
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkId>('campus');

  return (
    <section
      id="manzil"
      className="bg-slate-50 dark:bg-[#050811] py-20 sm:py-24 cyber-grid transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={reveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch reveal-base ${
            reveal.visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Left: Address & Enrollment Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
                Manzil va qabul
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Oltinko‘l tumani, markaziy pochta yaqinida
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Dars xonalarimizga tashrif buyurib, ustozlar bilan tanishishingiz va o‘zingizga mos guruhga yozilishingiz mumkin.
              </p>

              <dl className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Joylashuv
                    </dt>
                    <dd className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white mt-0.5">
                      {ACADEMY_LOCATION.district}, {ACADEMY_LOCATION.region}
                    </dd>
                    <dd className="text-sm text-slate-600 dark:text-slate-400">
                      {ACADEMY_LOCATION.landmark}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Ish vaqti
                    </dt>
                    <dd className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {ACADEMY_LOCATION.hoursMain}
                    </dd>
                    <dd className="text-sm text-slate-600 dark:text-slate-400">
                      {ACADEMY_LOCATION.hoursSunday}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Oylik o‘qish to‘lovi
                </span>
                <span className="font-mono text-xl font-bold text-slate-900 dark:text-cyan-400 tabular-nums">
                  {formatUZS(MONTHLY_TUITION_UZS)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Haftada 3 kun asosiy darslar + Yakshanba qo‘shimcha amaliyot.
              </p>
              <button
                type="button"
                onClick={onOpenEnroll}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] hover:brightness-105 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
              >
                <span>Kursga yozilish va hisoblash</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Interactive Schematic District Map */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-xl shadow-slate-900/10 dark:shadow-black/40">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Navigation className="w-4 h-4 text-cyan-400" />
                <span>Mo‘ljal sxemasi — Oltinko‘l</span>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Nuqtalarni bosib ma’lumot oling
              </span>
            </div>

            <div className="relative flex-1 min-h-[280px] bg-[#040711] p-4 sm:p-6 flex items-center justify-center">
              <svg
                viewBox="0 0 600 320"
                className="w-full h-full max-h-[340px]"
                role="img"
                aria-label="Oltinko'l markaziy pochtasi va CAMPUS AYTI joylashuv sxemasi"
              >
                <rect x="0" y="0" width="600" height="320" fill="#040711" />
                <g fill="#0c1425" stroke="#1e293b" strokeWidth="1">
                  <rect x="28" y="28" width="160" height="90" rx="10" />
                  <rect x="236" y="28" width="150" height="90" rx="10" />
                  <rect x="424" y="28" width="148" height="90" rx="10" />
                  <rect x="28" y="196" width="160" height="96" rx="10" />
                  <rect x="236" y="196" width="336" height="96" rx="10" />
                </g>

                <path
                  d="M0 156 H600 M212 0 V320 M405 0 V156"
                  stroke="#334155"
                  strokeWidth="22"
                />
                <path
                  d="M0 156 H600 M212 0 V320 M405 0 V156"
                  stroke="#64748b"
                  strokeWidth="1.5"
                  strokeDasharray="10 10"
                />

                <path
                  d="M148 118 V156 H320 V222"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                <g
                  onClick={() => setSelectedLandmark('post')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('post');
                  }}
                >
                  <circle
                    cx="148"
                    cy="88"
                    r="20"
                    fill={selectedLandmark === 'post' ? '#0e7490' : '#1e293b'}
                    stroke={selectedLandmark === 'post' ? '#22d3ee' : '#64748b'}
                    strokeWidth="2"
                  />
                  <rect x="139" y="81" width="18" height="14" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
                  <path d="M139 82 L148 89 L157 82" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
                  <text
                    x="148"
                    y="58"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    Markaziy pochta
                  </text>
                </g>

                <g
                  onClick={() => setSelectedLandmark('center')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('center');
                  }}
                >
                  <rect
                    x="430"
                    y="141"
                    width="126"
                    height="30"
                    rx="6"
                    fill={selectedLandmark === 'center' ? '#0e7490' : '#0f172a'}
                    stroke={selectedLandmark === 'center' ? '#22d3ee' : '#475569'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="493"
                    y="160"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    Asosiy ko‘cha
                  </text>
                </g>

                <g
                  onClick={() => setSelectedLandmark('campus')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedLandmark('campus');
                  }}
                >
                  <rect
                    x="252"
                    y="222"
                    width="136"
                    height="48"
                    rx="10"
                    fill={selectedLandmark === 'campus' ? '#22d3ee' : '#0891b2'}
                    stroke="#ecfeff"
                    strokeWidth={selectedLandmark === 'campus' ? '2.5' : '1.5'}
                  />
                  <text
                    x="320"
                    y="245"
                    textAnchor="middle"
                    fill="#020617"
                    fontSize="13.5"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="700"
                  >
                    CAMPUS AYTI
                  </text>
                  <text
                    x="320"
                    y="260"
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    Akademiya binosi
                  </text>
                </g>
              </svg>
            </div>

            <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-display text-sm font-semibold text-cyan-300">
                  {LANDMARKS[selectedLandmark].title}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {LANDMARKS[selectedLandmark].detail}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {(['campus', 'post', 'center'] as LandmarkId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedLandmark(id)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      selectedLandmark === id
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {id === 'campus' ? 'Akademiya' : id === 'post' ? 'Pochta' : 'Ko‘cha'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
