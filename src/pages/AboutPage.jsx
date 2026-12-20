import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import ProfilePlaceholder from '../components/ProfilePlaceholder';

export default function AboutPage() {
  useDocumentTitle(
    'About Me',
    'Learn about Dhruv Alati — B.Tech CSE (AI & ML) student at Anurag University, technical interests, learning journey, and goals.'
  );

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <span className="section-eyebrow">About Me // Profile</span>
          <h1 className="section-title">
            BEYOND <span className="aurora-gradient-text-cool">THE CODE.</span>
          </h1>
          <p className="section-subtitle">
            Computer Science &amp; Engineering (AI &amp; ML) student passionate about turning emerging
            technologies into practical software.
          </p>

          <div className="about-hero-grid">
            <motion.div
              className="glass-panel glass-panel-glow about-copy-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="panel-status-label">
                <Sparkles size={14} />
                <span>{PERSONAL_INFO.name} • {PERSONAL_INFO.institution}</span>
              </div>

              {ABOUT_DATA.introParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              <div className="about-accent-line" />

              <div className="about-meta-row">
                <div>
                  <span className="about-meta-label">NAME</span>
                  <span>{PERSONAL_INFO.name}</span>
                </div>
                <div>
                  <span className="about-meta-label">DEGREE</span>
                  <span style={{ color: 'var(--laser-cyan)' }}>{PERSONAL_INFO.degree}</span>
                </div>
                <div>
                  <span className="about-meta-label">INSTITUTION</span>
                  <span style={{ color: 'var(--aurora-green)' }}>{PERSONAL_INFO.institution}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-panel about-photo-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <ProfilePlaceholder
                size="lg"
                caption="Drop your photo at public/profile.jpg and set profileImage in src/data/portfolioData.js"
              />
              <div className="about-degree-badge">
                <GraduationCap size={17} color="#00F5FF" style={{ flexShrink: 0 }} />
                <span>{PERSONAL_INFO.branch}</span>
              </div>
            </motion.div>
          </div>

          {/* 4 Editorial Story Cards */}
          <div className="about-details-grid">
            <article className="glass-panel glass-panel-glow about-detail-card" style={{ '--hl-accent': '#00F5FF' }}>
              <div className="about-detail-head">
                <span className="about-detail-icon"><Layers size={18} /></span>
                <h2>Technical Interests</h2>
              </div>
              <ul className="aurora-check-list">
                {ABOUT_DATA.interests.map((interest) => (
                  <li key={interest}>
                    <span className="check-glow-dot" style={{ background: '#00F5FF', boxShadow: '0 0 10px #00F5FF' }} />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="glass-panel glass-panel-glow about-detail-card" style={{ '--hl-accent': '#B380FF' }}>
              <div className="about-detail-head">
                <span className="about-detail-icon"><Compass size={18} /></span>
                <h2>Learning Journey</h2>
              </div>
              <p>{ABOUT_DATA.learningJourney}</p>
            </article>

            <article className="glass-panel glass-panel-glow about-detail-card" style={{ '--hl-accent': '#7CFFB2' }}>
              <div className="about-detail-head">
                <span className="about-detail-icon"><Target size={18} /></span>
                <h2>Development Goals</h2>
              </div>
              <p>{ABOUT_DATA.developmentGoals}</p>
            </article>

            <article className="glass-panel glass-panel-glow about-detail-card" style={{ '--hl-accent': '#FF70C2' }}>
              <div className="about-detail-head">
                <span className="about-detail-icon"><Wrench size={18} /></span>
                <h2>Approach to Building Projects</h2>
              </div>
              <p>{ABOUT_DATA.projectApproach}</p>
            </article>
          </div>

          <div className="page-cta-bar">
            <Link to="/skills" className="btn-aurora btn-aurora--primary">
              Explore Technical Skills <ArrowUpRight size={15} />
            </Link>
            <Link to="/projects" className="btn-aurora btn-aurora--ghost">
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
