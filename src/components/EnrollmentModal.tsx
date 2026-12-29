import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  COURSES,
  MONTHLY_TUITION_UZS,
  SCHEDULE_OPTIONS,
  buildEnrollmentShareText,
  formatUZS,
  getTelegramShareUrl,
  type CourseId,
  type EnrollmentRecord,
  type ScheduleId,
} from '../data/academy';

interface EnrollmentModalProps {
  open: boolean;
  initialCourse?: CourseId;
  initialSchedule?: ScheduleId;
  onClose: () => void;
  onSubmitted: (record: EnrollmentRecord) => void;
}

interface EnrollmentErrors {
  studentName?: string;
  age?: string;
  contact?: string;
  courses?: string;
}

const DURATION_OPTIONS = [1, 3, 6] as const;

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function EnrollmentModal({
  open,
  initialCourse,
  initialSchedule,
  onClose,
  onSubmitted,
}: EnrollmentModalProps) {
  const [selectedCourses, setSelectedCourses] = useState<CourseId[]>(['robotics']);
  const [schedule, setSchedule] = useState<ScheduleId>('odd');
  const [months, setMonths] = useState<number>(1);
  const [studentName, setStudentName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<EnrollmentErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<EnrollmentRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmittedRecord(null);
      if (initialCourse) setSelectedCourses([initialCourse]);
      if (initialSchedule) setSchedule(initialSchedule);
      setErrors({});
      setCopied(false);
    }
  }, [open, initialCourse, initialSchedule]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const monthlyTotal = selectedCourses.length * MONTHLY_TUITION_UZS;
  const grandTotal = monthlyTotal * months;

  const toggleCourse = (courseId: CourseId) => {
    setSelectedCourses((prev) => {
      const exists = prev.includes(courseId);
      if (exists) {
        return prev.filter((id) => id !== courseId);
      }
      return [...prev, courseId];
    });
    if (errors.courses) setErrors((prev) => ({ ...prev, courses: undefined }));
  };

  const validate = (): EnrollmentErrors => {
    const next: EnrollmentErrors = {};
    if (selectedCourses.length === 0) {
      next.courses = 'Kamida bitta kursni tanlang.';
    }
    if (studentName.trim().length < 2) {
      next.studentName = 'O‘quvchi ism-familiyasini kiriting.';
    }
    const numericAge = Number(age);
    if (!age.trim() || Number.isNaN(numericAge) || numericAge < 6 || numericAge > 60) {
      next.age = 'Yoshni to‘g‘ri kiriting (6–60).';
    }
    if (contact.trim().length < 5) {
      next.contact = 'Telefon raqam yoki Telegram username kiriting.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record: EnrollmentRecord = {
      id: `enr_${Date.now()}`,
      studentName: studentName.trim(),
      age: age.trim(),
      contact: contact.trim(),
      courses: [...selectedCourses],
      schedule,
      months,
      monthlyTotal,
      grandTotal,
      createdAt: new Date().toLocaleDateString('uz-UZ'),
    };

    setSubmittedRecord(record);
    onSubmitted(record);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setStudentName('');
    setAge('');
    setContact('');
    setErrors({});
    setCopied(false);
  };

  const shareText = submittedRecord
    ? buildEnrollmentShareText(submittedRecord)
    : '';

  const handleCopy = async () => {
    const ok = await copyTextSafely(shareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-4xl my-auto rounded-2xl bg-white dark:bg-[#090f1d] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50 dark:bg-slate-900/70">
          <div>
            <h2
              id="enroll-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              Kursga yozilish
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              CAMPUS AYTI · Oltinko‘l markaziy pochta yaqinida
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submittedRecord ? (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 p-6 sm:p-7 space-y-5">
              {/* Course Selection */}
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  Kursni tanlang (biri yoki ikkalasi)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COURSES.map((course) => {
                    const checked = selectedCourses.includes(course.id);
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => toggleCourse(course.id)}
                        aria-pressed={checked}
                        className={`text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          checked
                            ? 'bg-cyan-50/80 dark:bg-cyan-500/12 border-cyan-500 text-slate-900 dark:text-white'
                            : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display font-semibold text-base text-slate-900 dark:text-white">
                            {course.title}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                              checked
                                ? 'bg-cyan-500 border-cyan-500 text-slate-950'
                                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-slate-600 dark:text-cyan-300 tabular-nums">
                          {formatUZS(MONTHLY_TUITION_UZS)} / oy
                        </p>
                      </button>
                    );
                  })}
                </div>
                {errors.courses && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{errors.courses}</span>
                  </p>
                )}
              </div>

              {/* Schedule + Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    Guruh kunlari
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {SCHEDULE_OPTIONS.map((opt) => {
                      const active = schedule === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSchedule(opt.id)}
                          className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {opt.id === 'odd' ? 'Toq kunlar' : 'Juft kunlar'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    Hisoblash davri
                  </p>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {DURATION_OPTIONS.map((m) => {
                      const active = months === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMonths(m)}
                          className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums ${
                            active
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {m} oy
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Student Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-name"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    O‘quvchi ismi
                  </label>
                  <input
                    id="enroll-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (errors.studentName)
                        setErrors((prev) => ({ ...prev, studentName: undefined }));
                    }}
                    placeholder="Masalan: Jasurbek Alimov"
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.studentName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.studentName && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{errors.studentName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enroll-age"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Yoshi
                  </label>
                  <input
                    id="enroll-age"
                    type="number"
                    min={6}
                    max={60}
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      if (errors.age) setErrors((prev) => ({ ...prev, age: undefined }));
                    }}
                    placeholder="13"
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-900/90 border rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      errors.age ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.age && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{errors.age}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enroll-contact"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Telefon yoki Telegram
                </label>
                <input
                  id="enroll-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact)
                      setErrors((prev) => ({ ...prev, contact: undefined }));
                  }}
                  placeholder="+998 90 123 45 67"
                  className={`w-full min-h-11 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white dark:bg-slate-900/90 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    errors.contact ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.contact && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{errors.contact}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Arizani rasmiylashtirish
                </button>
              </div>
            </div>

            {/* Right: Tuition Calculator Summary */}
            <div className="lg:col-span-5 bg-slate-950 text-white p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <p className="text-xs font-semibold text-cyan-400">To‘lov hisob-kitobi</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  Tanlangan reja
                </h3>

                <div className="mt-5 space-y-3 text-sm border-b border-slate-800 pb-5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400">Kurslar soni</span>
                    <span className="font-mono text-white tabular-nums">
                      {selectedCourses.length} ta
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400">Jadval</span>
                    <span className="text-white text-right">
                      {schedule === 'odd' ? 'Du · Ch · Ju' : 'Se · Pa · Sh'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400">Yakshanba bonus</span>
                    <span className="text-cyan-300 font-medium">Bepul kiritilgan</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-slate-400">Davomiylik</span>
                    <span className="font-mono text-white tabular-nums">{months} oy</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-slate-400">Oylik to‘lov</span>
                    <span className="font-mono text-lg font-semibold text-white tabular-nums">
                      {formatUZS(monthlyTotal)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-slate-200">
                      Jami ({months} oy)
                    </span>
                    <span className="font-mono text-2xl font-bold text-cyan-400 tabular-nums">
                      {formatUZS(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-400 leading-relaxed">
                To‘lov akademiyada ro‘yxatdan o‘tish vaqtida tasdiqlanadi. Arizangizni tayyorlab Telegram orqali yuborishingiz yoki nusxalab olishingiz mumkin.
              </p>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="p-6 sm:p-8">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center mx-auto text-cyan-700 dark:text-cyan-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Ariza tayyorlandi
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {submittedRecord.studentName} uchun oylik to‘lov{' '}
                <strong className="font-mono text-slate-900 dark:text-cyan-300 tabular-nums">
                  {formatUZS(submittedRecord.monthlyTotal)}
                </strong>
                . Quyidagi xabarni nusxalab yoki Telegram orqali ma’muriyatga yuboring.
              </p>
            </div>

            <div className="mt-6 max-w-2xl mx-auto rounded-xl bg-slate-950 text-slate-100 p-5 border border-slate-800">
              <pre className="font-mono text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed text-slate-200">
                {shareText}
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Nusxalandi' : 'Arizani nusxalash'}</span>
              </button>

              <a
                href={getTelegramShareUrl(shareText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg hover:brightness-105 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Telegramda yuborish</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-11 px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Yangi ariza
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
