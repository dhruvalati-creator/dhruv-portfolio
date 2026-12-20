import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import HeroOrbFallback from './HeroOrbFallback';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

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

export default function Hero() {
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
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <motion.div
              className="hero-intro-pill"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="status-pulse-dot" />
              <span>{PERSONAL_INFO.introTag}</span>
            </motion.div>

            <div style={{ position: 'relative' }}>
              <div className="hero-heading-backdrop-glow" aria-hidden="true" />
              <h1 className="hero-heading">
                <span className="hero-heading-line">
                  <span
                    className={`glitch-hover ${glitchPulse ? 'glitch-pulse' : ''}`}
                    data-text={PERSONAL_INFO.firstName}
                    style={{ color: '#F5F7FF' }}
                  >
                    {PERSONAL_INFO.firstName}
                  </span>
                </span>
                <span className="hero-heading-line">
                  <span
                    className={`aurora-gradient-text glitch-hover ${glitchPulse ? 'glitch-pulse' : ''}`}
                    data-text={PERSONAL_INFO.lastName}
                  >
                    {PERSONAL_INFO.lastName}
                  </span>
                </span>
              </h1>
            </div>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              {PERSONAL_INFO.subtitle}
            </motion.p>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44 }}
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56 }}
            >
              <MagneticButton as="a" href="#projects" className="btn-aurora--primary">
                EXPLORE MY WORLD
                <ArrowUpRight size={16} />
              </MagneticButton>
              <MagneticButton as="a" href="#contact" className="btn-aurora--ghost">
                <Mail size={15} />
                LET&apos;S CONNECT
              </MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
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

      <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to About section">
        <div className="scroll-mouse">
          <span className="scroll-wheel" />
        </div>
        <span>Scroll to Explore</span>
      </a>
    </section>
  );
}
