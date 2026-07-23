/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import InteractiveCanvas from './components/InteractiveCanvas';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { Shield, Github, Heart, Globe } from 'lucide-react';
import { personalInfo } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Active section scroll tracker
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.4;
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden selection:bg-accent-cyan/20 selection:text-accent-cyan" style={{ background: 'radial-gradient(circle at 50% 50%, #11111a 0%, #050507 100%)' }}>
      
      {/* Top ambient cinematic neon glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-radial from-accent-cyan/15 to-transparent pointer-events-none z-0" />

      {/* Cinematic 3D Canvas Background Engine */}
      <InteractiveCanvas activeSection={activeSection} />

      {/* Cockpit HUD Navbar */}
      <Header activeSection={activeSection} />

      {/* Main Flow Streams */}
      <main className="relative z-10 w-full flex flex-col">
        {/* HERO SECTION */}
        <Hero />

        {/* ABOUT PROFILE */}
        <About />

        {/* SKILLS CONSOLE */}
        <Skills />

        {/* PROJECTS SIMULATOR */}
        <Projects />

        {/* CHRONOLOGICAL TIMELINE */}
        <Timeline />

        {/* ACADEMICS & CREDENTIALS */}
        <Certifications />

        {/* COMMUNICATION SECURE HUB */}
        <Contact />
      </main>

      {/* Futuristic Command Terminal Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-[#050507]/90 backdrop-blur-md py-12 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-slate-500 select-none">
          
          {/* Left copyright and design credit */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-accent-cyan/80 animate-pulse" />
            </div>
            <div>
              <span className="block text-slate-300 font-bold font-display tracking-wider">K RAMAMOORTHY // PORTFOLIO</span>
              <span className="block text-[10px] mt-0.5">© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
            </div>
          </div>

          {/* Center decorative details */}
          <div className="hidden lg:flex items-center gap-3 text-center">
            <span className="text-[10px]">BUILT_WITH: REACT_19 // TAILWIND_V4 // BOLD_TYPOGRAPHY_THEME</span>
          </div>

          {/* Right socials or info */}
          <div className="flex items-center gap-4 text-[11px]">
            <a
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-accent-cyan transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>
            <span className="text-slate-800">|</span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-accent-cyan/60 fill-accent-cyan/20" />
              <span>INDIA</span>
            </span>
          </div>

        </div>
      </footer>
      
    </div>
  );
}
