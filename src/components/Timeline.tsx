/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, Trophy, Calendar, MapPin, Award, CheckCircle } from 'lucide-react';
import { experience, education, hackathons, awards, leadership } from '../data';

export default function Timeline() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'hackathons'>('experience');

  const tabs = [
    { id: 'experience', label: 'EXPERIENCE', icon: Briefcase },
    { id: 'education', label: 'ACADEMICS', icon: GraduationCap },
    { id: 'hackathons', label: 'AWARDS & HACKATHONS', icon: Trophy },
  ] as const;

  return (
    <section id="experience" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-2 mb-16 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase font-bold">
              SYS // TIMELINE_REGISTRY
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            CHRONOLOGICAL CHANNELS
          </h2>
          <p className="text-slate-400 text-xs md:text-sm font-mono mt-2 uppercase">
            SELECT CHANNEL TO MOUNT CHRONOLOGICAL NODES
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-16 bg-white/5 border border-white/10 p-1.5 rounded-2xl max-w-lg mx-auto backdrop-blur-md select-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3.5 px-3 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-accent-cyan/10 border border-accent-cyan/40 text-accent-cyan font-bold shadow-sm shadow-accent-cyan/5'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Timeline Node Stream */}
        <div className="relative border-l border-white/10 pl-6 md:pl-10 ml-4 md:ml-6 space-y-12">
          
          <AnimatePresence mode="wait">
            {/* Tab 1: EXPERIENCE */}
            {activeTab === 'experience' && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-12"
              >
                {experience.map((exp, i) => (
                  <div key={exp.id} className="relative group">
                    {/* Glowing outer bullet node */}
                    <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#050507] border border-accent-cyan/40 flex items-center justify-center group-hover:border-accent-cyan transition-colors duration-300">
                      <div className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan px-2.5 py-0.5 rounded uppercase font-semibold">
                            {exp.role.toUpperCase()}
                          </span>
                          <h3 className="text-xl font-display font-black text-white mt-2">
                            {exp.company}
                          </h3>
                        </div>
                        <div className="flex flex-col items-start md:items-end font-mono text-[11px] text-slate-400">
                          <span className="flex items-center gap-1.5 text-slate-300">
                            <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                            {exp.duration}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500 mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {exp.credentials && (
                        <div className="font-mono text-[10px] text-accent-purple bg-accent-purple/5 border border-accent-purple/20 px-3 py-1.5 rounded-lg inline-block">
                          CREDENTIAL: {exp.credentials}
                        </div>
                      )}

                      <ul className="space-y-2.5 mt-4">
                        {exp.points.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab 2: EDUCATION */}
            {activeTab === 'education' && (
              <motion.div
                key="education"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-12"
              >
                {education.map((edu) => (
                  <div key={edu.id} className="relative group">
                    <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#050507] border border-accent-purple/40 flex items-center justify-center group-hover:border-accent-purple transition-colors duration-300">
                      <div className="w-2 h-2 bg-accent-purple rounded-full animate-pulse" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs bg-accent-purple/10 border border-accent-purple/20 text-accent-purple px-2.5 py-0.5 rounded uppercase font-semibold">
                            {edu.degree}
                          </span>
                          <h3 className="text-xl font-display font-black text-white mt-2">
                            {edu.school}
                          </h3>
                        </div>
                        <div className="flex flex-col items-start md:items-end font-mono text-[11px] text-slate-400">
                          <span className="flex items-center gap-1.5 text-slate-300">
                            <Calendar className="w-3.5 h-3.5 text-accent-purple" />
                            {edu.duration}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500 mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {edu.location}
                          </span>
                        </div>
                      </div>

                      {/* Display CGPA/Percentage Metrics */}
                      <div className="flex gap-4 font-mono text-[10px] mt-2">
                        {edu.cgpa && (
                          <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1.5 rounded-lg font-bold">
                            CGPA: {edu.cgpa}
                          </span>
                        )}
                        {edu.percentage && (
                          <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1.5 rounded-lg font-bold">
                            PERCENTAGE: {edu.percentage}
                          </span>
                        )}
                      </div>

                      {/* Coursework mapping */}
                      {edu.coursework && (
                        <div className="mt-4">
                          <span className="font-mono text-[9px] text-slate-500 font-bold block mb-2 uppercase">CORE_COURSEWORK</span>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.coursework.map((course, idx) => (
                              <span key={idx} className="bg-white/5 border border-white/10 px-2.5 py-1 rounded text-slate-400 text-[10px] font-mono">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {edu.points && edu.points.length > 0 && (
                        <ul className="space-y-2.5 mt-4">
                          {edu.points.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-slate-300 leading-relaxed">
                              <span className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab 3: HACKATHONS */}
            {activeTab === 'hackathons' && (
              <motion.div
                key="hackathons"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-12"
              >
                {/* Hackathons mapping */}
                <div className="space-y-10">
                  <span className="font-mono text-[10px] text-slate-500 font-bold block border-b border-white/5 pb-2 uppercase tracking-widest">
                    ACTIVE_HACKATHON_RECORDS
                  </span>
                  
                  {hackathons.map((hack) => (
                    <div key={hack.id} className="relative group">
                      <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#050507] border border-accent-purple/40 flex items-center justify-center group-hover:border-accent-purple transition-colors duration-300">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-[9px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded font-bold uppercase">
                              {hack.award}
                            </span>
                            <h4 className="text-lg font-display font-black text-white mt-2 leading-snug">{hack.name}</h4>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-accent-purple" />
                            {hack.date}
                          </span>
                        </div>
                        <span className="font-mono text-[9px] text-slate-500 block truncate">{hack.organizer}</span>
                        <p className="text-slate-300 text-xs md:text-sm mt-3 leading-relaxed">
                          {hack.details[0]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Awards mapping */}
                <div className="space-y-10 pt-4">
                  <span className="font-mono text-[10px] text-slate-500 font-bold block border-b border-white/5 pb-2 uppercase tracking-widest">
                    AWARDS_AND_RECOGNITIONS
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {awards.map((award) => (
                      <div key={award.id} className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] relative overflow-hidden group hover:border-accent-purple/30 transition-all duration-300 shadow-lg">
                        <div className="flex items-start justify-between gap-2">
                          <Award className="w-7 h-7 text-yellow-500/80 group-hover:scale-110 transition-transform" />
                          <span className="font-mono text-[9px] text-slate-500">{award.year}</span>
                        </div>
                        <h4 className="text-sm font-display font-black text-white mt-3 leading-snug group-hover:text-accent-purple transition-colors">
                          {award.title}
                        </h4>
                        <span className="font-mono text-[9px] text-slate-400 block mt-1.5">{award.event}</span>
                        <p className="text-slate-400 text-[11px] mt-2 leading-relaxed font-sans">{award.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Leadership Activity */}
                <div className="space-y-10 pt-4">
                  <span className="font-mono text-[10px] text-slate-500 font-bold block border-b border-white/5 pb-2 uppercase tracking-widest">
                    LEADERSHIP_CHANNELS
                  </span>

                  {leadership.map((lead) => (
                    <div key={lead.id} className="relative group">
                      <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#050507] border border-accent-cyan/40 flex items-center justify-center">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs text-emerald-400 font-bold bg-emerald-500/5 border border-emerald-500/20 px-2 py-0.5 rounded">
                              {lead.role}
                            </span>
                            <h4 className="text-base font-display font-black text-slate-200 mt-2">{lead.organization}</h4>
                          </div>
                          <span className="font-mono text-[10px] text-slate-500 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                            {lead.duration}
                          </span>
                        </div>

                        <ul className="space-y-2 mt-3">
                          {lead.points.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500/70 mt-0.5 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
