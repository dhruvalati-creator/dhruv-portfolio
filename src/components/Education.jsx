import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">04 // Academic Trajectory</span>
          <h2 className="section-title">
            LEARNING <span className="aurora-gradient-text-cool">FOUNDATION.</span>
          </h2>
        </motion.div>

        <div className="timeline-shell">
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.id}
              className="timeline-row"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-track" aria-hidden="true">
                <div className="timeline-beam" />
                <div className="timeline-node">
                  <GraduationCap size={16} color="#00F5FF" />
                </div>
              </div>

              <div className="glass-panel glass-panel-glow timeline-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.8rem',
                    marginBottom: '1rem',
                  }}
                >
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

                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.45rem, 2.8vw, 2.15rem)',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1.15,
                  }}
                >
                  {edu.degree}
                </h3>

                <p
                  style={{
                    margin: '0.65rem 0 0.45rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.08rem',
                    color: 'var(--laser-cyan)',
                  }}
                >
                  <Cpu size={17} style={{ flexShrink: 0, marginTop: '0.24rem' }} />
                  <span>Specialization: {edu.specialization}</span>
                </p>

                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: 'var(--liquid-silver)',
                  }}
                >
                  Institution: <strong style={{ color: '#FFFFFF' }}>{edu.institution}</strong>
                </p>

                <div className="about-accent-line" style={{ margin: '1.5rem 0 1.25rem' }} />

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'grid',
                    gap: '0.65rem',
                  }}
                >
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.65rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                      }}
                    >
                      <Sparkles
                        size={15}
                        color="#8B35FF"
                        style={{ flexShrink: 0, marginTop: '0.25rem' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
