import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Linkedin, Mail, Phone, Send, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard: ' + PERSONAL_INFO.email);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.('Copy unavailable — use the mailto link: ' + PERSONAL_INFO.email);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    onNotify?.('Opening your email client with a pre-filled message...');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">05 // Enter The Next Dimension</span>
          <h2 className="section-title">
            LET&apos;S CREATE SOMETHING{' '}
            <span className="aurora-gradient-text">EXTRAORDINARY.</span>
          </h2>
          <p className="section-subtitle">
            Have an interesting idea or opportunity? Let&apos;s connect and explore what&apos;s possible.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-cards-stack">
            <motion.div
              className="contact-card"
              style={{ '--contact-accent': '#00F5FF' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-icon-circle">
                <Mail size={21} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.16em',
                    color: 'var(--text-muted)',
                  }}
                >
                  DIRECT EMAIL
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginTop: '0.2rem',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                style={{
                  width: 38,
                  height: 38,
                  flexShrink: 0,
                  borderRadius: '10px',
                  border: '1px solid rgba(0,245,255,0.28)',
                  background: 'rgba(0,245,255,0.08)',
                  color: copied ? '#7CFFB2' : '#00F5FF',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </motion.div>

            <motion.a
              href={PERSONAL_INFO.phoneHref}
              className="contact-card"
              style={{ '--contact-accent': '#7CFFB2' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <div className="contact-icon-circle">
                <Phone size={21} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.16em',
                    color: 'var(--text-muted)',
                  }}
                >
                  PHONE LINE
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginTop: '0.2rem' }}>
                  {PERSONAL_INFO.phone}
                </div>
              </div>
              <ArrowUpRight size={18} color="#7CFFB2" style={{ flexShrink: 0 }} />
            </motion.a>

            <motion.a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              style={{ '--contact-accent': '#FF3CAC' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              <div className="contact-icon-circle">
                <Linkedin size={21} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.16em',
                    color: 'var(--text-muted)',
                  }}
                >
                  LINKEDIN PROFILE
                </div>
                <div
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginTop: '0.2rem',
                    overflowWrap: 'anywhere',
                    lineHeight: 1.35,
                  }}
                >
                  linkedin.com/in/dhruv-alati-344b11403
                </div>
              </div>
              <ArrowUpRight size={18} color="#FF3CAC" style={{ flexShrink: 0 }} />
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.22 }}
              style={{ marginTop: '0.5rem' }}
            >
              <MagneticButton
                as="a"
                href={`mailto:${PERSONAL_INFO.email}`}
                className="btn-aurora--ghost"
                style={{ width: '100%' }}
              >
                <Mail size={16} />
                LAUNCH DIRECT EMAIL
              </MagneticButton>
            </motion.div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-panel glass-panel-glow contact-form-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                color: 'var(--laser-cyan)',
                marginBottom: '1.35rem',
              }}
            >
              TRANSMIT A MESSAGE // MAILTO FALLBACK ACTIVE
            </div>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                className="form-input"
                placeholder="Ada Lovelace"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                required
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                className="form-input"
                placeholder="Tell me about your idea, project, or opportunity..."
                style={{ resize: 'vertical', minHeight: '116px' }}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </div>

            <MagneticButton type="submit" className="btn-aurora--primary" style={{ width: '100%' }}>
              <Send size={15} />
              SEND TRANSMISSION
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
