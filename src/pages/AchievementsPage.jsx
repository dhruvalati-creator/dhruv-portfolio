import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles, Trash2, Trophy, X } from 'lucide-react';
import { ACHIEVEMENT_CATEGORIES, INITIAL_ACHIEVEMENTS } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import PortalModal from '../components/PortalModal';

const ACH_STORAGE_KEY = 'dhruv_portfolio_achievements';

function loadAchievements() {
  try {
    const raw = localStorage.getItem(ACH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_ACHIEVEMENTS;
  } catch {
    return INITIAL_ACHIEVEMENTS;
  }
}

export default function AchievementsPage({ onNotify }) {
  useDocumentTitle(
    'Achievements & Awards',
    'Editable achievements showcase for hackathons, projects, technical competitions, academics, and awards.'
  );

  const [items, setItems] = useState(loadAchievements);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({
    category: 'Hackathon',
    title: '',
    date: '',
    description: '',
  });

  const filtered = useMemo(() => {
    if (filter === 'All') return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  const handleAdd = (e) => {
    e.preventDefault();
    const entry = {
      id: `ach-${Date.now()}`,
      category: draft.category,
      title: draft.title.trim(),
      date: draft.date.trim() || 'Date Pending',
      description: draft.description.trim(),
    };
    const next = [...items, entry];
    setItems(next);
    localStorage.setItem(ACH_STORAGE_KEY, JSON.stringify(next));
    setDraft({ category: 'Hackathon', title: '', date: '', description: '' });
    setModalOpen(false);
    onNotify?.('Achievement added locally (saved in browser).');
  };

  const handleDelete = (id) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    localStorage.setItem(ACH_STORAGE_KEY, JSON.stringify(next));
    onNotify?.('Achievement removed from local preview.');
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <div className="page-header-split">
            <div>
              <span className="section-eyebrow">Achievements // Milestones</span>
              <h1 className="section-title">
                HONORS &amp; <span className="aurora-gradient-text">ACHIEVEMENTS.</span>
              </h1>
              <p className="section-subtitle">
                Editable record for hackathon participation, project accomplishments, competitions,
                academic milestones, and awards.
              </p>
            </div>
            <button type="button" className="btn-aurora btn-aurora--primary" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Add Achievement
            </button>
          </div>

          <div className="skills-tabs" role="tablist" aria-label="Achievement categories">
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`skill-tab ${active ? 'is-active' : ''}`}
                  style={{ '--tab-accent': '#FF70C2' }}
                  onClick={() => setFilter(cat)}
                >
                  {active && (
                    <motion.span
                      layoutId="achFilterPill"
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
            <motion.div
              className="glass-panel glass-panel-glow empty-state-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="empty-state-icon" style={{ color: '#FF70C2', borderColor: 'rgba(255,112,194,0.4)' }}>
                <Trophy size={32} />
              </div>
              <h2>No Achievements Listed Yet</h2>
              <p>
                No rankings, awards, or milestones have been fabricated. Add your verified
                accomplishments with the button above or inside <code>INITIAL_ACHIEVEMENTS</code> in{' '}
                <code>src/data/portfolioData.js</code>.
              </p>
              <button type="button" className="btn-aurora btn-aurora--ghost" onClick={() => setModalOpen(true)}>
                <Plus size={15} /> Add Your First Achievement
              </button>
            </motion.div>
          ) : (
            <div className="cards-grid-3">
              {filtered.map((item) => (
                <article key={item.id} className="glass-panel glass-panel-glow" style={{ padding: '1.6rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span className="project-status-badge" style={{ color: '#FF70C2', borderColor: 'rgba(255,112,194,0.4)' }}>
                      {item.category}
                    </span>
                    <button
                      type="button"
                      className="icon-ghost-btn"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <h2 style={{ margin: '0 0 0.35rem', fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>
                    {item.title}
                  </h2>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--laser-cyan)', marginBottom: '0.7rem' }}>
                    {item.date}
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Permanent achievements can be saved in <code>INITIAL_ACHIEVEMENTS</code> inside{' '}
              <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>

      <PortalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        ariaLabel="Add Achievement"
      >
        <form onSubmit={handleAdd}>
          <div className="modal-header">
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Add Achievement</h2>
            <button type="button" className="modal-close-btn" onClick={() => setModalOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-form-grid">
            <div className="form-group">
              <label htmlFor="ach-cat">Category</label>
              <select
                id="ach-cat"
                className="form-input"
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              >
                {ACHIEVEMENT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c} style={{ background: '#0e091e' }}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="ach-date">Date</label>
              <input
                id="ach-date"
                className="form-input"
                placeholder="e.g. 2026"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="ach-title">Achievement Title</label>
            <input
              id="ach-title"
              required
              className="form-input"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="ach-desc">Description</label>
            <textarea
              id="ach-desc"
              required
              rows={3}
              className="form-input"
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="project-btn project-btn--secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-aurora btn-aurora--primary">
              Save Achievement
            </button>
          </div>
        </form>
      </PortalModal>
    </PageTransition>
  );
}
