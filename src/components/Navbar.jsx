import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

const PRIMARY_PATHS = ['/', '/about', '/skills', '/projects', '/resume', '/contact'];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const handleOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [moreOpen]);

  const isRouteActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const secondaryItems = NAV_ITEMS.filter((item) => !PRIMARY_PATHS.includes(item.path));
  const isSecondaryActive = secondaryItems.some((item) => isRouteActive(item.path));

  return (
    <header className="navbar-shell no-print">
      <motion.nav
        className="navbar-pill navbar-pill--multipage"
        aria-label="Primary Navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <NavLink to="/" className="navbar-brand" aria-label="Dhruv Alati Home">
          <span className="navbar-brand-badge">DA</span>
          <span className="navbar-brand-text">
            {PERSONAL_INFO.name.split(' ')[0]}
            <span style={{ color: 'var(--laser-cyan)' }}>.</span>
          </span>
        </NavLink>

        {/* Full 10-tab desktop bar (>= 1240px) */}
        <div className="navbar-links navbar-links--full">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                title={item.label}
                aria-label={item.label}
                className={`navbar-link ${active ? 'is-active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="navbarActivePillFull"
                    className="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {item.shortLabel}
              </NavLink>
            );
          })}
        </div>

        {/* Compact desktop/tablet bar (781px - 1239px) with "More" dropdown */}
        <div className="navbar-links navbar-links--compact">
          {NAV_ITEMS.filter((item) => PRIMARY_PATHS.includes(item.path)).map((item) => {
            const active = isRouteActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`navbar-link ${active ? 'is-active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="navbarActivePillCompact"
                    className="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {item.shortLabel}
              </NavLink>
            );
          })}

          <div className="navbar-more-wrap" ref={moreRef}>
            <button
              type="button"
              className={`navbar-link navbar-more-btn ${isSecondaryActive ? 'is-active' : ''}`}
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              {isSecondaryActive && <span className="navbar-active-pill" />}
              More
              <ChevronDown
                size={13}
                style={{
                  transform: moreOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  className="navbar-dropdown"
                  role="menu"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  {secondaryItems.map((item) => {
                    const active = isRouteActive(item.path);
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        role="menuitem"
                        className={`navbar-dropdown-item ${active ? 'is-active' : ''}`}
                      >
                        <div>
                          <div className="navbar-dropdown-label">{item.label}</div>
                          <div className="navbar-dropdown-desc">{item.description}</div>
                        </div>
                        <ChevronRight size={14} opacity={0.65} />
                      </NavLink>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} color="#00F5FF" /> : <Menu size={18} color="#DDE5F0" />}
        </button>
      </motion.nav>

      {/* Mobile full 10-page glass drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`navbar-mobile-item ${active ? 'is-active' : ''}`}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.label}</div>
                    <div
                      style={{
                        fontSize: '0.66rem',
                        color: 'var(--text-muted)',
                        letterSpacing: '0.02em',
                        textTransform: 'none',
                        marginTop: '0.1rem',
                      }}
                    >
                      {item.description}
                    </div>
                  </div>
                  <ChevronRight size={15} opacity={active ? 1 : 0.4} />
                </NavLink>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
