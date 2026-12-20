import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

export default function NotFoundPage() {
  useDocumentTitle('404 — Page Not Found', 'This route does not exist in Dhruv Alati’s portfolio.');

  return (
    <PageTransition>
      <section className="section-shell page-top-section" style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="empty-state-icon" style={{ margin: '0 auto 1.4rem' }}>
            <Compass size={34} />
          </div>
          <div
            className="aurora-gradient-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4.5rem, 14vw, 9rem)',
              fontWeight: 800,
              lineHeight: 0.9,
            }}
          >
            404
          </div>
          <h1 className="section-title" style={{ marginTop: '0.6rem', fontSize: 'clamp(1.6rem, 4vw, 2.8rem)' }}>
            SIGNAL LOST IN THE AURORA.
          </h1>
          <p className="section-subtitle" style={{ marginInline: 'auto' }}>
            The page you&apos;re looking for doesn&apos;t exist or may have moved to another route.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn-aurora btn-aurora--primary">
              <ArrowLeft size={15} /> Return Home
            </Link>
            <Link to="/projects" className="btn-aurora btn-aurora--ghost">
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
