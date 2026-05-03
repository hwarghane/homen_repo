// ─── Navbar ──────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar({ lightMode, toggleLightMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = navItems.map(n => n.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'backdrop-blur-2xl bg-[rgba(3,5,13,0.88)] border-b border-[var(--border-dim)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#hero"
          onClick={e => { e.preventDefault(); go('#hero'); }}
          className="font-orbitron font-black text-lg gradient-text select-none tracking-wider"
          whileHover={{ scale: 1.04 }}
        >
          HW<span style={{ color: 'var(--neon-blue)' }}>.</span>
        </motion.a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={e => { e.preventDefault(); go(item.href); }}
              className={`nav-link ${active === item.href.slice(1) ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLightMode}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border-mid)] bg-[rgba(8,13,26,0.7)] text-[var(--text-secondary)] hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-all duration-250 text-sm"
          >
            {lightMode ? '🌙' : '☀️'}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {[0,1,2].map(i => (
              <span key={i} className={`block h-px bg-[var(--neon-blue)] transition-all duration-300 ${
                i === 0 ? `w-5 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}` :
                i === 1 ? `w-5 ${menuOpen ? 'opacity-0 scale-x-0' : ''}` :
                          `w-5 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`
              }`} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden backdrop-blur-2xl bg-[rgba(3,5,13,0.96)] border-b border-[var(--border-dim)]"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {navItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={e => { e.preventDefault(); go(item.href); }}
                  className="nav-link py-3 border-b border-[var(--border-dim)] last:border-0"
                  style={{ cursor: 'pointer' }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
