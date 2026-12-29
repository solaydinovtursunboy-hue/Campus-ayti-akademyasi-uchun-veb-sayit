import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenAdvice: () => void;
  onOpenEnroll: () => void;
}

const NAV_LINKS = [
  { href: '#top', label: 'Bosh sahifa' },
  { href: '#kurslar', label: 'Kurslar' },
  { href: '#darsliklar', label: 'YouTube Darsliklar' },
  { href: '#jamoa', label: 'Jamoa' },
  { href: '#maslahat', label: 'Maslahat' },
];

export function Navbar({
  isDark,
  onToggleTheme,
  onOpenAdvice,
  onOpenEnroll,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-200 border ${
          scrolled
            ? 'bg-white/85 dark:bg-slate-950/82 backdrop-blur-xl border-slate-200/90 dark:border-slate-800/90 shadow-lg shadow-slate-900/5 dark:shadow-black/40'
            : 'bg-white/75 dark:bg-slate-950/65 backdrop-blur-lg border-slate-200/70 dark:border-slate-800/70'
        }`}
      >
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single text element brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            CAMPUS AYTI
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            aria-label="Asosiy menyu"
            className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-indigo-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + prominent glowing Maslahat berish button + mobile menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Yorug‘ rejimga o‘tish' : 'Tungi rejimga o‘tish'}
              title={isDark ? 'Yorug‘ rejim' : 'Tungi rejim'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-cyan-300 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenAdvice}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-[13px] font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)] hover:shadow-[0_0_26px_-2px_rgba(34,211,238,0.85)] hover:brightness-105 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
            >
              Maslahat berish
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-4">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 border-b border-slate-100 dark:border-slate-800/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAdvice();
                  }}
                  className="min-h-11 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-cyan-400 transition-colors whitespace-nowrap"
                >
                  Maslahat berish
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenEnroll();
                  }}
                  className="min-h-11 px-3 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap"
                >
                  Kursga yozilish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
