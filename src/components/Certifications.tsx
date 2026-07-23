/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, Award, CheckCircle, Calendar, GraduationCap, Cpu } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <section id="education" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-2 mb-16 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase font-bold">
              SYS // CREDENTIALS
            </span>
            <span className="h-[1px] w-12 bg-accent-cyan/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            CERTIFICATIONS
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const isNptel = cert.issuer.includes('IIT');
            const isInternship = cert.name.includes('Internship') || cert.name.includes('Merit');
            
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-md relative overflow-hidden flex flex-col justify-between hover:border-accent-cyan/30 hover:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 shadow-lg"
              >
                {/* Background layout decor */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-radial from-accent-cyan/10 to-transparent pointer-events-none" />

                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg border ${
                      isNptel 
                        ? 'bg-accent-purple/10 border-accent-purple/20 text-accent-purple' 
                        : isInternship 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        : 'bg-accent-cyan/10 border-accent-cyan/20 text-accent-cyan'
                    }`}>
                      {isNptel ? (
                        <GraduationCap className="w-4 h-4" />
                      ) : isInternship ? (
                        <Award className="w-4 h-4" />
                      ) : (
                        <Shield className="w-4 h-4" />
                      )}
                    </div>
                    
                    <span className="font-mono text-[9px] text-slate-500 font-semibold tracking-wider">
                      VERIFIED // NODE
                    </span>
                  </div>

                  {/* Certification Name */}
                  <div>
                    <h3 className="text-slate-200 font-display font-black text-sm md:text-base leading-snug group-hover:text-accent-cyan transition-colors">
                      {cert.name}
                    </h3>
                    <span className="font-mono text-[10px] text-slate-500 block mt-1.5">
                      {cert.issuer}
                    </span>
                  </div>
                </div>

                {/* Footer elements */}
                <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                  <span className="flex items-center gap-1.5 text-slate-400 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {cert.date}
                  </span>

                  <div className="flex items-center gap-1 text-emerald-400 font-bold">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>SECURE</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
