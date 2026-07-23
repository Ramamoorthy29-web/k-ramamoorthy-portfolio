/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, Cpu, Database, Network, Code, Layers, Sparkles } from 'lucide-react';
import { skills } from '../data';
import { Skill } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'languages' | 'frameworks' | 'blockchain' | 'cybersecurity' | 'ai-ml' | 'tools'>('blockchain');
  const [activeSkill, setActiveSkill] = useState<Skill | null>(skills.find(s => s.category === 'blockchain') || null);

  const categories = [
    { id: 'blockchain', label: 'BLOCKCHAIN', icon: Network, desc: 'Ethereum, Smart Contracts, Consensus protocols' },
    { id: 'cybersecurity', label: 'CYBERSECURITY', icon: Shield, desc: 'Threat detection, Vulnerability mapping, CTF' },
    { id: 'frameworks', label: 'FRAMEWORKS', icon: Layers, desc: 'Full-stack Node, React, and Flask micro-servers' },
    { id: 'languages', label: 'LANGUAGES', icon: Code, desc: 'Systems and scripting codebases' },
    { id: 'ai-ml', label: 'AI / ML', icon: Cpu, desc: 'Network log classifications and anomaly scanners' },
    { id: 'tools', label: 'PLATFORMS', icon: Terminal, desc: 'Developer environments and terminal utilities' },
  ] as const;

  const filteredSkills = skills.filter((s) => s.category === selectedCategory);

  const handleCategoryChange = (category: typeof selectedCategory) => {
    setSelectedCategory(category);
    const firstSkill = skills.find(s => s.category === category);
    setActiveSkill(firstSkill || null);
  };

  return (
    <section id="skills" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-2 mb-16">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase font-bold">
              SYS // KNOWLEDGE_BASE
            </span>
            <span className="h-[1px] w-12 bg-accent-cyan/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            DECK & TECH_STACK
          </h2>
        </div>

        {/* Interactive Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md p-6 lg:p-8 overflow-hidden relative shadow-2xl">
          
          {/* Cyber design corner decorations */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-accent-cyan/60" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-accent-cyan/60" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-accent-cyan/60" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-accent-cyan/60" />

          {/* Left Console: Category Selector (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 pr-0 lg:pr-6 lg:border-r border-white/5">
            <span className="font-mono text-[9px] text-slate-500 tracking-wider uppercase font-bold block mb-2">
              CONSOLE_CATEGORIES
            </span>
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                    isSelected
                      ? 'bg-accent-cyan/10 border-accent-cyan/40 shadow-sm shadow-accent-cyan/5'
                      : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.03] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className={`p-2 rounded-lg border transition-colors ${
                      isSelected 
                        ? 'bg-accent-cyan/20 border-accent-cyan/40 text-accent-cyan' 
                        : 'bg-white/5 border-white/10 text-slate-400 group-hover:text-slate-200'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className={`font-mono text-[11px] tracking-widest font-bold block ${
                        isSelected ? 'text-accent-cyan' : 'text-slate-300 group-hover:text-slate-100'
                      }`}>
                        {cat.label}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 block truncate mt-0.5 max-w-[200px]">
                        {cat.desc}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Console: Detail Visualizer (Col span 8) */}
          <div className="lg:col-span-8 flex flex-col justify-between pt-6 lg:pt-0 pl-0 lg:pl-6">
            
            {/* Top segment: Grid of Skills in current category */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[9px] text-slate-500 tracking-wider uppercase font-bold">
                  SKILL_MATRIX_READOUT // {selectedCategory.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-accent-cyan/80">
                  {filteredSkills.length} CHANNELS FOUND
                </span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill) => {
                    const isActive = activeSkill?.name === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => setActiveSkill(skill)}
                        className={`p-3.5 rounded-xl border font-mono text-xs text-left transition-all duration-300 relative group cursor-pointer ${
                          isActive
                            ? 'bg-accent-purple/10 border-accent-purple/40 text-accent-purple shadow-sm shadow-accent-purple/5'
                            : 'bg-white/[0.01] border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="truncate pr-2 font-bold tracking-wide">{skill.name}</span>
                          <span className={`text-[9px] opacity-70 ${isActive ? 'text-accent-purple' : 'text-slate-500'}`}>
                            {skill.level}%
                          </span>
                        </div>
                        {/* Interactive mini neon trace line */}
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5 overflow-hidden rounded-b-xl">
                          <div 
                            className={`h-full transition-all duration-1000 ${isActive ? 'bg-accent-purple' : 'bg-white/10'}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom segment: Diagnostic visual display of active skill */}
            {activeSkill && (
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-8 border border-white/5 rounded-2xl bg-[#050507]/40 p-5 font-mono relative overflow-hidden"
              >
                {/* Visual backdrop grids */}
                <div className="absolute top-1/2 right-4 -translate-y-1/2 text-white/[0.02] pointer-events-none select-none font-bold text-7xl uppercase">
                  {activeSkill.name.split(' ')[0]}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center relative z-10">
                  
                  {/* Skill level orbit circle visualization */}
                  <div className="sm:col-span-4 flex justify-center">
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="56" cy="56" r="44" fill="transparent" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="6" />
                        <motion.circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="transparent"
                          stroke={selectedCategory === 'cybersecurity' ? '#00f2ff' : '#7000ff'}
                          strokeWidth="6"
                          strokeDasharray={276.4}
                          initial={{ strokeDashoffset: 276.4 }}
                          animate={{ strokeDashoffset: 276.4 - (276.4 * activeSkill.level) / 100 }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xl font-bold text-white font-display">{activeSkill.level}%</span>
                        <span className="text-[8px] text-slate-500 tracking-wider">CAPACITY</span>
                      </div>
                    </div>
                  </div>

                  {/* Core readouts */}
                  <div className="sm:col-span-8 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">DIAGNOSTIC_LOG</span>
                    </div>
                    <div className="space-y-1.5 text-slate-400 text-[11px] leading-relaxed">
                      <div>
                        <span className="text-slate-500">CHANNEL_NAME:</span>{' '}
                        <span className="text-slate-200 font-bold">{activeSkill.name.toUpperCase()}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">SECTOR_INDEX:</span>{' '}
                        <span className="text-accent-cyan font-bold">{selectedCategory.toUpperCase()}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">INTEGRITY:</span>{' '}
                        <span className="text-emerald-400 font-bold">OPTIMAL_STATE (99.98% OK)</span>
                      </div>
                      <div>
                        <span className="text-slate-500">TELEMETRY_LOGS:</span>{' '}
                        <span className="text-slate-400 italic">
                          Deployment tested inside {activeSkill.category === 'blockchain' ? 'smart contracts' : 'cyber suites'} of Ramamoorthy's projects with successful validation metrics.
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
