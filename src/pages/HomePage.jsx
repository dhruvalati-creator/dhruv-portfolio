import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  Code2,
  Compass,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import { HOME_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import HeroOrbFallback from '../components/HeroOrbFallback';
import ProfilePlaceholder from '../components/ProfilePlaceholder';

const HeroScene3D = lazy(() => import('../components/HeroScene3D'));

const HIGHLIGHT_ICONS = {
  brain: Brain,
  code: Code2,
  compass: Compass,
  layers: Layers,
};

class HeroSceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HomePage() {
  useDocumentTitle(
    'Aspiring AI/ML & Software Developer',
    PERSONAL_INFO.heroDescription
  );

  const [canRender3D, setCanRender3D] = useState(false);
  const [glitchPulse, setGlitchPulse] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTinyMobile = window.innerWidth < 460;
    if (!prefersReduced && !isTinyMobile) {
      setCanRender3D(true);
    }
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setGlitchPulse(true);
      setTimeout(() => setGlitchPulse(false), 480);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  return (
    <PageTransition>
      <section className="hero-section hero-section--page">
        <div className="container">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-identity-row">
                <ProfilePlaceholder size="sm" caption="" />
                <div className="hero-intro-pill" style={{ marginBottom: 0 }}>
                  <span className="status-pulse-dot" />
                  <span>{PERSONAL_INFO.institution.toUpperCase()} • AI &amp; ML</span>
                </div>
              </div>

              <div style={{ position: 'relative', marginTop: '1.35rem' }}>
                <div className="hero-heading-backdrop-glow" aria-hidden="true" />
                <h1 className="hero-heading hero-heading--upgrade">
                  <span className="hero-heading-prefix">{PERSONAL_INFO.heroHeadingPrefix}</span>
                  <span className="hero-heading-line">
                    <span
                      className={`aurora-gradient-text glitch-hover ${glitchPulse ? 'glitch-pulse' : ''}`}
                      data-text={PERSONAL_INFO.heroHeadingName}
                    >
                      {PERSONAL_INFO.heroHeadingName}
                    </span>
                  </span>
                </h1>
              </div>

              <p className="hero-subtitle">{PERSONAL_INFO.subtitle}</p>
              <p className="hero-description">{PERSONAL_INFO.heroDescription}</p>

              <div className="hero-actions">
                <Link to="/projects" className="magnetic-wrap">
                  <span className="btn-aurora btn-aurora--primary" data-magnetic="true">
                    Explore Projects
                    <ArrowUpRight size={16} />
                  </span>
                </Link>

                <Link to="/resume" className="magnetic-wrap">
                  <span className="btn-aurora btn-aurora--ghost" data-magnetic="true">
                    <Download size={15} />
                    Download Resume
                  </span>
                </Link>

                <MagneticButton as={Link} to="/contact" className="btn-aurora--subtle">
                  <Mail size={15} />
                  Contact Me
                </MagneticButton>
              </div>

              <div className="hero-social-row">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-chip"
                  aria-label="Visit Dhruv Alati on GitHub"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-chip"
                  aria-label="Visit Dhruv Alati on LinkedIn"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hero-social-chip"
                  aria-label="Email Dhruv Alati"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            >
              {canRender3D ? (
                <HeroSceneErrorBoundary fallback={<HeroOrbFallback />}>
                  <Suspense fallback={<HeroOrbFallback />}>
                    <HeroScene3D />
                  </Suspense>
                </HeroSceneErrorBoundary>
              ) : (
                <HeroOrbFallback />
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Compact Focus Highlights Grid */}
      <section className="section-shell section-shell--compact">
        <div className="container">
          <div className="highlights-grid">
            {HOME_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Code2;
              return (
                <motion.article
                  key={item.code}
                  className="glass-panel glass-panel-glow highlight-card"
                  style={{ '--hl-accent': item.accent }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 + idx * 0.08 }}
                >
                  <div className="highlight-card-top">
                    <span className="highlight-code">{item.code}</span>
                    <span className="highlight-icon">
                      <Icon size={18} />
                    </span>
                  </div>
                  <h2 className="highlight-title">{item.title}</h2>
                  <p className="highlight-desc">{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
