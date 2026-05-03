// ─── Projects Section ────────────────────────────────────────────────────────
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolio';

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M7 17L17 7M17 7H7M17 7v10"/>
  </svg>
);
const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

// ── Project metrics pulled from CV ────────────────────────────────────────────
const projectMeta = {
  1: [
    { value: '10+', label: 'DB Schemas' },
    { value: '20+', label: 'Listings' },
    { value: '40%', label: 'Efficiency ↑' },
  ],
  2: [
    { value: '6',    label: 'Difficulty Levels' },
    { value: '100+', label: 'Students' },
    { value: '60%',  label: 'Effort Saved' },
  ],
  3: [
    { value: '100+', label: 'Registrations' },
    { value: 'Stripe', label: 'Payments' },
    { value: '50%',  label: 'Manual Work ↓' },
  ],
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const meta = projectMeta[project.id] || [];

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="project-card flex flex-col h-full"
    >
      {/* ── Banner ── */}
      <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden flex-shrink-0`}>
        <div className="absolute inset-0 cyber-grid opacity-20" />

        {/* Large project number watermark */}
        <div className="absolute bottom-2 right-4 font-orbitron font-black text-7xl text-white opacity-[0.07] leading-none select-none">
          {String(project.id).padStart(2, '0')}
        </div>

        {/* Project title overlay */}
        <div className="absolute inset-0 flex items-end p-5">
          <h3 className="font-orbitron font-bold text-white text-lg leading-tight drop-shadow-lg">
            {project.title}
          </h3>
        </div>

        {/* Hover CTA overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22 }}
          className="absolute inset-0 flex items-center justify-center gap-3"
          style={{ background: 'rgba(3,5,13,0.55)', backdropFilter: 'blur(4px)' }}
        >
          <a href={project.demo}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md font-rajdhani font-bold text-xs tracking-widest uppercase transition-all"
            style={{ background: 'rgba(0,200,240,0.18)', border: '1px solid var(--neon-blue)', color: 'var(--neon-blue)', cursor: 'none' }}
          >
            <ArrowIcon /> Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-md font-rajdhani font-bold text-xs tracking-widest uppercase transition-all"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', cursor: 'none' }}
          >
            <GithubIcon /> GitHub
          </a>
        </motion.div>
      </div>

      {/* ── Body ── */}
      <div className="p-5 flex flex-col flex-1">
        {/* Description */}
        <p className="text-[var(--text-secondary)] text-[13.5px] leading-[1.75] mb-4 flex-1">
          {project.description}
        </p>

        {/* Metrics row */}
        {meta.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-[var(--border-dim)]">
            {meta.map(m => (
              <div key={m.label} className="text-center">
                <div className="font-orbitron font-bold text-sm neon-text-blue">{m.value}</div>
                <div className="font-rajdhani text-[10px] text-[var(--text-muted)] tracking-wide leading-tight">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <a href={project.demo}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-md font-rajdhani font-bold text-[11px] tracking-widest uppercase transition-all duration-250"
            style={{ border: '1px solid var(--border-mid)', color: 'var(--neon-blue)', cursor: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,200,240,0.08)'; e.currentTarget.style.borderColor = 'var(--neon-blue)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-mid)'; }}
          >
            <ArrowIcon /> Demo
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-md font-rajdhani font-bold text-[11px] tracking-widest uppercase transition-all duration-250"
            style={{ border: '1px solid var(--border-dim)', color: 'var(--text-muted)', cursor: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'var(--border-mid)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-dim)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <GithubIcon /> Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.04, triggerOnce: true });

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,200,240,0.04) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="section-label mb-3">Portfolio</div>
          <h2 className="section-heading text-4xl md:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm mt-3 max-w-lg">
            Production-grade applications built with real-world constraints — authentication, APIs, payments, and scale.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
