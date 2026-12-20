import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, GraduationCap, BrainCircuit, Code2, Compass } from 'lucide-react';
import { ABOUT_PILLARS, PERSONAL_INFO } from '../data/portfolioData';

const PILLAR_ICONS = [GraduationCap, BrainCircuit, Code2, Compass];

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">01 // Digital Identity</span>
          <h2 className="section-title">
            BEYOND <span className="aurora-gradient-text-cool">THE CODE.</span>
          </h2>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="glass-panel glass-panel-glow about-copy-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.16em',
                color: 'var(--aurora-green)',
                marginBottom: '1.25rem',
                textTransform: 'uppercase',
              }}
            >
              <Sparkles size={14} />
              <span>Profile Transmission // Active</span>
            </div>

            <p>
              I&apos;m <strong style={{ color: '#FFFFFF', fontWeight: 600 }}>Dhruv Alati</strong>, a B.Tech student
              specializing in{' '}
              <span style={{ color: 'var(--laser-cyan)' }}>Artificial Intelligence and Machine Learning</span> at{' '}
              <span style={{ color: 'var(--liquid-silver)' }}>Anurag University</span>.
            </p>
            <p>
              I&apos;m passionate about exploring AI, software development and modern technologies. I enjoy
              experimenting, learning new tools and transforming creative ideas into practical solutions.
            </p>
            <p>
              My journey is driven by curiosity, creativity and the desire to build something meaningful.
            </p>

            <div className="about-accent-line" />

            <div className="about-meta-row">
              <div>
                <span className="about-meta-label">INSTITUTION</span>
                <span>{PERSONAL_INFO.institution}</span>
              </div>
              <div>
                <span className="about-meta-label">SPECIALIZATION</span>
                <span style={{ color: 'var(--laser-cyan)' }}>AI &amp; Machine Learning</span>
              </div>
              <div>
                <span className="about-meta-label">THEME</span>
                <span style={{ color: 'var(--aurora-green)' }}>Neon Aurora</span>
              </div>
            </div>
          </motion.div>

          <div className="about-pillars-stack">
            {ABOUT_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.code}
                  className="about-pillar"
                  style={{ '--pillar-accent': pillar.accent }}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="pillar-code">
                    {pillar.code} /
                  </span>
                  <div>
                    <div className="pillar-title">{pillar.label}</div>
                    <div className="pillar-detail">{pillar.detail}</div>
                  </div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      display: 'grid',
                      placeItems: 'center',
                      color: pillar.accent,
                      background: `color-mix(in srgb, ${pillar.accent} 12%, rgba(8,6,16,0.75))`,
                      border: `1px solid color-mix(in srgb, ${pillar.accent} 32%, transparent)`,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
