import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  FileSearch,
  Mic,
  Plus,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';

export function BurnoutDashboardMockup() {
  return (
    <div className="mockup-frame" aria-label="Employee Burnout Predictor dashboard visual mockup">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span style={{ background: '#FF3CAC' }} />
          <span style={{ background: '#8B35FF' }} />
          <span style={{ background: '#00F5FF' }} />
        </div>
        <span style={{ color: '#00F5FF' }}>AI_SENTIMENT_CORE // MONITOR</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
        {[
          { label: 'SENTIMENT', val: 'ANALYZING', color: '#7CFFB2' },
          { label: 'RISK SCORE', val: 'SCORING', color: '#00F5FF' },
          { label: 'WORKLOAD', val: 'INSIGHTS', color: '#B380FF' },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: '0.6rem 0.65rem',
              borderRadius: '12px',
              background: 'rgba(139, 53, 255, 0.09)',
              border: '1px solid rgba(221, 229, 240, 0.08)',
              minWidth: 0,
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.54rem', color: 'var(--text-muted)' }}>
              {item.label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 600,
                color: item.color,
                marginTop: '0.18rem',
              }}
            >
              {item.val}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '140px',
          borderRadius: '14px',
          padding: '0.8rem',
          background: 'linear-gradient(180deg, rgba(139,53,255,0.12) 0%, rgba(0,245,255,0.03) 100%)',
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

        <svg viewBox="0 0 360 110" style={{ width: '100%', height: '100px', overflow: 'visible' }}>
          <defs>
            <linearGradient id="waveLineUp" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B35FF" />
              <stop offset="50%" stopColor="#00F5FF" />
              <stop offset="100%" stopColor="#7CFFB2" />
            </linearGradient>
            <linearGradient id="waveAreaUp" x1="0%" y1="0%" x2="0%" y2="100%">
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
            fill="url(#waveAreaUp)"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,78 C40,70 65,30 110,42 C155,54 180,22 230,36 C275,48 310,18 360,28"
            fill="none"
            stroke="url(#waveLineUp)"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          />
          {[
            [110, 42, '#8B35FF'],
            [230, 36, '#00F5FF'],
            [360, 28, '#7CFFB2'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={5.5} fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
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

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {['Sentiment Parser', 'Workload Monitor', 'Risk Matrix', 'HR Console'].map((chip) => (
          <span key={chip} className="mockup-chip">
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AuditorDocumentMockup() {
  const checks = [
    { label: 'Total Marks Check', status: 'VERIFIED', color: '#7CFFB2' },
    { label: 'Duplicate Scan', status: 'CHECKED', color: '#00F5FF' },
    { label: 'CO Mapping', status: 'MAPPED', color: '#FF70C2' },
    { label: "Bloom's Analysis", status: 'TAGGED', color: '#B380FF' },
  ];

  return (
    <div className="mockup-frame" aria-label="Question Paper Quality Auditor scanning visual mockup">
      <div className="scan-laser-line" aria-hidden="true" />
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span style={{ background: '#00F5FF' }} />
          <span style={{ background: '#FF3CAC' }} />
          <span style={{ background: '#7CFFB2' }} />
        </div>
        <span style={{ color: '#FF70C2' }}>EXAM_AUDIT_ENGINE // SCANNING</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '0.75rem', flex: 1 }}>
        <div
          style={{
            borderRadius: '14px',
            padding: '0.85rem',
            background: 'rgba(255, 60, 172, 0.06)',
            border: '1px solid rgba(0, 245, 255, 0.22)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.52rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.58rem',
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
                  i === 0 ? 'linear-gradient(90deg, #00F5FF, #FF3CAC)' : 'rgba(221, 229, 240, 0.16)',
              }}
            />
          ))}
          <div style={{ marginTop: 'auto', display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            {['CO1', 'CO2', 'L3', 'L4'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.54rem',
                  padding: '0.18rem 0.42rem',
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {checks.map((item) => (
            <div
              key={item.label}
              style={{
                padding: '0.6rem 0.7rem',
                borderRadius: '12px',
                background: 'rgba(16, 10, 34, 0.76)',
                border: `1px solid color-mix(in srgb, ${item.color} 32%, transparent)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.68rem',
                  color: '#F4F7FC',
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={12} color={item.color} />
                <span>{item.label}</span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.54rem',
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
          fontSize: '0.6rem',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <ShieldCheck size={13} color="#7CFFB2" /> Syllabus &amp; Numbering Audit
        </span>
        <span style={{ color: '#FF70C2' }}>REPORT READY</span>
      </div>
    </div>
  );
}

export function AssistantTerminalMockup() {
  const bars = [26, 48, 72, 40, 88, 56, 94, 62, 42, 76, 52, 34];
  return (
    <div className="mockup-frame" aria-label="Personal AI Laptop Assistant visual mockup">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span style={{ background: '#7CFFB2' }} />
          <span style={{ background: '#00F5FF' }} />
          <span style={{ background: '#8B35FF' }} />
        </div>
        <span style={{ color: '#7CFFB2' }}>LAPTOP_AI // IN DEVELOPMENT</span>
      </div>

      {/* Voice Waveform Orb */}
      <div
        style={{
          borderRadius: '16px',
          padding: '1.2rem 1rem',
          background: 'radial-gradient(circle at 50% 50%, rgba(124,255,178,0.14), rgba(0,245,255,0.05) 60%, transparent)',
          border: '1px solid rgba(124, 255, 178, 0.24)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.9rem',
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            background: 'linear-gradient(135deg, rgba(124,255,178,0.22), rgba(0,245,255,0.2))',
            border: '1px solid rgba(124,255,178,0.55)',
            boxShadow: '0 0 28px rgba(124,255,178,0.28)',
            color: '#7CFFB2',
          }}
        >
          <Mic size={22} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', height: '42px' }}>
          {bars.map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [`${Math.max(16, h * 0.45)}%`, `${h}%`, `${Math.max(16, h * 0.45)}%`] }}
              transition={{ duration: 1.5, delay: i * 0.08, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '4px',
                borderRadius: '999px',
                background: i % 2 === 0 ? '#7CFFB2' : '#00F5FF',
                boxShadow: `0 0 10px ${i % 2 === 0 ? 'rgba(124,255,178,0.6)' : 'rgba(0,245,255,0.6)'}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Command Console */}
      <div
        style={{
          flex: 1,
          borderRadius: '14px',
          padding: '0.85rem',
          background: 'rgba(6, 4, 14, 0.85)',
          border: '1px solid rgba(0, 245, 255, 0.16)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.66rem',
          display: 'grid',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#00F5FF' }}>
          <Terminal size={12} />
          <span>&gt; Ready for voice or text command...</span>
        </div>
        <div style={{ color: 'var(--text-secondary)', paddingLeft: '1.1rem' }}>
          module: <span style={{ color: '#7CFFB2' }}>openai_api_bridge</span>
        </div>
        <div style={{ color: 'var(--text-secondary)', paddingLeft: '1.1rem' }}>
          automation: <span style={{ color: '#B380FF' }}>task_runner (WIP)</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {['Voice / Text', 'OpenAI API', 'Python Scripts', 'Automation'].map((chip) => (
          <span key={chip} className="mockup-chip">
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EditableProjectMockup({ onEdit }) {
  return (
    <div
      className="mockup-frame"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        borderStyle: 'dashed',
        borderColor: 'rgba(255, 60, 172, 0.42)',
        background:
          'radial-gradient(circle at 50% 45%, rgba(255,60,172,0.1), rgba(139,53,255,0.06) 55%, rgba(8,6,18,0.92))',
      }}
      aria-label="Editable additional project placeholder visual"
    >
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: '20px',
          display: 'grid',
          placeItems: 'center',
          background: 'rgba(255, 60, 172, 0.12)',
          border: '1px solid rgba(255, 60, 172, 0.42)',
          color: '#FF70C2',
          boxShadow: '0 0 32px rgba(255, 60, 172, 0.22)',
        }}
      >
        <Wand2 size={28} />
      </div>

      <div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            color: '#FF70C2',
            marginBottom: '0.45rem',
          }}
        >
          PROJECT SLOT 04 // EDITABLE
        </div>
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.15rem',
            fontWeight: 700,
            color: '#FFFFFF',
            marginBottom: '0.45rem',
          }}
        >
          Add Your Next Creation Here
        </div>
        <p style={{ margin: '0 auto', maxWidth: '30ch', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Customize name, description, features, tech stack, links &amp; preview image anytime.
        </p>
      </div>

      {onEdit && (
        <button type="button" className="project-btn" onClick={onEdit}>
          <Plus size={15} /> Customize Slot
        </button>
      )}
    </div>
  );
}

export default function ProjectVisual({ project, onEditSlot }) {
  if (project.previewImage) {
    return (
      <div className="mockup-frame" style={{ padding: 0, overflow: 'hidden' }}>
        <img
          src={project.previewImage}
          alt={project.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '320px' }}
        />
      </div>
    );
  }

  switch (project.visualType) {
    case 'dashboard':
      return <BurnoutDashboardMockup />;
    case 'auditor':
      return <AuditorDocumentMockup />;
    case 'assistant':
      return <AssistantTerminalMockup />;
    case 'editable':
    default:
      return <EditableProjectMockup onEdit={onEditSlot} />;
  }
}
