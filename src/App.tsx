import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { Home } from '@/pages/Home';
import { Compare } from '@/pages/Compare';
import { Calculators } from '@/pages/Calculators';
import { Workup } from '@/pages/Workup';
import { Lesson } from '@/pages/Lesson';
import { Quiz } from '@/pages/Quiz';
import { Cases } from '@/pages/Cases';
import { CasePlayer } from '@/pages/CasePlayer';
import { Learn } from '@/pages/Learn';
import { References } from '@/pages/References';
import { Settings } from '@/pages/Settings';
import { VisualLab } from '@/pages/VisualLab';
import { useEffect } from 'react';
import { useAppStore } from '@/store';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const { settings } = useAppStore();

  useEffect(() => {
    // Apply font size
    const root = document.documentElement;
    const fontSizes = {
      small: '14px',
      medium: '16px',
      large: '18px',
    };
    root.style.fontSize = fontSizes[settings.fontSize];

    // Apply reduced motion
    if (settings.reducedMotion) {
      root.style.setProperty('--animation-duration', '0.01ms');
    } else {
      root.style.removeProperty('--animation-duration');
    }
  }, [settings.fontSize, settings.reducedMotion]);

  useEffect(() => {
    const apply = () => {
      const dark =
        settings.theme === 'dark' ||
        (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    apply();
    if (settings.theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [settings.theme]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-background font-sans antialiased">
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        <Header />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 min-w-0 flex flex-col">
            <main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 lg:p-10" role="main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/calculators" element={<Calculators />} />
                <Route path="/workup" element={<Workup />} />
                <Route path="/lab-interpreter" element={<Navigate to="/workup" replace />} />
                <Route path="/cases" element={<Cases />} />
                <Route path="/cases/:id" element={<CasePlayer />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/:id" element={<Lesson />} />
                <Route path="/visual" element={<VisualLab />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/references" element={<References />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
