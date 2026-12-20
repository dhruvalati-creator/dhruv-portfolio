import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

export default function EducationPage() {
  useDocumentTitle(
    'Education',
    'Bachelor of Technology (B.Tech) in Computer Science and Engineering – Artificial Intelligence and Machine Learning at Anurag University.'
  );

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <span className="section-eyebrow">Education // Academic Path</span>
          <h1 className="section-title">
            LEARNING <span className="aurora-gradient-text-cool">FOUNDATION.</span>
          </h1>
          <p className="section-subtitle">
            Academic background in Computer Science and Engineering with specialization in Artificial
            Intelligence and Machine Learning.
          </p>

          <div className="timeline-shell">
            {EDUCATION.map((edu) => (
              <motion.div
                key={edu.id}
                className="timeline-row"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="timeline-track" aria-hidden="true">
                  <div className="timeline-beam" />
                  <div className="timeline-node">
                    <GraduationCap size={16} color="#00F5FF" />
                  </div>
                </div>

                <div className="glass-panel glass-panel-glow timeline-card">
                  <div className="timeline-card-head">
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.18em',
                        color: 'var(--laser-cyan)',
                      }}
                    >
                      {edu.phase}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.32rem 0.75rem',
                        borderRadius: '999px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.14em',
                        color: 'var(--aurora-green)',
                        background: 'rgba(124, 255, 178, 0.08)',
                        border: '1px solid rgba(124, 255, 178, 0.32)',
                      }}
                    >
                      <span className="status-pulse-dot" />
                      {edu.status}
                    </span>
                  </div>

                  <h2
                    style={{
                      margin: '0.9rem 0 0.5rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.45rem, 2.8vw, 2.15rem)',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.15,
                    }}
                  >
                    {edu.degree}
                  </h2>

                  <p
                    style={{
                      margin: '0 0 0.55rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.06rem',
                      color: 'var(--laser-cyan)',
                    }}
                  >
                    <Cpu size={17} style={{ flexShrink: 0, marginTop: '0.24rem' }} />
                    <span>{edu.branch}</span>
                  </p>

                  <p
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      color: 'var(--liquid-silver)',
                    }}
                  >
                    University: <strong style={{ color: '#FFFFFF' }}>{edu.institution}</strong>
                  </p>

                  <div className="about-accent-line" style={{ margin: '1.5rem 0 1.25rem' }} />

                  <ul className="aurora-check-list">
                    {edu.highlights.map((item) => (
                      <li key={item}>
                        <Sparkles size={15} color="#B380FF" style={{ flexShrink: 0, marginTop: '0.22rem' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Dates, grades, and coursework can be added anytime inside <code>EDUCATION</code> in{' '}
              <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
