/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, ShieldAlert, Award, Radio, CheckCircle, Languages, Globe } from 'lucide-react';
import { personalInfo } from '../data';

export default function About() {
  const vitals = [
    { label: 'NODE_IP_ADDR', value: '+91 81229 27202', icon: Radio },
    { label: 'PING_EMAIL', value: personalInfo.email, icon: Globe },
    { label: 'AVAILABILITY', value: 'IMMEDIATE', icon: CheckCircle },
    { label: 'LANGUAGES', value: 'TAMIL (NATIVE), ENGLISH (PROF)', icon: Languages },
  ];

  return (
    <section id="about" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-2 mb-16">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-purple tracking-widest uppercase font-bold">
              ROOT // PROFILE
            </span>
            <span className="h-[1px] w-12 bg-accent-purple/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            WHO IS K RAMAMOORTHY?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Cybernetic Blueprint SVG */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative aspect-square max-w-[360px] mx-auto rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-300 hover:border-accent-cyan/30">
              
              {/* Matrix scanline and corner accents */}
              <div className="absolute inset-0 bg-linear-to-b from-accent-cyan/5 to-transparent pointer-events-none" />
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-cyan" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-cyan" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-cyan" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-cyan" />
              
              {/* SVG Holographic avatar representation */}
              <div className="w-full h-44 flex items-center justify-center relative mt-4">
                <svg viewBox="0 0 100 100" className="w-40 h-40 text-accent-cyan drop-shadow-[0_0_15px_rgba(0,242,255,0.4)]">
                  {/* Outer glowing rings */}
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" className="animate-spin" style={{ animationDuration: '30s' }} />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="12 4" className="animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                  
                  {/* Cybernetic Head profile */}
                  <path d="M 50 25 C 38 25 35 35 35 45 C 35 55 40 58 43 65 C 44 68 42 72 42 75 L 58 75 C 58 72 56 68 57 65 C 60 58 65 55 65 45 C 65 35 62 25 50 25 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  
                  {/* Digital interface lines */}
                  <line x1="50" y1="10" x2="50" y2="20" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                  <line x1="10" y1="50" x2="25" y2="50" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                  <line x1="75" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
                  
                  {/* Internal targeting reticle */}
                  <circle cx="50" cy="45" r="4" fill="none" stroke="#7000ff" strokeWidth="1" />
                  <line x1="45" y1="45" x2="55" y2="45" stroke="#7000ff" strokeWidth="0.5" />
                  <line x1="50" y1="40" x2="50" y2="50" stroke="#7000ff" strokeWidth="0.5" />
                </svg>
                {/* Ping wave */}
                <div className="absolute top-[44%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-accent-purple/60 animate-ping pointer-events-none" />
              </div>

              {/* Status details inside blueprint card */}
              <div className="border-t border-white/5 pt-4 font-mono text-[9px] text-slate-500 flex justify-between items-center mt-2">
                <div>
                  <span className="block text-accent-cyan font-semibold">HOST_OS: LINUX_64</span>
                  <span className="block">STATUS: COMM_ACTIVE</span>
                </div>
                <div className="text-right">
                  <span className="block text-accent-purple font-semibold">LAT: 10.0118° N</span>
                  <span className="block">LON: 77.9625° E</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Personal Description & Vital Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Core Summary Paragraph */}
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8">
              {personalInfo.summary}
            </p>

            {/* Vitals Terminal Table */}
            <div className="border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-md p-6 font-mono text-xs text-slate-400">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <span>SYSTEM_VITAL_METRICS</span>
                <span className="text-accent-cyan animate-pulse">READY</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vitals.map((vital, i) => {
                  const Icon = vital.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 border border-white/5 hover:border-accent-cyan/20 p-3 rounded-lg bg-white/[0.01] hover:bg-white/[0.03] transition-colors duration-300">
                      <div className="w-8 h-8 rounded bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-accent-cyan" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[9px] text-slate-500 tracking-wider uppercase font-bold">{vital.label}</span>
                        <span className="block text-slate-200 text-[11px] truncate mt-0.5">{vital.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Interests pill lists */}
            <div className="mt-8">
              <span className="font-mono text-[9px] text-slate-500 font-bold tracking-widest block mb-3 uppercase">INTEREST_INDEX</span>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-accent-purple/5 border border-accent-purple/25 hover:border-accent-purple/50 text-accent-purple font-mono text-[10px] tracking-wider rounded-md transition-all duration-300"
                  >
                    #{interest.toUpperCase().replace(' ', '_')}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
