/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Send, Compass, ShieldAlert, CheckCircle, RefreshCw, Layers } from 'lucide-react';
import { personalInfo } from '../data';

interface SentMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', subject: '', message: '' });
  const [transmitting, setTransmitting] = useState<'idle' | 'encrypting' | 'routing' | 'success'>('idle');
  const [sentInboxes, setSentInboxes] = useState<SentMessage[]>([]);

  useEffect(() => {
    // Load sent messages from localStorage
    try {
      const saved = localStorage.getItem('kr_sent_messages');
      if (saved) {
        setSentInboxes(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  const validate = () => {
    let ok = true;
    const err = { name: '', email: '', subject: '', message: '' };

    if (!formData.name.trim()) {
      err.name = 'SENDER_ID is required.';
      ok = false;
    }
    if (!formData.email.trim()) {
      err.email = 'RETURN_ROUTE is required.';
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      err.email = 'Invalid routing email syntax.';
      ok = false;
    }
    if (!formData.subject.trim()) {
      err.subject = 'SIGNAL_SUBJECT is required.';
      ok = false;
    }
    if (!formData.message.trim()) {
      err.message = 'PAYLOAD is required.';
      ok = false;
    }

    setErrors(err);
    return ok;
  };

  const handleTransmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setTransmitting('encrypting');

    // Steps of packet transmission simulation
    setTimeout(() => {
      setTransmitting('routing');
    }, 1000);

    setTimeout(() => {
      setTransmitting('success');
      
      const newMsg: SentMessage = {
        id: Math.random().toString(),
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        timestamp: new Date().toLocaleTimeString(),
      };

      const updated = [newMsg, ...sentInboxes];
      setSentInboxes(updated);
      try {
        localStorage.setItem('kr_sent_messages', JSON.stringify(updated));
      } catch (err) {
        console.warn('Could not write to localStorage', err);
      }

      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2200);
  };

  const clearSentLogs = () => {
    setSentInboxes([]);
    try {
      localStorage.removeItem('kr_sent_messages');
    } catch (e) {}
  };

  return (
    <section id="contact" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-2 mb-16 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase font-bold">
              SYS // CHANNELS
            </span>
            <span className="h-[1px] w-12 bg-accent-cyan/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            COMMUNICATION HUB
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Geographic sweeping radar + Contact details (Col span 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md p-6 relative overflow-hidden shadow-2xl">
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-cyan/40" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/40" />
              
              {/* Spinning compass HUD radar representation */}
              <div className="w-full h-48 flex items-center justify-center relative bg-[#050507]/40 rounded-xl overflow-hidden border border-white/5 mb-6">
                <Compass className="w-24 h-24 text-accent-cyan/10 animate-spin" style={{ animationDuration: '45s' }} />
                
                {/* Horizontal sweep line */}
                <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/15 via-transparent to-transparent animate-sweep pointer-events-none" />
                
                {/* Center target ring */}
                <div className="absolute w-12 h-12 rounded-full border border-accent-cyan/20 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-ping" />
                </div>

                <div className="absolute bottom-3 left-3 font-mono text-[9px] text-slate-500">
                  <span className="block text-accent-cyan">PULSE: RADAR_ACTIVE</span>
                  <span className="block mt-0.5">TARGET: MADURAI_NODE</span>
                </div>
              </div>

              {/* Secure Communications Index */}
              <div className="space-y-4">
                <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase tracking-widest border-b border-white/5 pb-2">
                  COMM_CHANNELS
                </span>

                <div className="space-y-3 font-mono text-xs text-slate-300">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#050507]/40 border border-white/5 hover:border-accent-cyan/30 hover:bg-white/5 transition-all duration-300 group"
                  >
                    <Mail className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
                    <span className="truncate">{personalInfo.email}</span>
                  </a>

                  <a
                    href="tel:+918122927202"
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#050507]/40 border border-white/5 hover:border-accent-cyan/30 hover:bg-white/5 transition-all duration-300 group"
                  >
                    <Phone className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
                    <span>{personalInfo.phone}</span>
                  </a>

                  <a
                    href={`https://${personalInfo.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#050507]/40 border border-white/5 hover:border-accent-cyan/30 hover:bg-white/5 transition-all duration-300 group"
                  >
                    <Linkedin className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
                    <span className="truncate">{personalInfo.linkedin}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Active secure form (Col span 7) */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md p-6 lg:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/40" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-cyan/40" />

              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase tracking-widest border-b border-white/5 pb-3 mb-6">
                QUANTUM_SECURE_DISPATCH
              </span>

              {/* Form rendering */}
              {transmitting === 'idle' ? (
                <form onSubmit={handleTransmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-slate-500 text-[9px] font-bold uppercase block">SENDER_ID (NAME)</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-[#050507] border p-3 rounded-lg text-slate-200 focus:outline-hidden ${
                          errors.name ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-red-500 text-[9px] block font-bold">{errors.name}</span>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-slate-500 text-[9px] font-bold uppercase block">RETURN_ROUTE (EMAIL)</label>
                      <input
                        type="text"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full bg-[#050507] border p-3 rounded-lg text-slate-200 focus:outline-hidden ${
                          errors.email ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                        }`}
                        placeholder="johndoe@node.com"
                      />
                      {errors.email && <span className="text-red-500 text-[9px] block font-bold">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 text-[9px] font-bold uppercase block">SIGNAL_SUBJECT</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full bg-[#050507] border p-3 rounded-lg text-slate-200 focus:outline-hidden ${
                        errors.subject ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                      }`}
                      placeholder="Collaboration opportunity..."
                    />
                    {errors.subject && <span className="text-red-500 text-[9px] block font-bold">{errors.subject}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 text-[9px] font-bold uppercase block">PAYLOAD_MESSAGE</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className={`w-full bg-[#050507] border p-3 rounded-lg text-slate-200 focus:outline-hidden resize-none ${
                        errors.message ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                      }`}
                      placeholder="Write communication bytes..."
                    />
                    {errors.message && <span className="text-red-500 text-[9px] block font-bold">{errors.message}</span>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-accent-cyan hover:bg-accent-cyan/90 text-[#050507] font-bold rounded-xl tracking-widest text-[11px] uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5 fill-[#050507] text-[#050507]" />
                    TRANSMIT_SECURE_PACKET
                  </button>
                </form>
              ) : (
                // Transmitter Loader Animation
                <div className="py-12 flex flex-col items-center justify-center text-center font-mono space-y-4">
                  {transmitting === 'encrypting' && (
                    <>
                      <RefreshCw className="w-10 h-10 text-accent-cyan animate-spin" />
                      <span className="text-xs text-accent-cyan animate-pulse font-bold">[INFO] ENCRYPTING PACKET PAYLOAD...</span>
                    </>
                  )}
                  {transmitting === 'routing' && (
                    <>
                      <Layers className="w-10 h-10 text-accent-purple animate-pulse" />
                      <span className="text-xs text-accent-purple animate-pulse font-bold">[INFO] ROUTING DATA VIA SECURE VPN PROXY...</span>
                    </>
                  )}
                  {transmitting === 'success' && (
                    <>
                      <CheckCircle className="w-12 h-12 text-emerald-400 animate-bounce" />
                      <span className="text-xs text-emerald-400 font-bold uppercase">[OK] SIGNAL RECEIVED BY ROOT TERMINAL</span>
                      <button
                        onClick={() => setTransmitting('idle')}
                        className="px-4 py-2 bg-[#050507] hover:bg-white/5 border border-white/10 text-slate-400 text-[10px] rounded-lg tracking-wider transition-colors cursor-pointer mt-4"
                      >
                        TRANSMIT_ANOTHER_PACKET
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Local Inbox Display */}
              {sentInboxes.length > 0 && (
                <div className="mt-8 pt-8 border-t border-white/5 font-mono space-y-4">
                  <div className="flex items-center justify-between text-slate-500 text-[9px] font-bold">
                    <span>LOCAL_SENT_INBOX ({sentInboxes.length})</span>
                    <button onClick={clearSentLogs} className="text-red-500 hover:text-red-400 transition-colors uppercase cursor-pointer">
                      PURGE_LOGS
                    </button>
                  </div>

                  <div className="space-y-3.5 max-h-[160px] overflow-y-auto pr-1">
                    {sentInboxes.map((msg) => (
                      <div key={msg.id} className="p-3 bg-[#050507]/40 border border-white/5 rounded-lg text-[10px] space-y-1 text-slate-400 animate-fadeIn">
                        <div className="flex justify-between font-bold">
                          <span className="text-accent-cyan">{msg.name} // {msg.email}</span>
                          <span className="text-slate-500">{msg.timestamp}</span>
                        </div>
                        <div className="text-slate-300 font-bold">{msg.subject}</div>
                        <p className="text-slate-400 font-sans italic mt-1 leading-relaxed">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
