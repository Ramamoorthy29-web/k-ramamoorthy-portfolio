/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Shield, Database, Cpu, HelpCircle, Terminal } from 'lucide-react';
import { personalInfo } from '../data';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'BLOCKCHAIN DEVELOPER',
    'FULL-STACK DEVELOPER',
    'CYBERSECURITY ENTHUSIAST',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        setTypedText(currentRole.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      } else {
        setTypedText(currentRole.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }

      // Speed control
      let speed = isDeleting ? 40 : 100;
      if (!isDeleting && charIndex === currentRole.length) {
        // Pause at the end
        speed = 2200;
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        speed = 500;
      }

      setTimeout(handleType, speed);
    };

    const typingTimeout = setTimeout(handleType, 100);
    return () => clearTimeout(typingTimeout);
  }, [charIndex, isDeleting, roleIndex]);

  const stats = [
    { value: '4', label: 'E2E PROJECTS', icon: Cpu },
    { value: '<5s', label: 'CHAIN VERIFY', icon: Database },
    { value: '2+', label: 'HACKATHONS', icon: HelpCircle },
    { value: '10+', label: 'CLUB LABS', icon: Shield },
  ];

  const triggerScroll = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 pt-24 overflow-hidden"
    >
      {/* Background radial gradient mask for glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-radial from-accent-cyan/5 to-transparent blur-3xl pointer-events-none" />

      {/* Decorative Scanner beam line */}
      <div className="scanner-line top-[20%] animate-sweep" />

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center relative z-10 select-none">
        
        {/* HUD Warning banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center gap-2 px-3 py-1 bg-accent-cyan/5 border border-accent-cyan/20 rounded-full mb-6"
        >
          <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-pulse" />
          <span className="font-mono text-[9px] tracking-widest text-accent-cyan font-bold uppercase">
            SECURE PORTS ACTIVE // LOCAL NODE: RUNNING
          </span>
        </motion.div>

        {/* Hero Title Eyebrow from theme */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-xs md:text-sm font-mono tracking-[0.4em] text-accent-cyan uppercase mb-4 font-semibold"
        >
          Architecting Digital Realities
        </motion.div>

        {/* Display Name with massive, ultra-bold cinematic typography */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-9xl font-display font-black leading-[0.85] tracking-[-0.04em] uppercase bg-linear-to-b from-white via-white/90 to-white/40 bg-clip-text text-transparent filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
        >
          K RAMA
          <br />
          MOORTHY
        </motion.h1>

        {/* Typing Roles Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-10 mt-6 flex items-center justify-center font-mono text-sm md:text-lg text-accent-cyan tracking-widest font-bold"
        >
          <Terminal className="w-4 h-4 mr-2 text-accent-cyan animate-pulse" />
          <span>{typedText}</span>
          <span className="w-2 h-5 bg-accent-cyan ml-1 animate-blink" />
        </motion.div>

        {/* Descriptive Subtitle with refined typography */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 text-xs md:text-[13px] leading-relaxed text-white/50 max-w-md font-sans tracking-wide"
        >
          A Computer Science undergrad specializing in designing high-integrity **decentralized smart contracts**,
          real-time **IoT telemetry systems**, and building bulletproof **digital infrastructures** through modern threat modeling.
        </motion.p>

        {/* Call to Actions using the design button specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-3.5 rounded-full font-mono text-xs tracking-widest text-[#050507] font-bold bg-accent-cyan hover:bg-accent-cyan/90 hover:scale-105 active:scale-95 shadow-[0_0_24px_rgba(0,242,255,0.4)] transition-all duration-300 cursor-pointer uppercase"
          >
            Initialize Builds
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-3.5 rounded-full font-mono text-xs tracking-widest text-white border border-white/10 bg-transparent hover:border-accent-cyan/30 hover:text-accent-cyan hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer uppercase"
          >
            Establish Comm
          </button>
        </motion.div>

        {/* HUD Live Stats bar styled with glass cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-20 w-full grid grid-cols-2 md:grid-cols-4 border border-white/10 divide-x divide-y md:divide-y-0 divide-white/10 bg-white/[0.02] backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="p-6 flex flex-col items-center justify-center text-center hover:bg-white/[0.02] transition-colors duration-300">
                <Icon className="w-4 h-4 text-accent-cyan/80 mb-2" />
                <span className="font-display text-xl md:text-2xl text-white font-black tracking-tight">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] tracking-wider text-slate-500 mt-1.5 uppercase font-semibold">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Down indicator */}
      <motion.button
        onClick={triggerScroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
      >
        <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase font-bold">
          SYS_SCROLL
        </span>
        <ChevronDown className="w-4 h-4 text-cyan-400" />
      </motion.button>
    </section>
  );
}
