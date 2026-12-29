import { useEffect, useState } from 'react';
import { AdviceModal } from './components/AdviceModal';
import { AdviceSection } from './components/AdviceSection';
import { CourseMatcher } from './components/CourseMatcher';
import { CoursesAndSchedule } from './components/CoursesAndSchedule';
import { EnrollmentModal } from './components/EnrollmentModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MiniLabSection } from './components/MiniLabSection';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { TeamSection } from './components/TeamSection';
import { YouTubeSection } from './components/YouTubeSection';
import type {
  AdviceRecord,
  CourseId,
  EnrollmentRecord,
  ScheduleId,
} from './data/academy';

const THEME_STORAGE_KEY = 'campus_ayti_theme';
const ADVICE_STORAGE_KEY = 'campus_ayti_recent_advice_v1';
const ENROLL_STORAGE_KEY = 'campus_ayti_recent_enrollments_v1';

function loadStoredArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  const [adviceOpen, setAdviceOpen] = useState(false);
  const [adviceTopic, setAdviceTopic] = useState<string | undefined>(undefined);
  const [recentAdvice, setRecentAdvice] = useState<AdviceRecord[]>([]);

  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState<CourseId | undefined>(undefined);
  const [enrollSchedule, setEnrollSchedule] = useState<ScheduleId | undefined>(undefined);

  useEffect(() => {
    setRecentAdvice(loadStoredArray<AdviceRecord>(ADVICE_STORAGE_KEY));
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const openAdviceModal = (topic?: string) => {
    setAdviceTopic(topic);
    setAdviceOpen(true);
  };

  const openEnrollModal = (course?: CourseId, schedule?: ScheduleId) => {
    setEnrollCourse(course);
    setEnrollSchedule(schedule);
    setEnrollOpen(true);
  };

  const handleAdviceSubmitted = (record: AdviceRecord) => {
    setRecentAdvice((prev) => {
      const next = [record, ...prev].slice(0, 5);
      try {
        window.localStorage.setItem(ADVICE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleEnrollmentSubmitted = (record: EnrollmentRecord) => {
    try {
      const prev = loadStoredArray<EnrollmentRecord>(ENROLL_STORAGE_KEY);
      const next = [record, ...prev].slice(0, 5);
      window.localStorage.setItem(ENROLL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
      <ScrollProgressBar />

      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenAdvice={() => openAdviceModal()}
        onOpenEnroll={() => openEnrollModal()}
      />

      <main className="flex-1">
        <Hero
          isDark={isDark}
          onOpenEnroll={() => openEnrollModal()}
          onOpenAdvice={() => openAdviceModal()}
        />

        <CoursesAndSchedule
          onEnrollWithPreset={(courseId, scheduleId) =>
            openEnrollModal(courseId, scheduleId)
          }
        />

        <MiniLabSection />

        <CourseMatcher
          onSelectCourse={(courseId) => openEnrollModal(courseId, 'odd')}
        />

        <YouTubeSection />

        <TeamSection />

        <AdviceSection
          onOpenAdvice={(topic) => openAdviceModal(topic)}
          recentAdvice={recentAdvice}
        />

        <LocationSection onOpenEnroll={() => openEnrollModal()} />
      </main>

      <Footer
        onOpenAdvice={() => openAdviceModal()}
        onOpenEnroll={() => openEnrollModal()}
      />

      <AdviceModal
        open={adviceOpen}
        initialTopic={adviceTopic}
        onClose={() => setAdviceOpen(false)}
        onSubmitted={handleAdviceSubmitted}
      />

      <EnrollmentModal
        open={enrollOpen}
        initialCourse={enrollCourse}
        initialSchedule={enrollSchedule}
        onClose={() => setEnrollOpen(false)}
        onSubmitted={handleEnrollmentSubmitted}
      />
    </div>
  );
}
