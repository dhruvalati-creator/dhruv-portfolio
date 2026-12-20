import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  AppWindow,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Layout,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

const ICON_MAP = {
  terminal: Terminal,
  cpu: Cpu,
  braces: Braces,
  code: Code2,
  palette: Palette,
  layout: Layout,
  server: Server,
  database: Database,
  gitBranch: GitBranch,
  github: Github,
  appWindow: AppWindow,
  sparkles: Sparkles,
  network: Network,
  brain: Brain,
  activity: Activity,
  fileText: FileText,
};

const SkillCard = React.forwardRef(function SkillCard({ skill, index }, ref) {
  const Icon = ICON_MAP[skill.icon] || Code2;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.36, delay: Math.min(index * 0.025, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="skill-card"
      style={{ '--card-accent': skill.accent }}
      onPointerMove={handleMove}
    >
      <div className="skill-card-head">
        <div className="skill-icon-box">
          <Icon size={22} />
        </div>
        <span className="skill-cat-pill">{skill.category}</span>
      </div>
      <h2 className="skill-name">{skill.name}</h2>
      <div className="skill-tag">{skill.tag}</div>
      <p className="skill-summary">{skill.summary}</p>
    </motion.article>
  );
});

export default function SkillsPage() {
  useDocumentTitle(
    'Skills & Technologies',
    'Programming languages, frontend, backend, database, developer tools, and core AI/ML/NLP concepts.'
  );

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <section className="section-shell page-top-section">
        <div className="container">
          <span className="section-eyebrow">Skills // Technology Matrix</span>
          <h1 className="section-title">
            DIGITAL <span className="aurora-gradient-text">TOOLKIT.</span>
          </h1>
          <p className="section-subtitle">
            Technologies, developer tools, and core Computer Science &amp; AI fundamentals I work with
            to explore ideas and build practical software.
          </p>

          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`skill-tab ${isActive ? 'is-active' : ''}`}
                  style={{ '--tab-accent': category.accent }}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsPageTabIndicator"
                      className="skill-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>

          <motion.div layout className="skills-grid">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="subtle-footnote">
            <Sparkles size={14} color="#00F5FF" />
            <span>
              Skills are presented by category and focus area without arbitrary percentage ratings.
            </span>
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
