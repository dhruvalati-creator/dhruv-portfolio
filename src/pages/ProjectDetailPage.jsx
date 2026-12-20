import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import { loadMergedProjects } from './ProjectsPage';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import ProjectVisual from '../components/ProjectVisuals';

export default function ProjectDetailPage({ onNotify }) {
  const { id } = useParams();
  const projects = loadMergedProjects();
  const project = projects.find((p) => p.id === id);

  useDocumentTitle(
    project ? project.title : 'Project Not Found',
    project ? project.description : 'Requested project details could not be found.'
  );

  if (!project) {
    return (
      <PageTransition>
        <section className="section-shell page-top-section">
          <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>
            <h1 className="section-title">PROJECT NOT FOUND.</h1>
            <p className="section-subtitle" style={{ marginInline: 'auto' }}>
              The project you requested does not exist or may have moved.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/projects" className="btn-aurora btn-aurora--primary">
                <ArrowLeft size={15} /> Back to Projects
              </Link>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  const handleLink = (type, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNotify?.(`Add the ${type} URL for ${project.title} in src/data/portfolioData.js.`);
    }
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <Link to="/projects" className="back-inline-link">
            <ArrowLeft size={15} /> Back to All Projects
          </Link>

          <div
            className="project-detail-hero"
            style={{ '--proj-a': project.primaryAccent, '--proj-b': project.secondaryAccent }}
          >
            <div>
              <div className="project-header-meta">
                <span className="project-number">{project.number}</span>
                <span
                  className="project-status-badge"
                  style={{ color: '#00F5FF', borderColor: 'rgba(0,245,255,0.4)' }}
                >
                  {project.status}
                </span>
              </div>
              <div className="project-category">{project.category}</div>
              <h1 className="section-title" style={{ marginTop: '0.5rem' }}>
                {project.title}
              </h1>
              <p className="section-subtitle" style={{ maxWidth: '62ch' }}>
                {project.description}
              </p>

              <div className="project-actions" style={{ marginTop: '1.8rem' }}>
                <button
                  type="button"
                  className="btn-aurora btn-aurora--primary"
                  onClick={() => handleLink('GitHub', project.githubUrl)}
                >
                  <Github size={15} />
                  {project.githubUrl ? 'View GitHub Repo' : 'GitHub Link Pending'}
                </button>
                <button
                  type="button"
                  className="btn-aurora btn-aurora--ghost"
                  onClick={() => handleLink('Live Demo', project.demoUrl)}
                >
                  <ExternalLink size={15} />
                  {project.demoUrl ? 'Open Live Demo' : 'Live Demo Pending'}
                </button>
              </div>
            </div>

            <div className="project-mockup-wrap">
              <ProjectVisual project={project} />
            </div>
          </div>

          <div className="detail-cards-grid">
            <article className="glass-panel glass-panel-glow" style={{ padding: '2rem' }}>
              <span className="section-eyebrow">Project Overview</span>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {project.overview || project.description}
              </p>
              <div className="about-accent-line" />
              <div className="project-tech-list" style={{ marginBottom: 0 }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="tech-badge"
                    style={{ '--proj-a': project.primaryAccent }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>

            <article className="glass-panel glass-panel-glow" style={{ padding: '2rem' }}>
              <span className="section-eyebrow">Implemented Features</span>
              <ul className="aurora-check-list">
                {project.features.map((feat) => (
                  <li key={feat}>
                    <CheckCircle2
                      size={16}
                      color={project.secondaryAccent}
                      style={{ flexShrink: 0, marginTop: '0.2rem' }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Edit this project&apos;s links, preview image, or write-up inside{' '}
              <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
