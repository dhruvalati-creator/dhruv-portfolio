import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { INITIAL_CERTIFICATIONS } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import PortalModal from '../components/PortalModal';

const CERT_STORAGE_KEY = 'dhruv_portfolio_certifications';

function loadCerts() {
  try {
    const raw = localStorage.getItem(CERT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_CERTIFICATIONS;
  } catch {
    return INITIAL_CERTIFICATIONS;
  }
}

export default function CertificationsPage({ onNotify }) {
  useDocumentTitle(
    'Certifications',
    'Verified certifications and credentials showcase — editable without fabricated entries.'
  );

  const [certs, setCerts] = useState(loadCerts);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({
    title: '',
    issuer: '',
    date: '',
    imageUrl: '',
    credentialUrl: '',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const entry = {
      id: `cert-${Date.now()}`,
      title: draft.title.trim(),
      issuer: draft.issuer.trim(),
      date: draft.date.trim() || 'Date Pending',
      imageUrl: draft.imageUrl.trim(),
      credentialUrl: draft.credentialUrl.trim(),
    };
    const next = [...certs, entry];
    setCerts(next);
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(next));
    setDraft({ title: '', issuer: '', date: '', imageUrl: '', credentialUrl: '' });
    setModalOpen(false);
    onNotify?.('Certificate added locally (saved in browser).');
  };

  const handleDelete = (id) => {
    const next = certs.filter((c) => c.id !== id);
    setCerts(next);
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(next));
    onNotify?.('Certificate removed from local preview.');
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <div className="page-header-split">
            <div>
              <span className="section-eyebrow">Certifications // Credentials</span>
              <h1 className="section-title">
                VERIFIED <span className="aurora-gradient-text">CERTIFICATIONS.</span>
              </h1>
              <p className="section-subtitle">
                Editable certificate showcase with issuer, issue date, preview image, and credential
                verification link.
              </p>
            </div>
            <button type="button" className="btn-aurora btn-aurora--primary" onClick={() => setModalOpen(true)}>
              <Plus size={16} /> Add Certificate
            </button>
          </div>

          {certs.length === 0 ? (
            <motion.div
              className="glass-panel glass-panel-glow empty-state-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="empty-state-icon">
                <Award size={32} />
              </div>
              <h2>No Certifications Added Yet</h2>
              <p>
                This space is kept strictly authentic — no placeholder or fake certificates are generated.
                Click &ldquo;Add Certificate&rdquo; to preview yours or add them permanently in{' '}
                <code>INITIAL_CERTIFICATIONS</code> inside <code>src/data/portfolioData.js</code>.
              </p>
              <button type="button" className="btn-aurora btn-aurora--ghost" onClick={() => setModalOpen(true)}>
                <Plus size={15} /> Add Your First Certificate
              </button>
            </motion.div>
          ) : (
            <div className="cards-grid-3">
              {certs.map((cert) => (
                <article key={cert.id} className="glass-panel glass-panel-glow cert-card">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="cert-card-img"
                    />
                  ) : (
                    <div className="cert-card-placeholder">
                      <Award size={30} color="#00F5FF" />
                    </div>
                  )}

                  <div className="cert-card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#00F5FF' }}>
                        {cert.date}
                      </span>
                      <button
                        type="button"
                        className="icon-ghost-btn"
                        aria-label={`Remove ${cert.title}`}
                        onClick={() => handleDelete(cert.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <h2 style={{ margin: '0.35rem 0', fontFamily: 'var(--font-heading)', fontSize: '1.18rem' }}>
                      {cert.title}
                    </h2>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      {cert.issuer}
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn"
                      >
                        View Credential <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Add permanent certificates inside <code>INITIAL_CERTIFICATIONS</code> in{' '}
              <code>src/data/portfolioData.js</code>.
            </span>
          </p>
        </div>
      </section>

      <PortalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        ariaLabel="Add Certificate"
      >
        <form onSubmit={handleAdd}>
          <div className="modal-header">
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Add Certificate</h2>
            <button type="button" className="modal-close-btn" onClick={() => setModalOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="form-group">
            <label htmlFor="cert-title">Certificate Title</label>
            <input
              id="cert-title"
              required
              className="form-input"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="Enter exact certificate title"
            />
          </div>
          <div className="modal-form-grid">
            <div className="form-group">
              <label htmlFor="cert-issuer">Issuing Organization</label>
              <input
                id="cert-issuer"
                required
                className="form-input"
                value={draft.issuer}
                onChange={(e) => setDraft({ ...draft, issuer: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cert-date">Issue Date</label>
              <input
                id="cert-date"
                className="form-input"
                placeholder="e.g. Jan 2026"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="cert-img">Certificate Image URL (optional)</label>
            <input
              id="cert-img"
              className="form-input"
              placeholder="/certs/my-cert.png"
              value={draft.imageUrl}
              onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="cert-url">Credential Link (optional)</label>
            <input
              id="cert-url"
              className="form-input"
              placeholder="https://..."
              value={draft.credentialUrl}
              onChange={(e) => setDraft({ ...draft, credentialUrl: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="project-btn project-btn--secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-aurora btn-aurora--primary">
              Save Certificate
            </button>
          </div>
        </form>
      </PortalModal>
    </PageTransition>
  );
}
