// ─── About Section ───────────────────────────────────────────────────────────
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '../data/portfolio';

// ── 3D Tilt wrapper ───────────────────────────────────────────────────────────
function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const onMove = e => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -6;
    const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  6;
    setStyle({ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`, transition: 'transform 0.12s ease' });
  };
  const onLeave = () => setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)', transition: 'transform 0.4s ease' });

  return <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={style} className={className}>{children}</div>;
}

// ── Skill bar ─────────────────────────────────────────────────────────────────
function SkillBar({ name, level, delay, inView }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-rajdhani font-semibold text-sm text-[var(--text-primary)] tracking-wide">{name}</span>
        <span className="font-orbitron text-[11px] neon-text-blue">{level}%</span>
      </div>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.4, delay, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>
    </div>
  );
}

const topSkills = [
  { name: 'React.js / JavaScript', level: 88 },
  { name: 'Node.js / Express.js',  level: 82 },
  { name: 'MongoDB / MySQL',        level: 82 },
  { name: 'REST API Development',   level: 85 },
  { name: 'PHP / MVC Architecture', level: 72 },
];

const infoRows = [
  { label: 'Location', value: 'Wardha, Maharashtra' },
  { label: 'Email',    value: 'homenwarghane44@gmail.com' },
  { label: 'Degree',   value: 'B.Tech Computer Engineering' },
  { label: 'Status',   value: 'Open to Opportunities' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">About Me</div>
          <h2 className="section-heading text-4xl md:text-5xl">
            The Developer <span className="gradient-text">Behind the Code</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Left — avatar ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="flex justify-center lg:justify-start"
          >
            <Tilt>
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-[rgba(0,200,240,0.18)] animate-spin-slow" />
                {/* Mid ring */}
                <div className="absolute inset-5 rounded-full border border-[rgba(168,85,247,0.2)] animate-spin-rev" />
                {/* Glow ring */}
                <div className="absolute inset-10 rounded-full animate-pulse-ring" />

                {/* Avatar */}
                <div className="absolute inset-12 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(0,200,240,0.12), rgba(168,85,247,0.12))', border: '1px solid rgba(0,200,240,0.18)' }}>
                  <div className="text-center">
                    <div className="font-orbitron font-black text-4xl gradient-text">HW</div>
                    <div className="font-rajdhani text-[10px] tracking-[0.25em] text-[var(--text-muted)] mt-1 uppercase">Dev</div>
                  </div>
                </div>

                {/* Floating chips */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-3 -right-3 glass-card px-3 py-2 text-center"
                >
                  <div className="font-orbitron font-bold text-base neon-text-blue">1+</div>
                  <div className="font-rajdhani text-[10px] text-[var(--text-muted)]">Yr Exp</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="absolute -bottom-3 -left-3 glass-card px-3 py-2 text-center"
                >
                  <div className="font-orbitron font-bold text-base neon-text-purple">3</div>
                  <div className="font-rajdhani text-[10px] text-[var(--text-muted)]">Projects</div>
                </motion.div>
              </div>
            </Tilt>
          </motion.div>

          {/* ── Right — bio + skills ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.25 }}
          >
            <Tilt className="glass-card corner-accent p-7">
              {/* Bio */}
              <p className="text-[var(--text-secondary)] text-[14.5px] leading-[1.8] mb-3">
                {personalInfo.bio}
              </p>
              <p className="text-[var(--text-muted)] text-[13.5px] leading-[1.8] mb-7">
                {personalInfo.bio2}
              </p>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-7 pb-7 border-b border-[var(--border-dim)]">
                {infoRows.map(row => (
                  <div key={row.label}>
                    <div className="font-rajdhani text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase mb-0.5">{row.label}</div>
                    <div className="font-rajdhani font-semibold text-[13px] text-[var(--text-primary)]">{row.value}</div>
                  </div>
                ))}
              </div>

              {/* Skill bars */}
              <div>
                <div className="font-orbitron text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase mb-4">Core Proficiencies</div>
                {topSkills.map((s, i) => (
                  <SkillBar key={s.name} {...s} delay={0.4 + i * 0.1} inView={inView} />
                ))}
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
