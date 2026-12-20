import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  Github,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

function BurnoutDashboardMockup() {
  return (
    <div className="mockup-frame" aria-label="Futuristic Employee Burnout Predictor dashboard interface mockup">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span style={{ background: '#FF3CAC' }} />
          <span style={{ background: '#8B35FF' }} />
          <span style={{ background: '#00F5FF' }} />
        </div>
        <span style={{ color: '#00F5FF' }}>AI_SENTIMENT_CORE // LIVE MONITOR</span>
      </div>

      {/* Top KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem' }}>
        {[
          { label: 'SENTIMENT', val: 'CALM', color: '#7CFFB2' },
          { label: 'RISK INDEX', val: 'LOW-MOD', color: '#00F5FF' },
          { label: 'WORKLOAD', val: 'BALANCED', color: '#A978FF' },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: '0.65rem 0.7rem',
              borderRadius: '12px',
              background: 'rgba(139, 53, 255, 0.08)',
              border: '1px solid rgba(221, 229, 240, 0.08)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.56rem', color: 'var(--text-muted)' }}>
              {item.label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: item.color,
                marginTop: '0.2rem',
              }}
            >
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Animated Glowing Chart */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '148px',
          borderRadius: '14px',
          padding: '0.85rem',
          background:
            'linear-gradient(180deg, rgba(139,53,255,0.12) 0%, rgba(0,245,255,0.03) 100%)',
          border: '1px solid rgba(0, 245, 255, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--liquid-silver)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Activity size={12} color="#00F5FF" /> Burnout Signal Waveform
          </span>
          <span style={{ color: '#7CFFB2' }}>NLP ACTIVE</span>
        </div>

        <svg viewBox="0 0 360 110" style={{ width: '100%', height: '105px', overflow: 'visible' }}>
          <defs>
            <linearGradient id="waveLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B35FF" />
              <stop offset="50%" stopColor="#00F5FF" />
              <stop offset="100%" stopColor="#7CFFB2" />
            </linearGradient>
            <linearGradient id="waveArea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8B35FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[22, 52, 82].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="360"
              y2={y}
              stroke="rgba(221,229,240,0.08)"
              strokeDasharray="4 5"
            />
          ))}
          <motion.path
            d="M0,78 C40,70 65,30 110,42 C155,54 180,22 230,36 C275,48 310,18 360,28 L360,110 L0,110 Z"
            fill="url(#waveArea)"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,78 C40,70 65,30 110,42 C155,54 180,22 230,36 C275,48 310,18 360,28"
            fill="none"
            stroke="url(#waveLine)"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {[
            [110, 42, '#8B35FF'],
            [230, 36, '#00F5FF'],
            [360, 28, '#7CFFB2'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={5.5}
                fill={color}
                style={{ filter: `drop-shadow(0 0 8px ${color})` }}
              />
              <motion.circle
                cx={cx}
                cy={cy}
                r={5.5}
                fill="none"
                stroke={color}
                strokeWidth="1.5"
                initial={{ scale: 1, opacity: 0.85 }}
                animate={{ scale: [1, 2.2, 1], opacity: [0.85, 0, 0.85] }}
                transition={{ duration: 2.4, delay: idx * 0.45, repeat: Infinity }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom HR Modules */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {['Sentiment Parser', 'Workload Monitor', 'Risk Matrix', 'HR Console'].map((chip) => (
          <span
            key={chip}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              padding: '0.32rem 0.65rem',
              borderRadius: '999px',
              background: 'rgba(0, 245, 255, 0.08)',
              border: '1px solid rgba(0, 245, 255, 0.24)',
              color: 'var(--liquid-silver)',
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

function AuditorDocumentMockup() {
  const checks = [
    { label: 'Total Marks Verification', status: 'VERIFIED', color: '#7CFFB2' },
    { label: 'Duplicate Question Scan', status: 'CLEAN', color: '#00F5FF' },
    { label: 'Course Outcome Mapping', status: 'ALIGNED', color: '#FF3CAC' },
    { label: "Bloom's Taxonomy Levels", status: 'ANALYZED', color: '#A978FF' },
  ];

  return (
    <div className="mockup-frame" aria-label="Futuristic Question Paper Quality Auditor scanning mockup">
      <div className="scan-laser-line" aria-hidden="true" />
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span style={{ background: '#00F5FF' }} />
          <span style={{ background: '#FF3CAC' }} />
          <span style={{ background: '#7CFFB2' }} />
        </div>
        <span style={{ color: '#FF3CAC' }}>EXAM_AUDIT_ENGINE // SCANNING</span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.1fr',
          gap: '0.85rem',
          flex: 1,
          alignItems: 'stretch',
        }}
      >
        {/* Document Outline Wireframe */}
        <div
          style={{
            borderRadius: '14px',
            padding: '0.9rem',
            background: 'rgba(255, 60, 172, 0.06)',
            border: '1px solid rgba(0, 245, 255, 0.22)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              color: '#00F5FF',
              marginBottom: '0.2rem',
            }}
          >
            <FileSearch size={13} /> PAPER_DRAFT.PDF
          </div>
          {[92, 76, 86, 62, 95, 70, 52].map((w, i) => (
            <div
              key={i}
              style={{
                height: '6px',
                width: `${w}%`,
                borderRadius: '999px',
                background:
                  i === 0
                    ? 'linear-gradient(90deg, #00F5FF, #FF3CAC)'
                    : 'rgba(221, 229, 240, 0.16)',
              }}
            />
          ))}
          <div
            style={{
              marginTop: 'auto',
              display: 'flex',
              gap: '0.35rem',
              flexWrap: 'wrap',
            }}
          >
            {['CO1', 'CO2', 'L3', 'L4'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.56rem',
                  padding: '0.2rem 0.45rem',
                  borderRadius: '6px',
                  background: 'rgba(0,245,255,0.1)',
                  border: '1px solid rgba(0,245,255,0.28)',
                  color: '#00F5FF',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Check Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {checks.map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
                padding: '0.65rem 0.75rem',
                borderRadius: '12px',
                background: 'rgba(16, 10, 34, 0.72)',
                border: `1px solid color-mix(in srgb, ${item.color} 30%, transparent)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.68rem',
                  color: '#F4F7FC',
                  fontWeight: 500,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={12} color={item.color} />
                  {item.label.split(' ').slice(0, 2).join(' ')}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.56rem',
                  letterSpacing: '0.12em',
                  color: item.color,
                  paddingLeft: '1.1rem',
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.45rem',
          borderTop: '1px solid rgba(221,229,240,0.08)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.62rem',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <ShieldCheck size={13} color="#7CFFB2" /> Numbering &amp; Syllabus Audit Ready
        </span>
        <span style={{ color: '#FF3CAC' }}>REPORT GEN</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, reverse, onNotify }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleLinkClick = (type, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNotify?.(
        `${project.title}: Add your ${type} URL in src/data/portfolioData.js when ready.`
      );
    }
  };

  return (
    <motion.article
      className={`project-showcase ${reverse ? 'project-showcase--reverse' : ''}`}
      style={{
        '--proj-a': project.primaryAccent,
        '--proj-b': project.secondaryAccent,
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-info">
        <div className="project-number">{project.number}</div>
        <div className="project-category">{project.category}</div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <ul className="project-features-grid">
          {project.features.map((feat) => (
            <li key={feat}>
              <span className="project-feature-dot" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="project-tech-list">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="project-btn"
            onClick={() => handleLinkClick('GitHub', project.githubUrl)}
          >
            <Github size={15} />
            {project.githubUrl ? 'View Source' : 'GitHub (Add Link)'}
          </button>
          <button
            type="button"
            className="project-btn project-btn--secondary"
            onClick={() => handleLinkClick('Live Demo', project.demoUrl)}
          >
            <ExternalLink size={15} />
            {project.demoUrl ? 'Live Demo' : 'Demo (Add Link)'}
          </button>
        </div>
      </div>

      <div className="project-mockup-wrap">
        {project.visualType === 'dashboard' ? <BurnoutDashboardMockup /> : <AuditorDocumentMockup />}
      </div>
    </motion.article>
  );
}

export default function Projects({ onNotify }) {
  return (
    <section id="projects" className="section-shell">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">03 // Digital Experiments</span>
          <h2 className="section-title">
            MY DIGITAL <span className="aurora-gradient-text">CREATIONS.</span>
          </h2>
          <p className="section-subtitle">
            Intelligent systems combining AI, NLP, and thoughtful software engineering to solve real-world
            academic and workplace challenges.
          </p>
        </motion.div>

        <div className="projects-stack">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              onNotify={onNotify}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15 }}
          style={{
            marginTop: '2.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
          }}
        >
          <Sparkles size={14} color="#00F5FF" />
          <span>
            Project buttons are editable via <code style={{ color: 'var(--laser-cyan)' }}>src/data/portfolioData.js</code> — no placeholder links fabricated.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
