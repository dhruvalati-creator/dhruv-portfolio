import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Braces,
  Code2,
  Palette,
  Layout,
  Server,
  Database,
  GitBranch,
  Github,
  AppWindow,
  Sparkles,
} from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';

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
};

const SkillCard = React.forwardRef(function SkillCard({ skill, index }, ref) {
  const Icon = ICON_MAP[skill.icon] || Code2;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.03, 0.28), ease: [0.22, 1, 0.36, 1] }}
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
      <h3 className="skill-name">{skill.name}</h3>
      <div className="skill-tag">{skill.tag}</div>
      <p className="skill-summary">{skill.summary}</p>
    </motion.article>
  );
});

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="section-shell">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">02 // Technology Matrix</span>
          <h2 className="section-title">
            DIGITAL <span className="aurora-gradient-text">TOOLKIT.</span>
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and modern AI development tools I use to explore intelligent
            ideas and engineer responsive software.
          </p>
        </motion.div>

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
                    layoutId="skillTabIndicator"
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
      </div>
    </section>
  );
}
