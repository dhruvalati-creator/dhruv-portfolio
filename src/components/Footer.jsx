import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-shell no-print">
      <div className="container">
        <div className="footer-top-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="navbar-brand-badge">DA</span>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.02rem',
                    color: '#FFFFFF',
                  }}
                >
                  {PERSONAL_INFO.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.12em',
                    color: 'var(--laser-cyan)',
                  }}
                >
                  {PERSONAL_INFO.themeName}
                </div>
              </div>
            </Link>
            <p style={{ margin: 0, maxWidth: '34ch', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {PERSONAL_INFO.degree} in CSE (AI &amp; ML) • {PERSONAL_INFO.institution}.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.2rem' }}>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="footer-social-btn"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="footer-social-btn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Dhruv Alati"
                className="footer-social-btn"
              >
                <Mail size={16} />
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                aria-label="Call Dhruv Alati"
                className="footer-social-btn"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            {NAV_ITEMS.map((item) => (
              <Link key={item.path} to={item.path} className="footer-nav-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start' }}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="footer-top-btn"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
          <span>Built with React, Vite, React Router, Three.js &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
