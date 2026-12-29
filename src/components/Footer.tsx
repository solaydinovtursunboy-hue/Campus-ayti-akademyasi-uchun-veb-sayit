import { ACADEMY_LOCATION, TEAM_MEMBERS } from '../data/academy';

interface FooterProps {
  onOpenAdvice: () => void;
  onOpenEnroll: () => void;
}

export function Footer({ onOpenAdvice, onOpenEnroll }: FooterProps) {
  return (
    <footer className="bg-slate-900 dark:bg-[#040711] text-slate-300 border-t border-slate-800 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              CAMPUS AYTI
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              {ACADEMY_LOCATION.region}, {ACADEMY_LOCATION.district}. {ACADEMY_LOCATION.landmark}. Robototexnika va boshlang‘ich dasturlash akademiyasi.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
              <button
                type="button"
                onClick={onOpenEnroll}
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Kursga yozilish
              </button>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <button
                type="button"
                onClick={onOpenAdvice}
                className="text-slate-200 hover:text-white transition-colors"
              >
                Maslahat berish
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Bo‘limlar</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Bosh sahifa
                </a>
              </li>
              <li>
                <a href="#kurslar" className="hover:text-white transition-colors">
                  Kurslar
                </a>
              </li>
              <li>
                <a href="#darsliklar" className="hover:text-white transition-colors">
                  YouTube Darsliklar
                </a>
              </li>
              <li>
                <a href="#jamoa" className="hover:text-white transition-colors">
                  Jamoa
                </a>
              </li>
              <li>
                <a href="#maslahat" className="hover:text-white transition-colors">
                  Maslahat
                </a>
              </li>
            </ul>
          </div>

          {/* Team Summary */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Jamoa</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TEAM_MEMBERS.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center justify-between gap-4 border-b border-slate-800 pb-2"
                >
                  <span className="font-medium text-slate-200">{member.name}</span>
                  <span className="text-slate-400">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CAMPUS AYTI. Barcha huquqlar himoyalangan.</p>
          <p>{ACADEMY_LOCATION.region} · {ACADEMY_LOCATION.district}</p>
        </div>
      </div>
    </footer>
  );
}
