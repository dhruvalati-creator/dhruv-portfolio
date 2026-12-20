import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Pencil,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import ProjectVisual from '../components/ProjectVisuals';
import PortalModal from '../components/PortalModal';

const STORAGE_KEY = 'dhruv_portfolio_project_slot4';

export function loadMergedProjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return PROJECTS;
    const parsed = JSON.parse(saved);
    return PROJECTS.map((proj) =>
      proj.isEditablePlaceholder ? { ...proj, ...parsed, id: proj.id, number: proj.number } : proj
    );
  } catch {
    return PROJECTS;
  }
}

const ProjectCard = React.forwardRef(function ProjectCard({ project, reverse, onNotify, onEditSlot }, ref) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4, ry: px * 4 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  const handleLinkClick = (type, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNotify?.(
        `${project.title}: Add your ${type} URL in src/data/portfolioData.js (or Customize Slot for Project 04).`
      );
    }
  };

  return (
    <motion.article
      ref={ref}
      layout
      className={`project-showcase ${reverse ? 'project-showcase--reverse' : ''}`}
      style={{
        '--proj-a': project.primaryAccent,
        '--proj-b': project.secondaryAccent,
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-info">
        <div className="project-header-meta">
          <span className="project-number">{project.number}</span>
          <span
            className="project-status-badge"
            style={{
              color:
                project.status === 'In Development'
                  ? '#7CFFB2'
                  : project.isEditablePlaceholder
                  ? '#FF70C2'
                  : '#00F5FF',
              borderColor:
                project.status === 'In Development'
                  ? 'rgba(124,255,178,0.4)'
                  : project.isEditablePlaceholder
                  ? 'rgba(255,112,194,0.4)'
                  : 'rgba(0,245,255,0.4)',
            }}
          >
            {project.status}
          </span>
        </div>

        <div className="project-category">{project.category}</div>
        <h2 className="project-title">{project.title}</h2>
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
          <Link to={`/projects/${project.id}`} className="project-btn">
            View Details <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            className="project-btn project-btn--secondary"
            onClick={() => handleLinkClick('GitHub', project.githubUrl)}
          >
            <Github size={14} />
            {project.githubUrl ? 'GitHub' : 'GitHub (Pending)'}
          </button>

          <button
            type="button"
            className="project-btn project-btn--secondary"
            onClick={() => handleLinkClick('Live Demo', project.demoUrl)}
          >
            <ExternalLink size={14} />
            {project.demoUrl ? 'Live Demo' : 'Demo (Pending)'}
          </button>

          {project.isEditablePlaceholder && (
            <button
              type="button"
              className="project-btn"
              onClick={onEditSlot}
              style={{ borderColor: 'rgba(255, 112, 194, 0.55)' }}
            >
              <Pencil size={13} /> Edit Slot
            </button>
          )}
        </div>
      </div>

      <div className="project-mockup-wrap">
        <ProjectVisual project={project} onEditSlot={project.isEditablePlaceholder ? onEditSlot : undefined} />
      </div>
    </motion.article>
  );
});

export default function ProjectsPage({ onNotify }) {
  useDocumentTitle(
    'Projects',
    'AI, NLP, and software projects built by Dhruv Alati — Employee Burnout Predictor, Question Paper Quality Auditor, Personal AI Laptop Assistant, and editable slot.'
  );

  const [projects, setProjects] = useState(loadMergedProjects);
  const [techFilter, setTechFilter] = useState('All');
  const [editingOpen, setEditingOpen] = useState(false);

  const slot4 = projects.find((p) => p.isEditablePlaceholder) || PROJECTS[3];
  const [draft, setDraft] = useState({
    title: slot4.title,
    description: slot4.description,
    featuresText: slot4.features.join('\n'),
    techText: slot4.tech.join(', '),
    githubUrl: slot4.githubUrl,
    demoUrl: slot4.demoUrl,
    previewImage: slot4.previewImage,
    status: slot4.status,
  });

  useEffect(() => {
    setDraft({
      title: slot4.title,
      description: slot4.description,
      featuresText: slot4.features.join('\n'),
      techText: slot4.tech.join(', '),
      githubUrl: slot4.githubUrl,
      demoUrl: slot4.demoUrl,
      previewImage: slot4.previewImage,
      status: slot4.status,
    });
  }, [editingOpen]);

  const allTechs = useMemo(() => {
    const set = new Set(['All']);
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (techFilter === 'All') return projects;
    return projects.filter((p) => p.tech.includes(techFilter));
  }, [projects, techFilter]);

  const handleSaveSlot = (e) => {
    e.preventDefault();
    const updated = {
      title: draft.title.trim() || 'ADDITIONAL PROJECT',
      description: draft.description.trim() || PROJECTS[3].description,
      features: draft.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      tech: draft.techText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      githubUrl: draft.githubUrl.trim(),
      demoUrl: draft.demoUrl.trim(),
      previewImage: draft.previewImage.trim(),
      status: draft.status.trim() || 'Custom Project',
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setProjects(loadMergedProjects());
    setEditingOpen(false);
    onNotify?.('Project 04 updated locally (saved in browser localStorage).');
  };

  const handleResetSlot = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProjects(PROJECTS);
    setEditingOpen(false);
    onNotify?.('Project 04 reset to default editable placeholder.');
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <span className="section-eyebrow">Projects // Digital Creations</span>
          <h1 className="section-title">
            FEATURED <span className="aurora-gradient-text">PROJECTS.</span>
          </h1>
          <p className="section-subtitle">
            Filter by technology, open dedicated project detail views, or customize Project 04 with your
            next build.
          </p>

          {/* Technology Filter Bar */}
          <div className="skills-tabs" role="tablist" aria-label="Filter projects by technology">
            {allTechs.map((tech) => {
              const active = techFilter === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`skill-tab ${active ? 'is-active' : ''}`}
                  style={{ '--tab-accent': '#00F5FF' }}
                  onClick={() => setTechFilter(tech)}
                >
                  {active && (
                    <motion.span
                      layoutId="projectTechFilterPill"
                      className="skill-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  {tech}
                </button>
              );
            })}
          </div>

          <div className="projects-stack">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  reverse={index % 2 === 1}
                  onNotify={onNotify}
                  onEditSlot={() => setEditingOpen(true)}
                />
              ))}
            </AnimatePresence>
          </div>

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              To permanently publish repository/demo links or Project 04 for all visitors, update{' '}
              <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>

      {/* Editable Slot 04 Modal */}
      <PortalModal
        isOpen={editingOpen}
        onClose={() => setEditingOpen(false)}
        ariaLabel="Customize Project 04"
      >
        <form onSubmit={handleSaveSlot}>
          <div className="modal-header">
            <div>
              <span className="section-eyebrow" style={{ marginBottom: '0.35rem' }}>
                Customize Project 04
              </span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                Editable Project Card
              </h2>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setEditingOpen(false)}
              aria-label="Close editor"
            >
              <X size={18} />
            </button>
          </div>

          <div className="modal-form-grid">
            <div className="form-group">
              <label htmlFor="p4-title">Project Name</label>
              <input
                id="p4-title"
                className="form-input"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="p4-status">Status</label>
              <input
                id="p4-status"
                className="form-input"
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                placeholder="Completed / In Development"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="p4-desc">Description</label>
            <textarea
              id="p4-desc"
              rows={2}
              className="form-input"
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="p4-features">Features (one per line)</label>
            <textarea
              id="p4-features"
              rows={3}
              className="form-input"
              value={draft.featuresText}
              onChange={(e) => setDraft({ ...draft, featuresText: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="p4-tech">Technologies (comma separated)</label>
            <input
              id="p4-tech"
              className="form-input"
              value={draft.techText}
              onChange={(e) => setDraft({ ...draft, techText: e.target.value })}
              placeholder="Python, Flask, React"
            />
          </div>

          <div className="modal-form-grid">
            <div className="form-group">
              <label htmlFor="p4-gh">GitHub Link</label>
              <input
                id="p4-gh"
                className="form-input"
                value={draft.githubUrl}
                onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="p4-demo">Live Demo Link</label>
              <input
                id="p4-demo"
                className="form-input"
                value={draft.demoUrl}
                onChange={(e) => setDraft({ ...draft, demoUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="p4-img">Preview Image URL (optional)</label>
            <input
              id="p4-img"
              className="form-input"
              value={draft.previewImage}
              onChange={(e) => setDraft({ ...draft, previewImage: e.target.value })}
              placeholder="/projects/my-project.png"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="project-btn project-btn--secondary" onClick={handleResetSlot}>
              <RotateCcw size={14} /> Reset Placeholder
            </button>
            <button type="submit" className="btn-aurora btn-aurora--primary">
              Save Changes Locally
            </button>
          </div>
        </form>
      </PortalModal>
    </PageTransition>
  );
}
