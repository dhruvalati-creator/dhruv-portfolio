import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';

export default function ContactPage({ onNotify }) {
  useDocumentTitle(
    'Contact',
    'Connect with Dhruv Alati via GitHub, LinkedIn, Gmail, phone, or the contact form.'
  );

  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const copyText = async (label, value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      onNotify?.(`${label} copied: ${value}`);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedField(key);
        onNotify?.(`${label} copied: ${value}`);
        setTimeout(() => setCopiedField(null), 2200);
      } catch {
        onNotify?.(`Copy unavailable — ${label}: ${value}`);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectText = form.subject.trim() || `Portfolio Inquiry from ${form.name || 'Visitor'}`;
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectText)}&body=${body}`;
    onNotify?.('Opening your email application with your pre-filled message...');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <span className="section-eyebrow">Contact // Get In Touch</span>
          <h1 className="section-title">
            LET&apos;S CREATE SOMETHING{' '}
            <span className="aurora-gradient-text">EXTRAORDINARY.</span>
          </h1>
          <p className="section-subtitle">
            Open to internship opportunities, collaborations, hackathons, and interesting technology
            conversations. Reach out directly through any channel below.
          </p>

          <div className="contact-grid">
            <div className="contact-cards-stack">
              {/* GitHub */}
              <motion.a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                style={{ '--contact-accent': '#DDE5F0' }}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="contact-icon-circle">
                  <Github size={21} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-card-label">GITHUB</div>
                  <div className="contact-card-value">github.com/dhruvalati-creator</div>
                </div>
                <ArrowUpRight size={18} color="#DDE5F0" style={{ flexShrink: 0 }} />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                style={{ '--contact-accent': '#FF70C2' }}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
              >
                <div className="contact-icon-circle">
                  <Linkedin size={21} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-card-label">LINKEDIN</div>
                  <div className="contact-card-value">linkedin.com/in/dhruv-alati-344b11403</div>
                </div>
                <ArrowUpRight size={18} color="#FF70C2" style={{ flexShrink: 0 }} />
              </motion.a>

              {/* Gmail */}
              <motion.div
                className="contact-card"
                style={{ '--contact-accent': '#00F5FF' }}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
              >
                <div className="contact-icon-circle">
                  <Mail size={21} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-card-label">GMAIL</div>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-card-value">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('Email', PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="copy-icon-btn"
                  style={{ color: copiedField === 'email' ? '#7CFFB2' : '#00F5FF' }}
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </motion.div>

              {/* Phone */}
              <motion.div
                className="contact-card"
                style={{ '--contact-accent': '#7CFFB2' }}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
              >
                <div className="contact-icon-circle">
                  <Phone size={21} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-card-label">PHONE</div>
                  <a href={PERSONAL_INFO.phoneHref} className="contact-card-value">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('Phone number', PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="copy-icon-btn"
                  style={{
                    color: copiedField === 'phone' ? '#7CFFB2' : '#7CFFB2',
                    borderColor: 'rgba(124,255,178,0.34)',
                    background: 'rgba(124,255,178,0.08)',
                  }}
                >
                  {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </motion.div>
            </div>

            <motion.form
              onSubmit={handleSubmit}
              className="glass-panel glass-panel-glow contact-form-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  color: 'var(--laser-cyan)',
                  marginBottom: '1.35rem',
                }}
              >
                SEND A MESSAGE // MAILTO FALLBACK ACTIVE
              </div>

              <div className="modal-form-grid">
                <div className="form-group">
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  required
                  className="form-input"
                  placeholder="Internship opportunity / Project collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  rows={4}
                  required
                  className="form-input"
                  placeholder="Write your message here..."
                  style={{ resize: 'vertical', minHeight: '120px' }}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <MagneticButton type="submit" className="btn-aurora--primary" style={{ width: '100%' }}>
                <Send size={15} />
                Send Message
              </MagneticButton>
            </motion.form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
