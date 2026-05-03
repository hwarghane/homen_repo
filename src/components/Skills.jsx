// ─── Skills Section ──────────────────────────────────────────────────────────
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolio';

// ── SVG tech logos (inline, no external deps) ─────────────────────────────────
const TechIcon = ({ name }) => {
  const icons = {
    'React.js':    <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.5" fill="#00c8f0"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00c8f0" strokeWidth="1.2" fill="none"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00c8f0" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00c8f0" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/></svg>,
    'JavaScript':  <svg viewBox="0 0 24 24" fill="#fbbf24"><rect x="2" y="2" width="20" height="20" rx="2"/><text x="5" y="18" fontSize="11" fontWeight="bold" fill="#1a1a1a">JS</text></svg>,
    'HTML5':       <svg viewBox="0 0 24 24" fill="#f97316"><path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm13.5 5H8l.2 2.5h9l-.6 6.5L12 18.5l-4.6-1.5-.3-3.5h2.4l.2 1.8 2.3.6 2.3-.6.3-3H7.5L7 8z"/></svg>,
    'CSS3':        <svg viewBox="0 0 24 24" fill="#3b82f6"><path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm13 4.5l-.3 3H9.5l.2 2h7l-.8 8L12 21.5l-3.9-1-.3-3h2.4l.2 1.5 1.6.4 1.6-.4.3-3H8.5l-.5-5.5h9z"/></svg>,
    'Bootstrap':   <svg viewBox="0 0 24 24" fill="#a855f7"><rect x="2" y="2" width="20" height="20" rx="3"/><text x="5" y="17" fontSize="10" fontWeight="bold" fill="white">B</text></svg>,
    'PHP':         <svg viewBox="0 0 24 24" fill="#818cf8"><ellipse cx="12" cy="12" rx="10" ry="6" stroke="#818cf8" strokeWidth="1.2" fill="rgba(129,140,248,0.15)"/><text x="7" y="15.5" fontSize="7" fontWeight="bold" fill="#818cf8">PHP</text></svg>,
    'Node.js':     <svg viewBox="0 0 24 24" fill="#4ade80"><path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.3l6.5 3.6v7.2L12 18.7l-6.5-3.6V7.9L12 4.3z"/></svg>,
    'Express.js':  <svg viewBox="0 0 24 24" fill="none"><rect x="2" y="10" width="20" height="4" rx="2" fill="rgba(241,245,249,0.15)" stroke="rgba(241,245,249,0.4)" strokeWidth="1"/><text x="5" y="14" fontSize="5" fill="rgba(241,245,249,0.7)" fontWeight="bold">express</text></svg>,
    'REST APIs':   <svg viewBox="0 0 24 24" fill="none" stroke="#06ecd8" strokeWidth="1.5"><path d="M4 12h16M12 4l8 8-8 8"/></svg>,
    'MVC Arch.':   <svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5"><rect x="2" y="3" width="6" height="5" rx="1"/><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="16" y="3" width="6" height="5" rx="1"/><path d="M5 8v4M12 8v4M19 8v4M5 12h14M12 16v4"/></svg>,
    'Java':        <svg viewBox="0 0 24 24" fill="#f97316"><path d="M8.5 18.5s-.8.5.6.6c1.6.2 2.5.2 4.3-.2 0 0 .5.3 1.1.5-3.9 1.7-8.9-.1-6-1zM8 16.3s-.9.7.5.8c1.8.2 3.2.2 5.6-.3 0 0 .3.3.8.5-5 1.5-10.5.1-6.9-1zM13.5 11.5c1 1.1-.3 2.2-.3 2.2s2.5-1.3 1.4-2.9c-1.1-1.5-1.9-2.3 2.6-4.9 0 0-7.1 1.8-3.7 5.6z"/><path d="M18.5 19.8s.6.5-.6.9c-2.3.7-9.5.9-11.5.03-.7-.3.6-.7 1-.8.4-.1.7-.1.7-.1-.8-.6-5.3 1.1-2.3 1.6 8.3 1.3 15.1-.6 12.7-1.6zM9 13.5s-3.8.9-1.3 1.2c1 .1 3-.1 4.9-.5 1.5-.3 3-.9 3-.9s-1 .4-1.8.8c-7.1 1.9-10.4.5-8.4-.8 1.7-1.1 3.6-.8 3.6-.8zM16.5 17c7.2-3.7 3.9-7.3 1.5-6.8-.5.1-.8.2-.8.2s.2-.3.6-.5c4.5-1.6 8 4.7-1.5 7.2 0 0 .1-.1.2-.1zM14 3s2.2 2.2-2.1 5.6c-3.4 2.7-.8 4.2 0 6-2-1.8-3.4-3.4-2.4-4.9 1.4-2.1 5.3-3.1 4.5-6.7z"/></svg>,
    'C / C++':     <svg viewBox="0 0 24 24" fill="none"><text x="2" y="16" fontSize="10" fontWeight="bold" fill="#60a5fa">C++</text></svg>,
    'MongoDB':     <svg viewBox="0 0 24 24" fill="#4ade80"><path d="M12 2C9 6 7 9 7 13c0 2.8 2.2 5 5 5s5-2.2 5-5c0-4-2-7-5-11zm0 14.5c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z"/></svg>,
    'MySQL':       <svg viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 3C7 3 3 4.3 3 6v12c0 1.7 4 3 9 3s9-1.3 9-3V6c0-1.7-4-3-9-3zm0 2c4.4 0 7 1.1 7 1s-2.6 1-7 1-7-1-7-1 2.6-1 7-1z"/></svg>,
    'Mongoose':    <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.5"><path d="M12 3c-5 0-9 1.3-9 3v12c0 1.7 4 3 9 3s9-1.3 9-3V6c0-1.7-4-3-9-3z"/></svg>,
    'REST CRUD':   <svg viewBox="0 0 24 24" fill="none" stroke="#06ecd8" strokeWidth="1.5"><rect x="3" y="3" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="17" width="18" height="4" rx="1"/></svg>,
    'Git':         <svg viewBox="0 0 24 24" fill="#f97316"><path d="M23.1 11.6L12.4.9a1.5 1.5 0 00-2.1 0L8.1 3.1l2.6 2.6a1.8 1.8 0 012.3 2.3l2.5 2.5a1.8 1.8 0 11-1.1 1.1L12 9.1v6.3a1.8 1.8 0 11-1.5 0V9a1.8 1.8 0 01-1-2.4L7 4.1 1 10.1a1.5 1.5 0 000 2.1l10.7 10.7a1.5 1.5 0 002.1 0l9.3-9.3a1.5 1.5 0 000-2z"/></svg>,
    'GitHub':      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>,
    'VS Code':     <svg viewBox="0 0 24 24" fill="#60a5fa"><path d="M17.5 1.5l-9 8.5-4-3L1 9l4 3-4 3 3.5 2 4-3 9 8.5 4.5-2v-17l-4.5-2zm.5 15.5l-6-5.5 6-5.5v11z"/></svg>,
    'Figma':       <svg viewBox="0 0 24 24" fill="none"><rect x="8" y="2" width="8" height="6" rx="3" fill="#f97316"/><rect x="8" y="9" width="8" height="6" rx="3" fill="#a855f7"/><rect x="8" y="16" width="8" height="6" rx="3" fill="#4ade80"/><circle cx="16" cy="12" r="3" fill="#38bdf8"/></svg>,
    'DSA':         <svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5"><path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/></svg>,
    'Algorithms':  <svg viewBox="0 0 24 24" fill="none" stroke="#06ecd8" strokeWidth="1.5"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1"/><path d="M5.5 8v4h13V8M12 12v4"/></svg>,
  };
  return (
    <div className="w-8 h-8 flex items-center justify-center">
      {icons[name] || <span className="text-xl">{name[0]}</span>}
    </div>
  );
};

const categoryMeta = {
  Frontend: { color: '#00c8f0', glow: 'rgba(0,200,240,0.12)',  label: 'Frontend' },
  Backend:  { color: '#a855f7', glow: 'rgba(168,85,247,0.12)', label: 'Backend'  },
  Database: { color: '#06ecd8', glow: 'rgba(6,236,216,0.12)',  label: 'Database' },
  Tools:    { color: '#f97316', glow: 'rgba(249,115,22,0.12)', label: 'Tools'    },
};

function SkillCard({ skill, index, meta }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.92 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="skill-card p-4 flex flex-col items-center gap-2.5 relative overflow-hidden"
      style={{
        borderColor: hovered ? meta.color : 'var(--border-dim)',
        boxShadow: hovered ? `0 0 20px ${meta.glow}, 0 8px 30px rgba(0,0,0,0.4)` : 'none',
      }}
    >
      {/* Glow bg */}
      <div className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(circle at center, ${meta.glow} 0%, transparent 70%)`, opacity: hovered ? 1 : 0 }} />

      {/* Icon */}
      <motion.div
        animate={hovered ? { scale: 1.2 } : { scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative z-10"
      >
        <TechIcon name={skill.name} />
      </motion.div>

      {/* Name */}
      <span className="font-rajdhani font-semibold text-xs tracking-wide text-center relative z-10 transition-colors duration-250 leading-tight"
        style={{ color: hovered ? meta.color : 'var(--text-secondary)' }}>
        {skill.name}
      </span>

      {/* Level bar */}
      <div className="w-full relative z-10">
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            style={{ background: `linear-gradient(90deg, ${meta.color}, rgba(255,255,255,0.25))` }}
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{ duration: 1.1, delay: index * 0.05 + 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('Frontend');
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const cats = Object.keys(skills);

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,200,240,0.04) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="section-label mb-3">Technical Skills</div>
          <h2 className="section-heading text-4xl md:text-5xl">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {cats.map(cat => {
            const m = categoryMeta[cat];
            const isActive = active === cat;
            return (
              <button key={cat} onClick={() => setActive(cat)}
                className="px-5 py-2 font-orbitron text-[10px] font-bold tracking-[2px] uppercase rounded-md transition-all duration-250"
                style={{
                  border: `1px solid ${isActive ? m.color : 'var(--border-dim)'}`,
                  color: isActive ? m.color : 'var(--text-muted)',
                  background: isActive ? m.glow : 'transparent',
                  boxShadow: isActive ? `0 0 16px ${m.glow}` : 'none',
                  cursor: 'none',
                }}
              >
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={active} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {skills[active].map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} meta={categoryMeta[active]} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 glass-card p-5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-[var(--border-dim)]">
            {cats.map(cat => {
              const m = categoryMeta[cat];
              return (
                <div key={cat} className="px-4">
                  <div className="font-orbitron font-black text-2xl mb-0.5" style={{ color: m.color }}>{skills[cat].length}</div>
                  <div className="font-rajdhani text-[11px] tracking-[0.15em] text-[var(--text-muted)] uppercase">{cat}</div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
