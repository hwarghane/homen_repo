// ─── App Root ────────────────────────────────────────────────────────────────
// Assembles all sections, manages theme state, and renders global UI elements

import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lightMode, setLightMode] = useState(false);

  // Apply light mode class to body
  useEffect(() => {
    document.body.classList.toggle('light-mode', lightMode);
  }, [lightMode]);

  return (
    <div className={`relative min-h-screen ${lightMode ? 'bg-[#f0f4ff]' : 'bg-[#020408]'}`}>
      {/* ── Global ambient effects ── */}
      {/* Scan line animation */}
      <div className="scanline" />

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* ── Navigation ── */}
      <Navbar lightMode={lightMode} toggleLightMode={() => setLightMode(!lightMode)} />

      {/* ── Main content ── */}
      <main>
        {/* Hero — fullscreen 3D landing */}
        <Hero />

        {/* About — bio + tilt card + skill bars */}
        <About />

        {/* Skills — tabbed grid with animated cards */}
        <Skills />

        {/* Projects — glass cards with 3D hover */}
        <Projects />

        {/* Experience & Education — futuristic timeline */}
        <Experience />

        {/* Contact — glowing form + social links */}
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
