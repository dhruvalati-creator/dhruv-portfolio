import React from 'react';
import { Download, FileText, Github, Linkedin, Mail, Phone, Printer, Sparkles } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO, PROJECTS, SKILLS } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

export default function ResumePage({ onNotify }) {
  useDocumentTitle(
    'Resume',
    'Structured resume preview, print-to-PDF support, and editable PDF download configuration for Dhruv Alati.'
  );

  const hasPdf = Boolean(PERSONAL_INFO.resumeUrl);

  const handleDownload = () => {
    if (hasPdf) {
      const a = document.createElement('a');
      a.href = PERSONAL_INFO.resumeUrl;
      a.download = PERSONAL_INFO.resumeFileName;
      a.click();
    } else {
      onNotify?.('No PDF uploaded yet — opening Print dialog so you can choose "Save as PDF".');
      setTimeout(() => window.print(), 350);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const skillGroups = [
    { label: 'Programming', items: SKILLS.filter((s) => s.category === 'programming').map((s) => s.name) },
    { label: 'Frontend', items: SKILLS.filter((s) => s.category === 'frontend').map((s) => s.name) },
    { label: 'Backend & DB', items: SKILLS.filter((s) => s.category === 'backend' || s.category === 'database').map((s) => s.name) },
    { label: 'Tools', items: SKILLS.filter((s) => s.category === 'tools').map((s) => s.name) },
    { label: 'Core Concepts', items: SKILLS.filter((s) => s.category === 'concepts').map((s) => s.name) },
  ];

  const resumeProjects = PROJECTS.filter((p) => !p.isEditablePlaceholder);

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <div className="page-header-split no-print">
            <div>
              <span className="section-eyebrow">Resume // Curriculum Vitae</span>
              <h1 className="section-title">
                RESUME <span className="aurora-gradient-text-cool">PREVIEW.</span>
              </h1>
              <p className="section-subtitle">
                Clean, recruiter-ready snapshot reflecting only verified education, skills, and projects.
                Use Print Resume to save as PDF anytime or link your official PDF.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="button" className="btn-aurora btn-aurora--primary" onClick={handleDownload}>
                <Download size={15} /> Download Resume
              </button>
              <button type="button" className="btn-aurora btn-aurora--ghost" onClick={handlePrint}>
                <Printer size={15} /> Print Resume
              </button>
            </div>
          </div>

          {!hasPdf && (
            <div className="glass-panel resume-info-banner no-print">
              <FileText size={18} color="#00F5FF" style={{ flexShrink: 0 }} />
              <span>
                No PDF resume file was found in the project folder yet. To enable direct PDF download:
                drop your file at <code>public/resume.pdf</code> and set{' '}
                <code>resumeUrl: &apos;/resume.pdf&apos;</code> in <code>src/data/portfolioData.js</code>.
              </span>
            </div>
          )}

          {/* Printable Resume Sheet */}
          <article className="glass-panel glass-panel-glow resume-sheet">
            <header className="resume-sheet-header">
              <div>
                <h2 className="resume-name">{PERSONAL_INFO.name}</h2>
                <p className="resume-role">{PERSONAL_INFO.subtitle}</p>
              </div>
              <div className="resume-contact-list">
                <a href={`mailto:${PERSONAL_INFO.email}`}>
                  <Mail size={13} /> {PERSONAL_INFO.email}
                </a>
                <a href={PERSONAL_INFO.phoneHref}>
                  <Phone size={13} /> {PERSONAL_INFO.phone}
                </a>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">
                  <Github size={13} /> github.com/dhruvalati-creator
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={13} /> linkedin.com/in/dhruv-alati-344b11403
                </a>
              </div>
            </header>

            <div className="resume-section">
              <h3>Profile Summary</h3>
              <p>{PERSONAL_INFO.heroDescription}</p>
            </div>

            <div className="resume-section">
              <h3>Education</h3>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="resume-item">
                  <div className="resume-item-head">
                    <strong>{edu.degree} — {edu.institution}</strong>
                    <span className="resume-status-tag">{edu.status}</span>
                  </div>
                  <div className="resume-item-sub">{edu.branch}</div>
                </div>
              ))}
            </div>

            <div className="resume-section">
              <h3>Technical Skills &amp; Concepts</h3>
              <div className="resume-skills-list">
                {skillGroups.map((group) => (
                  <div key={group.label} className="resume-skill-row">
                    <strong>{group.label}:</strong> <span>{group.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-section">
              <h3>Projects</h3>
              {resumeProjects.map((proj) => (
                <div key={proj.id} className="resume-item">
                  <div className="resume-item-head">
                    <strong>{proj.title}</strong>
                    <span className="resume-status-tag">{proj.status}</span>
                  </div>
                  <div className="resume-item-sub">{proj.tech.join(' • ')}</div>
                  <p style={{ margin: '0.35rem 0 0' }}>{proj.description}</p>
                </div>
              ))}
            </div>

            <div className="resume-section" style={{ marginBottom: 0 }}>
              <h3>Experience &amp; Activities</h3>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Editable section — add your verified InAmigos Foundation internship details, hackathons,
                or activities in <code>src/data/portfolioData.js</code> (no fabricated entries included).
              </p>
            </div>
          </article>

          <p className="subtle-footnote no-print">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Tip: Clicking <strong>Print Resume</strong> applies a crisp light-theme print stylesheet so
              you can export a clean PDF directly from your browser.
            </span>
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
