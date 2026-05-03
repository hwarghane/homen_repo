// ─── Hero Section ────────────────────────────────────────────────────────────
import { useRef, useEffect, useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo } from '../data/portfolio';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

// ── Animated counter ─────────────────────────────────────────────────────────
const stats = [
  { value: '1+',   label: 'Year Experience',    sub: 'CosmoGeek Intern' },
  { value: '3',    label: 'Projects Delivered', sub: 'MERN · PHP · Node' },
  { value: '100+', label: 'API Calls / Day',    sub: 'Production REST APIs' },
  { value: '15+',  label: 'Bug Fixes',          sub: 'Team collaboration' },
];

// ── Terminal code block ───────────────────────────────────────────────────────
const codeLines = [
  { indent: 0, token: 'keyword', text: 'const ' },
  { indent: 0, token: 'var',     text: 'developer' },
  { indent: 0, token: 'op',      text: ' = {' },
  { indent: 1, token: 'key',     text: 'name:    ' },
  { indent: 1, token: 'str',     text: '"Homen Warghane",' },
  { indent: 1, token: 'key',     text: 'role:    ' },
  { indent: 1, token: 'str',     text: '"Full Stack Developer",' },
  { indent: 1, token: 'key',     text: 'stack:   ' },
  { indent: 1, token: 'arr',     text: '["MERN", "PHP", "MySQL"],' },
  { indent: 1, token: 'key',     text: 'status:  ' },
  { indent: 1, token: 'bool',    text: 'open_to_work,' },
  { indent: 1, token: 'key',     text: 'passion: ' },
  { indent: 1, token: 'str',     text: '"Building scalable apps",' },
  { indent: 0, token: 'op',      text: '};' },
];

const tokenColor = {
  keyword: '#a855f7',
  var:     '#00c8f0',
  op:      '#94a3b8',
  key:     '#f1f5f9',
  str:     '#06ecd8',
  arr:     '#fbbf24',
  bool:    '#f97316',
};

function CodeBlock() {
  return (
    <div className="glass-card corner-accent p-5 font-mono text-[13px] leading-7 select-none overflow-hidden">
      {/* Terminal header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[var(--border-dim)]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-rajdhani text-xs tracking-widest text-[var(--text-muted)] uppercase">developer.js</span>
      </div>
      {codeLines.map((line, i) => (
        <div key={i} style={{ paddingLeft: line.indent * 20 }}>
          <span style={{ color: tokenColor[line.token] }}>{line.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const mousePos = useRef({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onMove = e => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center overflow-hidden cyber-grid">

      {/* 3D canvas */}
      <div className="absolute inset-0 z-0">
        {mounted && (
          <Suspense fallback={null}>
            <HeroCanvas mousePos={mousePos} />
          </Suspense>
        )}
      </div>

      {/* Gradient vignette */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse 80% 70% at 20% 50%, rgba(0,200,240,0.03) 0%, rgba(3,5,13,0.65) 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left column ── */}
          <div>
            {/* Availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[rgba(6,236,216,0.2)] bg-[rgba(6,236,216,0.04)] mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-cyan)] animate-pulse" />
              <span className="font-rajdhani text-xs font-700 tracking-[0.2em] text-[var(--neon-cyan)] uppercase">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
              className="font-orbitron font-black leading-[1.05] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
            >
              <span className="text-[var(--text-primary)]">Homen</span>
              <br />
              <span className="gradient-text">Warghane</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-rajdhani font-semibold mb-6"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', letterSpacing: '0.04em' }}
            >
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',    2200,
                  'MERN Stack Engineer',     2200,
                  'REST API Developer',      2200,
                  'Problem Solver',          2200,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
                className="neon-text-blue"
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.55 }}
              className="text-[var(--text-secondary)] text-[15px] leading-[1.75] mb-9 max-w-lg"
            >
              Aspiring Software Engineer building scalable full-stack applications with the MERN stack.
              Currently interning at <span className="text-[var(--neon-blue)] font-medium">CosmoGeek</span>,
              shipping production React modules and REST APIs.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button onClick={() => scrollTo('projects')} className="btn-secondary">
                View Projects
              </button>
              <button onClick={() => scrollTo('contact')} className="btn-primary">
                Contact Me
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5"
            >
              {stats.map(s => (
                <div key={s.label} className="glass-card p-4 text-center">
                  <div className="font-orbitron font-black text-xl neon-text-blue mb-0.5">{s.value}</div>
                  <div className="font-rajdhani font-semibold text-xs text-[var(--text-primary)] tracking-wide leading-tight">{s.label}</div>
                  <div className="font-rajdhani text-[10px] text-[var(--text-muted)] mt-0.5 tracking-wide">{s.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right column — code block ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="hidden lg:block"
          >
            <CodeBlock />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-rajdhani text-[10px] tracking-[0.3em] text-[var(--text-muted)] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[var(--neon-blue)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
