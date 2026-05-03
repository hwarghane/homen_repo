// ─── Experience & Education Section ─────────────────────────────────────────
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/portfolio';

// ── Bullet achievements extracted from CV ─────────────────────────────────────
const bullets = {
  0: [
    'Developed 5+ responsive web modules using React.js and JavaScript',
    'Integrated REST APIs handling 100+ daily requests for real-time data rendering',
    'Optimised frontend components, reducing page load time by 30%',
    'Collaborated with a team of 4 to implement features and resolve 15+ bugs',
  ],
  1: [
    'B.Tech Computer Engineering — CGPA 6.7 / 10',
    'Core coursework: DSA, DBMS, OS, Web Technologies, Algorithms',
    'Coordinated technical events for 200+ participants at college tech fest',
    'Represented college basketball team in 3+ inter-university tournaments',
  ],
  2: ['HSC — Maharashtra State Board · 67.67%'],
  3: ['SSC — CBSE Board · 71.5%'],
};

function TimelineCard({ item, index, inView }) {
  const isWork = item.type === 'work';
  const accentColor = isWork ? 'var(--neon-blue)' : 'var(--neon-purple)';
  const accentGlow  = isWork ? 'rgba(0,200,240,0.12)' : 'rgba(168,85,247,0.12)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
      className="relative pl-10"
    >
      {/* Node */}
      <div className="absolute left-0 top-5 flex flex-col items-center">
        <div className="timeline-node" style={{ background: accentColor, boxShadow: `0 0 10px ${accentColor}, 0 0 20px ${accentGlow}` }} />
      </div>

      {/* Card */}
      <div className="glass-card corner-accent p-6 mb-2 transition-all duration-300 hover:border-[var(--border-mid)]">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            {/* Type badge */}
            <span className="inline-flex items-center gap-1.5 font-orbitron text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm mb-2"
              style={{ background: accentGlow, border: `1px solid ${accentColor}30`, color: accentColor }}>
              {isWork ? 'Work Experience' : 'Education'}
            </span>
            <h3 className="font-orbitron font-bold text-[15px] text-[var(--text-primary)] leading-tight">{item.title}</h3>
            <p className="font-rajdhani font-semibold text-sm mt-0.5" style={{ color: accentColor }}>{item.company}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <span className="font-rajdhani text-xs tracking-wider text-[var(--text-muted)] bg-[rgba(255,255,255,0.04)] border border-[var(--border-dim)] px-3 py-1 rounded-sm">
              {item.period}
            </span>
          </div>
        </div>

        {/* Bullet achievements */}
        <ul className="space-y-2">
          {(bullets[index] || [item.description]).map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-[6px] w-1 h-1 rounded-full flex-shrink-0" style={{ background: accentColor }} />
              <span className="text-[var(--text-secondary)] text-[13px] leading-[1.7]">{b}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[var(--border-dim)]">
          {item.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.04, triggerOnce: true });

  return (
    <section id="experience" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.04) 0%, transparent 65%)' }} />

      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="section-label mb-3">My Journey</div>
          <h2 className="section-heading text-4xl md:text-5xl">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical track */}
          <div className="absolute left-[4px] top-0 bottom-0 w-px">
            <motion.div
              className="timeline-track w-full h-full"
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: 'top' }}
            />
          </div>

          <div className="space-y-6">
            {experience.map((item, i) => (
              <TimelineCard key={i} item={item} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
