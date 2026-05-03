// ─── Contact Section ─────────────────────────────────────────────────────────
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo, socialLinks } from '../data/portfolio';

// ── SVG icons ─────────────────────────────────────────────────────────────────
const SocialSVG = {
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  email: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
};

// ── Info rows ─────────────────────────────────────────────────────────────────
const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const StatusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const contactInfo = [
  { Icon: LocationIcon, label: 'Location', value: 'Wardha, Maharashtra, India' },
  { Icon: MailIcon,     label: 'Email',    value: 'homenwarghane44@gmail.com' },
  { Icon: PhoneIcon,    label: 'Phone',    value: '+91-8975607747' },
  { Icon: StatusIcon,   label: 'Status',   value: 'Open to internships & full-time roles' },
];

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = e => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1500);
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="section-label mb-3">Get In Touch</div>
          <h2 className="section-heading text-4xl md:text-5xl">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm mt-3 max-w-lg">
            Open to internship opportunities, full-time roles, and interesting project collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── Left — info ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Contact info */}
            <div className="glass-card p-6">
              <div className="font-orbitron text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase mb-5">Contact Details</div>
              <div className="space-y-4">
                {contactInfo.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0"
                      style={{ background: 'rgba(0,200,240,0.08)', border: '1px solid var(--border-dim)', color: 'var(--neon-blue)' }}>
                      <Icon />
                    </div>
                    <div>
                      <div className="font-rajdhani text-[10px] tracking-[0.15em] text-[var(--text-muted)] uppercase">{label}</div>
                      <div className="font-rajdhani font-semibold text-[13px] text-[var(--text-primary)] mt-0.5 break-all">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="glass-card p-6">
              <div className="font-orbitron text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase mb-4">Find Me Online</div>
              <div className="flex gap-3">
                {socialLinks.map(s => (
                  <motion.a
                    key={s.name}
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="social-icon"
                    aria-label={s.name}
                    title={s.name}
                  >
                    {SocialSVG[s.icon]}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-5" style={{ borderColor: 'rgba(6,236,216,0.15)' }}>
              <div className="flex items-center gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--neon-cyan)]" style={{ boxShadow: '0 0 8px var(--neon-cyan)' }} />
                  <div className="absolute inset-0 rounded-full bg-[var(--neon-cyan)] animate-ping opacity-40" />
                </div>
                <div>
                  <div className="font-orbitron text-[11px] text-[var(--neon-cyan)] tracking-wider">AVAILABLE</div>
                  <div className="font-rajdhani text-xs text-[var(--text-muted)] mt-0.5">Typically responds within 24 hours</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="glass-card corner-accent p-7">
              <h3 className="font-orbitron font-bold text-base text-[var(--text-primary)] mb-6">
                Send a Message
              </h3>

              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-14"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(6,236,216,0.1)', border: '1px solid rgba(6,236,216,0.3)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h4 className="font-orbitron font-bold text-lg neon-text-cyan mb-2">Message Sent</h4>
                  <p className="text-[var(--text-muted)] text-sm mb-6">Thanks for reaching out — I'll get back to you soon.</p>
                  <button onClick={() => { setStatus(null); setForm({ name:'', email:'', subject:'', message:'' }); }}
                    className="btn-primary">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-rajdhani text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase block mb-1.5">Name</label>
                      <input type="text" name="name" value={form.name} onChange={onChange}
                        placeholder="Your name" required className="neon-input" />
                    </div>
                    <div>
                      <label className="font-rajdhani text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase block mb-1.5">Email</label>
                      <input type="email" name="email" value={form.email} onChange={onChange}
                        placeholder="your@email.com" required className="neon-input" />
                    </div>
                  </div>
                  <div>
                    <label className="font-rajdhani text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase block mb-1.5">Subject</label>
                    <input type="text" name="subject" value={form.subject} onChange={onChange}
                      placeholder="What's this about?" required className="neon-input" />
                  </div>
                  <div>
                    <label className="font-rajdhani text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase block mb-1.5">Message</label>
                    <textarea name="message" value={form.message} onChange={onChange}
                      placeholder="Tell me about your project or opportunity..." required rows={5}
                      className="neon-input resize-none" />
                  </div>
                  <button type="submit" disabled={status === 'sending'}
                    className="btn-secondary w-full mt-1 flex items-center justify-center gap-2"
                    style={{ cursor: 'none' }}>
                    {status === 'sending' ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
