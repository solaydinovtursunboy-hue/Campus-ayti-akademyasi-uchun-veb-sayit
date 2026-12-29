import { ArrowUpRight, CalendarDays, Check, Code2, Cpu } from 'lucide-react';
import { useState } from 'react';
import {
  COURSES,
  MONTHLY_TUITION_UZS,
  SCHEDULE_OPTIONS,
  formatUZS,
  type CourseId,
  type ScheduleId,
} from '../data/academy';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

interface CoursesAndScheduleProps {
  onEnrollWithPreset: (courseId: CourseId, scheduleId?: ScheduleId) => void;
}

export function CoursesAndSchedule({ onEnrollWithPreset }: CoursesAndScheduleProps) {
  const headerReveal = useReveal();
  const scheduleReveal = useReveal();
  const [selectedMonths, setSelectedMonths] = useState<Record<CourseId, number>>({
    robotics: 0,
    programming: 0,
  });
  const [activeSchedule, setActiveSchedule] = useState<ScheduleId>('odd');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentSchedule =
    SCHEDULE_OPTIONS.find((item) => item.id === activeSchedule) ?? SCHEDULE_OPTIONS[0];

  return (
    <section
      id="kurslar"
      className="relative bg-white dark:bg-[#070b17] py-20 sm:py-24 border-y border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div
          ref={headerReveal.ref}
          className={`max-w-2xl reveal-base ${headerReveal.visible ? 'reveal-visible' : ''}`}
        >
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
            Ta’lim yo‘nalishlari
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Amaliy natijaga yo‘naltirilgan ikkita asosiy kurs
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Bento-grid formatidagi o‘quv dasturi: nazariyadan ko‘ra ko‘proq sxema yig‘ish, kod yozish va loyiha taqdimotlari.
          </p>
        </div>

        {/* Bento Grid: 2 Course Cards + Wide Interactive Schedule & Price Card */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {COURSES.map((course) => {
            const activeMonthIndex = selectedMonths[course.id];
            const activeModule = course.modules[activeMonthIndex];
            const Icon = course.id === 'robotics' ? Cpu : Code2;

            return (
              <TiltCard key={course.id} maxTilt={3.5} className="rounded-2xl flex">
                <article className="flex flex-col w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/65 backdrop-blur-xl overflow-hidden transition-colors hover:border-cyan-500/50 dark:hover:border-cyan-400/50">
                  {/* Course Visual */}
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    {!failedImages[course.id] ? (
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [course.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-6">
                        <Icon className="w-10 h-10 text-cyan-400 mb-2" />
                        <span className="font-display font-semibold">{course.title}</span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-slate-100">
                      <span>
                        {course.ageRange}{' '}
                        <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>{' '}
                        {course.formatLabel}
                      </span>
                      <span className="font-mono text-cyan-300 tabular-nums">
                        {formatUZS(MONTHLY_TUITION_UZS)}
                      </span>
                    </div>
                  </div>

                  {/* Course Body */}
                  <div className="flex-1 flex flex-col p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {course.index}. {course.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                      {course.subtitle}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Interactive 3-Month Switcher */}
                    <div className="mt-6 pt-5 border-t border-slate-200/90 dark:border-slate-800">
                      <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-950/80 rounded-lg border border-transparent dark:border-slate-800">
                        {course.modules.map((mod, idx) => {
                          const isActive = activeMonthIndex === idx;
                          return (
                            <button
                              key={mod.month}
                              type="button"
                              onClick={() =>
                                setSelectedMonths((prev) => ({
                                  ...prev,
                                  [course.id]: idx,
                                }))
                              }
                              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                isActive
                                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-cyan-300 shadow-sm'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {mod.month}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 min-h-[126px]">
                        <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                          {activeModule.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {activeModule.summary}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {activeModule.outcomes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                            >
                              <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="mt-6 pt-5 border-t border-slate-200/90 dark:border-slate-800 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Oylik to‘lov</p>
                        <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                          {formatUZS(MONTHLY_TUITION_UZS)} / oy
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onEnrollWithPreset(course.id, activeSchedule)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-xl hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                      >
                        <span>Yozilish</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        {/* Interactive Schedule & Price Bento Card */}
        <div
          id="jadval"
          ref={scheduleReveal.ref}
          className={`mt-7 rounded-2xl bg-slate-950 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-[#080f1f] dark:to-indigo-950/50 text-white p-7 sm:p-10 border border-slate-800 dark:border-slate-800/90 shadow-xl shadow-slate-900/10 dark:shadow-black/40 reveal-base ${
            scheduleReveal.visible ? 'reveal-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-cyan-400">Narx va haftalik tartib</p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Har ikkala kurs uchun yagona narx
              </h3>
              <p className="mt-4 font-mono text-3xl sm:text-4xl font-bold text-cyan-400 tabular-nums">
                {formatUZS(MONTHLY_TUITION_UZS)}
                <span className="font-sans text-base font-normal text-slate-300"> / oy</span>
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Haftada 3 kun asosiy amaliy mashg‘ulotlar</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>Yakshanba kuni qo‘shimcha bonus amaliyot va loyiha ishi</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Barcha o‘quv materiallari va taqdimotlar kiritilgan</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <CalendarDays className="w-4 h-4 text-cyan-400" />
                  <span>Qulay guruh kunlarini tanlang</span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
                  {SCHEDULE_OPTIONS.map((option) => {
                    const isSelected = option.id === activeSchedule;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setActiveSchedule(option.id)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isSelected
                            ? 'bg-cyan-400 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {option.id === 'odd' ? 'Toq kunlar' : 'Juft kunlar'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-slate-400">Asosiy dars kunlari</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {currentSchedule.days.join(', ')}
                  </p>
                  <p className="mt-3 text-xs font-medium text-slate-400">Bonus kun</p>
                  <p className="mt-1 text-sm font-semibold text-cyan-300">
                    Yakshanba — qo‘shimcha amaliyot kuni
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">Mavjud smenalar</p>
                  <div className="mt-2 space-y-2">
                    {currentSchedule.slots.map((slot) => (
                      <div
                        key={slot}
                        className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-900/90 border border-slate-800 font-mono text-sm text-slate-100 tabular-nums"
                      >
                        <span>{slot}</span>
                        <span className="font-sans text-xs text-slate-400">2 soat</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-slate-300">{currentSchedule.note}</p>
                <button
                  type="button"
                  onClick={() => onEnrollWithPreset('robotics', activeSchedule)}
                  className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-xl hover:brightness-105 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Shu jadvalga yozilish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
