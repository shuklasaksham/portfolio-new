import { lazy, Suspense, useCallback, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Home from './a3/Home';
import { popupFor, type PopupState } from './a3/popup';
import { ResumeModal } from './a3/ResumeModal';
import { useRouteScroll } from './a3/scroll';
import { WorkModal } from './a3/WorkModal';

const About = lazy(() => import('./a3/About'));
const Resume = lazy(() => import('./a3/Resume'));
const NotFound = lazy(() => import('./a3/NotFound'));

const TITLES: Record<string, string> = {
  '/': 'Saksham Shukla — Product Designer',
  '/about': 'About — Saksham Shukla',
  '/posts': 'Posts — Saksham Shukla',
  '/reviews': 'Reviews — Saksham Shukla',
  '/resume': 'Résumé — Saksham Shukla',
  '/resume/print': 'Résumé — Saksham Shukla',
};

export default function App() {
  const location = useLocation();
  const path = location.pathname;
  const pathname = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const navigate = useNavigate();
  useRouteScroll();

  // Case studies and the résumé open as popups over the page they were opened from (or the
  // work grid when opened directly); closing goes back to where the visitor was.
  const { isResume, openCase } = popupFor(pathname);
  const state = location.state as PopupState | null;
  const hasBg = !!state?.bg;
  const closing = useRef(false); // a double tap on Close must not go back twice
  useEffect(() => { closing.current = false; }, [location.key]);
  const closePopup = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (hasBg) navigate(-1);
    else navigate('/');
  }, [hasBg, navigate]);

  useEffect(() => {
    document.title = openCase ? `${openCase.name} — Saksham Shukla` : (TITLES[pathname] ?? 'Not found — Saksham Shukla');
  }, [pathname, openCase]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page" style={{ minHeight: '100vh' }} />}>
          <Routes location={isResume || openCase ? (state?.bg ?? '/') : location}>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<Home tab="posts" />} />
            <Route path="/reviews" element={<Home tab="reviews" />} />
            <Route path="/work" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume/print" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {isResume && <ResumeModal onClose={closePopup} />}
      {openCase && <WorkModal key={openCase.slug} c={openCase} onClose={closePopup} initialTab={state?.tab === 'build' ? 'build' : 'overview'} />}
    </>
  );
}
