import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { EXPERIENCE_CATEGORIES, INITIAL_EXPERIENCES } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import PortalModal from '../components/PortalModal';

const EXP_STORAGE_KEY = 'dhruv_portfolio_experiences';

function loadExperiences() {
  try {
    const raw = localStorage.getItem(EXP_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_EXPERIENCES;
  } catch {
    return INITIAL_EXPERIENCES;
  }
}

export default function ExperiencePage({ onNotify }) {
  useDocumentTitle(
    'Experience & Activities',
    'Editable experience and activities tracker covering internships, hackathons, technical events, team projects, volunteering, and workshops.'
  );

  const [items, setItems] = useState(loadExperiences);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({
    type: 'Internship',
    title: '',
    organization: '',
    period: '',
    summary: '',
  });

  const filtered = useMemo(() => {
    if (filter === 'All') return items;
    return items.filter((item) => item.type === filter);
  }, [items, filter]);

  const handleAdd = (e) => {
    e.preventDefault();
    const newItem = {
      id: `exp-${Date.now()}`,
      type: draft.type,
      title: draft.title.trim(),
      organization: draft.organization.trim(),
      period: draft.period.trim() || 'Date Pending',
      status: 'Added Entry',
      summary: draft.summary.trim(),
      tags: [draft.type],
      accent: '#00F5FF',
      isPlaceholder: false,
    };
    const next = [...items, newItem];
    setItems(next);
    localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(next));
    setDraft({ type: 'Internship', title: '', organization: '', period: '', summary: '' });
    setModalOpen(false);
    onNotify?.('Experience entry added locally (saved in browser).');
  };

  const handleDelete = (id) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(next));
    onNotify?.('Entry removed from local preview.');
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <div className="page-header-split">
            <div>
              <span className="section-eyebrow">Experience // Activities</span>
              <h1 className="section-title">
                EXPERIENCE &amp; <span className="aurora-gradient-text-cool">ACTIVITIES.</span>
              </h1>
              <p className="section-subtitle">
                Editable space for internships, hackathons, technical events, team projects,
                volunteering, and workshops. No roles or responsibilities are fabricated.
              </p>
            </div>
            <button type="button" className="btn-aurora btn-aurora--primary" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Add Experience
            </button>
          </div>

          <div className="skills-tabs" role="tablist" aria-label="Filter experiences">
            {EXPERIENCE_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`skill-tab ${active ? 'is-active' : ''}`}
                  style={{ '--tab-accent': '#7CFFB2' }}
                  onClick={() => setFilter(cat)}
                >
                  {active && (
                    <motion.span
                      layoutId="expFilterPill"
                      className="skill-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="glass-panel empty-state-card">
              <div className="empty-state-icon">
                <Briefcase size={28} />
              </div>
              <h2>No entries under &ldquo;{filter}&rdquo; yet</h2>
              <p>
                Click &ldquo;Add Experience&rdquo; above to preview your verified {filter.toLowerCase()} details
                or add them permanently in <code>src/data/portfolioData.js</code>.
              </p>
            </div>
          ) : (
            <div className="timeline-shell">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  className="timeline-row"
                  style={{ marginBottom: '1.5rem' }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="timeline-track" aria-hidden="true">
                    <div className="timeline-beam" />
                    <div className="timeline-node" style={{ borderColor: item.accent || '#7CFFB2' }}>
                      <Briefcase size={15} color={item.accent || '#7CFFB2'} />
                    </div>
                  </div>

                  <div className="glass-panel glass-panel-glow timeline-card">
                    <div className="timeline-card-head">
                      <span
                        className="project-status-badge"
                        style={{ color: '#7CFFB2', borderColor: 'rgba(124,255,178,0.4)' }}
                      >
                        {item.type}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {item.period}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="icon-ghost-btn"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <h2 style={{ margin: '0.7rem 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                      {item.title}
                    </h2>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--laser-cyan)' }}>
                      {item.organization}
                    </div>
                    <p style={{ margin: '0.9rem 0 1rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                      {item.summary}
                    </p>
                    <div className="project-tech-list" style={{ marginBottom: 0 }}>
                      {item.tags?.map((tag) => (
                        <span key={tag} className="tech-badge" style={{ '--proj-a': item.accent || '#7CFFB2' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Permanent entries live in <code>INITIAL_EXPERIENCES</code> inside <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>

      <PortalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        ariaLabel="Add Experience or Activity"
      >
        <form onSubmit={handleAdd}>
          <div className="modal-header">
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Add Experience / Activity</h2>
            <button type="button" className="modal-close-btn" onClick={() => setModalOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-form-grid">
            <div className="form-group">
              <label htmlFor="exp-type">Category</label>
              <select
                id="exp-type"
                className="form-input"
                value={draft.type}
                onChange={(e) => setDraft({ ...draft, type: e.target.value })}
              >
                {EXPERIENCE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c} style={{ background: '#0e091e' }}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="exp-period">Dates / Duration</label>
              <input
                id="exp-period"
                className="form-input"
                placeholder="e.g. Summer 2026"
                value={draft.period}
                onChange={(e) => setDraft({ ...draft, period: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="exp-title">Role / Activity Title</label>
            <input
              id="exp-title"
              required
              className="form-input"
              placeholder="Enter exact role or event title"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="exp-org">Organization / Event</label>
            <input
              id="exp-org"
              required
              className="form-input"
              placeholder="Organization or college name"
              value={draft.organization}
              onChange={(e) => setDraft({ ...draft, organization: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="exp-summary">Summary &amp; Key Contributions</label>
            <textarea
              id="exp-summary"
              required
              rows={3}
              className="form-input"
              placeholder="Describe your verified responsibilities and learnings..."
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="project-btn project-btn--secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-aurora btn-aurora--primary">
              Save Entry
            </button>
          </div>
        </form>
      </PortalModal>
    </PageTransition>
  );
}
