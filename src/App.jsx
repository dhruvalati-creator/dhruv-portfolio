import React, { Component, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import AuroraBackground from './components/AuroraBackground';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ExperiencePage from './pages/ExperiencePage';
import EducationPage from './pages/EducationPage';
import CertificationsPage from './pages/CertificationsPage';
import AchievementsPage from './pages/AchievementsPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected error rendering this page.' };
  }
  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: '' });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <section className="section-shell page-top-section" style={{ textAlign: 'center' }}>
          <div className="container">
            <h1 className="section-title">SOMETHING WENT WRONG.</h1>
            <p className="section-subtitle" style={{ marginInline: 'auto' }}>
              {this.state.message}
            </p>
            <div style={{ marginTop: '1.8rem' }}>
              <Link to="/" className="btn-aurora btn-aurora--primary" onClick={() => this.setState({ hasError: false })}>
                Return Home
              </Link>
            </div>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

function AnimatedRoutes({ onNotify }) {
  const location = useLocation();

  return (
    <RouteErrorBoundary resetKey={location.pathname}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage onNotify={onNotify} />} />
          <Route path="/projects/:id" element={<ProjectDetailPage onNotify={onNotify} />} />
          <Route path="/experience" element={<ExperiencePage onNotify={onNotify} />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/certifications" element={<CertificationsPage onNotify={onNotify} />} />
          <Route path="/achievements" element={<AchievementsPage onNotify={onNotify} />} />
          <Route path="/resume" element={<ResumePage onNotify={onNotify} />} />
          <Route path="/contact" element={<ContactPage onNotify={onNotify} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </RouteErrorBoundary>
  );
}

export default function App() {
  const [toast, setToast] = useState(null);

  const showNotification = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Preloader />
        <AuroraBackground />
        <div className="subtle-grid-overlay no-print" aria-hidden="true" />
        <div className="film-grain no-print" aria-hidden="true" />
        <CustomCursor />

        <Navbar />

        <main className="main-content">
          <AnimatedRoutes onNotify={showNotification} />
        </main>

        <Footer />

        <AnimatePresence>
          {toast && (
            <motion.div
              className="aurora-toast no-print"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </BrowserRouter>
    </MotionConfig>
  );
}
