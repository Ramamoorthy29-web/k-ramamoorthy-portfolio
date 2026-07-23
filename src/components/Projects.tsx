/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Network, Cpu, Database, Eye, Award, Code, CheckCircle, RefreshCw, AlertTriangle, Play, HelpCircle } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [simulationActive, setSimulationActive] = useState(false);

  // Simulation specific states
  // 1. BharatChain States
  const [certName, setCertName] = useState('RAMKANNAN K');
  const [verifyStep, setVerifyStep] = useState<'idle' | 'hash' | 'ipfs' | 'contract' | 'done'>('idle');
  const [generatedHash, setGeneratedHash] = useState('');

  // 2. SOS Alert States
  const [sosActive, setSosActive] = useState(false);
  const [sosLogs, setSosLogs] = useState<string[]>([]);
  const [currentCoords, setCurrentCoords] = useState({ lat: '10.0118', lon: '77.9625' });

  // 3. Cyber Defense States
  const [scanning, setScanning] = useState(false);
  const [threatLogs, setThreatLogs] = useState<{ id: string; ip: string; payload: string; status: 'BLOCKED' | 'SAFE' }[]>([]);

  // 4. Smart Parking States
  const [parkingSlots, setParkingSlots] = useState([
    { id: 1, occupied: true, type: 'IR' },
    { id: 2, occupied: false, type: 'ULTRASONIC' },
    { id: 3, occupied: true, type: 'ULTRASONIC' },
    { id: 4, occupied: false, type: 'IR' },
    { id: 5, occupied: false, type: 'ULTRASONIC' },
    { id: 6, occupied: true, type: 'IR' },
  ]);

  // Handle mock systems
  // BharatChain simulator trigger
  const runBharatChainVerify = () => {
    if (!certName.trim()) return;
    setVerifyStep('hash');
    
    // Hash phase
    setTimeout(() => {
      setVerifyStep('ipfs');
      const mockSha = 'SHA256_' + Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
      setGeneratedHash(mockSha);
    }, 800);

    // IPFS lookup phase
    setTimeout(() => {
      setVerifyStep('contract');
    }, 1600);

    // Smart contract verification phase
    setTimeout(() => {
      setVerifyStep('done');
    }, 2400);
  };

  // SOS trigger
  const triggerSOS = () => {
    if (sosActive) {
      setSosActive(false);
      setSosLogs([]);
      return;
    }
    setSosActive(true);
    setSosLogs(['[INFO] Initializing ESP32 Wi-Fi hardware...', '[OK] ESP32 Wi-Fi Mesh Connected.']);
    
    setTimeout(() => {
      setSosLogs(prev => [...prev, '[INFO] Fetching GPS telemetry...', '[OK] Latitude: 10.0118N, Longitude: 77.9625E']);
      setCurrentCoords({
        lat: (10.0118 + (Math.random() - 0.5) * 0.02).toFixed(4),
        lon: (77.9625 + (Math.random() - 0.5) * 0.02).toFixed(4),
      });
    }, 800);

    setTimeout(() => {
      setSosLogs(prev => [...prev, '[WARN] DISTRESS SIGNAL TRANSMITTED!', '[INFO] Listening on port 3000 (Flask Backend)...', '[OK] Host acknowledged. Responder team dispatched.']);
    }, 1600);
  };

  // Cyber Defense suite
  useEffect(() => {
    if (!scanning) return;
    const interval = setInterval(() => {
      const randomIP = `192.168.1.${Math.floor(Math.random() * 254)}`;
      const payloads = [
        { payload: 'SQLi - UNION SELECT', status: 'BLOCKED' },
        { payload: 'SYN Flood sequence', status: 'BLOCKED' },
        { payload: 'HTTP GET /index.html', status: 'SAFE' },
        { payload: 'SSH Attempt (admin)', status: 'BLOCKED' },
        { payload: 'DNS Query google.com', status: 'SAFE' },
      ] as const;
      
      const payloadSel = payloads[Math.floor(Math.random() * payloads.length)];
      setThreatLogs(prev => [
        { id: Math.random().toString(), ip: randomIP, payload: payloadSel.payload, status: payloadSel.status },
        ...prev.slice(0, 5)
      ]);
    }, 1200);

    return () => clearInterval(interval);
  }, [scanning]);

  // Smart Parking toggler
  const toggleSlot = (id: number) => {
    setParkingSlots(slots =>
      slots.map(s => (s.id === id ? { ...s, occupied: !s.occupied } : s))
    );
  };

  const getAvailableCount = () => {
    return parkingSlots.filter(s => !s.occupied).length;
  };

  return (
    <section id="projects" className="relative py-32 w-full px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start gap-2 mb-16">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase font-bold">
              SYS // EXPERIMENTAL_BUILDS
            </span>
            <span className="h-[1px] w-12 bg-accent-cyan/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase">
            ARCHITECTED WORKS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Projects Tabs Selector (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[9px] text-slate-500 tracking-wider uppercase font-bold block mb-1">
              SELECT_PROJECT_RECORD
            </span>
            {projects.map((proj) => {
              const isSelected = selectedProject.id === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => {
                    setSelectedProject(proj);
                    setSimulationActive(false);
                    // Reset all simulators
                    setVerifyStep('idle');
                    setSosActive(false);
                    setScanning(false);
                  }}
                  className={`flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                    isSelected
                      ? 'bg-white/5 border-accent-cyan/30 shadow-lg'
                      : 'bg-white/[0.01] border-white/5 hover:border-white/10 hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Active accent background glow */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/5 to-transparent pointer-events-none" />
                  )}

                  <div className="flex items-start justify-between w-full">
                    <span className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                      {proj.date}
                    </span>
                    {proj.award && (
                      <div className="flex items-center gap-1 font-mono text-[8px] text-yellow-400 bg-yellow-500/5 border border-yellow-500/20 px-1.5 py-0.5 rounded uppercase font-bold">
                        <Award className="w-2.5 h-2.5" />
                        AWARDED
                      </div>
                    )}
                  </div>

                  <h3 className={`text-base font-display font-black uppercase mt-2 leading-snug transition-colors ${
                    isSelected ? 'text-accent-cyan' : 'text-slate-300 group-hover:text-slate-100'
                  }`}>
                    {proj.title.split('—')[0]}
                  </h3>
                  
                  <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase truncate w-full">
                    {proj.company}
                  </span>

                  {/* Tech Pill highlights */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {proj.techStack.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-[9px] font-mono bg-[#050507]/40 border border-white/5 px-2 py-0.5 rounded text-slate-400">
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 3 && (
                      <span className="text-[9px] font-mono text-slate-500 self-center">
                        +{proj.techStack.length - 3} MORE
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Active Project Glass Panel with Live Simulator (Col span 7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md p-6 lg:p-8 relative overflow-hidden shadow-2xl"
              >
                {/* Visual decorations */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/30" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-cyan/30" />

                {/* Header detail */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-5 mb-5 font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 tracking-widest block uppercase font-bold">PROJECT_ACTIVE_RECORD</span>
                    <span className="text-xs text-accent-cyan tracking-wider uppercase font-semibold">
                      {selectedProject.category.replace('-', '_')} // INTERN_v2.0
                    </span>
                  </div>
                  <button
                    onClick={() => setSimulationActive(!simulationActive)}
                    className="flex items-center justify-center gap-1.5 px-4 py-2 bg-accent-purple/10 hover:bg-accent-purple/20 text-accent-purple border border-accent-purple/30 rounded-full text-[10px] tracking-widest uppercase font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(112,0,255,0.3)] cursor-pointer self-start sm:self-auto font-mono"
                  >
                    <Play className="w-3 h-3 fill-accent-purple text-accent-purple" />
                    {simulationActive ? 'RESET_SIMULATOR' : 'INITIALIZE_SIMULATOR'}
                  </button>
                </div>

                {/* Render normal overview OR active simulation interface */}
                {!simulationActive ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-display font-black text-white uppercase tracking-tight leading-snug">
                        {selectedProject.title}
                      </h3>
                      {selectedProject.award && (
                        <div className="mt-3 flex items-center gap-2 text-xs font-mono text-yellow-400 bg-yellow-500/5 border border-yellow-500/10 p-3 rounded-lg">
                          <Award className="w-4 h-4 shrink-0 text-yellow-400" />
                          <span>{selectedProject.award}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3.5">
                      <span className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-wider block">KEY_ARCHITECTURAL_SPECS</span>
                      <ul className="space-y-3">
                        {selectedProject.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-slate-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full shrink-0 mt-1.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-3">DEPLOYED_STACK_INDEX</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-[#050507]/40 border border-white/5 rounded font-mono text-[10px] text-slate-400 hover:text-white hover:border-accent-cyan/20 transition-all duration-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  // Holographic Interactive Simulators
                  <div className="space-y-5 font-mono text-xs">
                    
                    {/* SIMULATOR 1: BHARATCHAIN */}
                    {selectedProject.id === 'proj-1' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between bg-accent-cyan/5 border border-accent-cyan/10 p-3 rounded-lg text-accent-cyan">
                          <span className="text-[10px] font-bold">MODE: SMART_CONTRACT_HOLOGRAPHIC_SIM</span>
                          <span className="text-[9px] px-2 py-0.5 bg-accent-cyan/10 rounded font-bold">STATUS: STANDBY</span>
                        </div>
                        
                        <div className="space-y-3">
                          <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">CERTIFICATE_STAKEHOLDER_NAME</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={certName}
                              onChange={(e) => {
                                setCertName(e.target.value);
                                setVerifyStep('idle');
                              }}
                              className="flex-1 bg-[#050507] border border-white/10 p-3 rounded-lg text-slate-200 focus:outline-hidden focus:border-accent-cyan/50"
                              placeholder="Enter verify name..."
                            />
                            <button
                              onClick={runBharatChainVerify}
                              className="px-5 py-3 bg-accent-cyan hover:bg-accent-cyan/90 text-[#050507] font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,242,255,0.4)] cursor-pointer text-[11px]"
                            >
                              VERIFY_NODE
                            </button>
                          </div>
                        </div>

                        <div className="bg-[#050507] border border-white/10 rounded-lg p-4 space-y-2 text-[10px] min-h-[140px] flex flex-col justify-center">
                          {verifyStep === 'idle' && (
                            <div className="text-center text-slate-500 py-6">
                              <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                              <span>Ready. Awaiting stake verify signal.</span>
                            </div>
                          )}

                          {verifyStep !== 'idle' && (
                            <div className="space-y-1.5 text-slate-400">
                              <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-bold">[OK]</span> 
                                <span>Hashing record metadata for: {certName}</span>
                              </div>
                              
                              {verifyStep !== 'hash' && (
                                <div className="flex items-center gap-2 animate-fadeIn">
                                  <span className="text-emerald-400 font-bold">[OK]</span>
                                  <span>SHA-256 Checksum generated: <span className="text-accent-purple font-semibold">{generatedHash}</span></span>
                                </div>
                              )}

                              {(verifyStep === 'contract' || verifyStep === 'done') && (
                                <div className="flex items-center gap-2 animate-fadeIn">
                                  <span className="text-emerald-400 font-bold">[OK]</span>
                                  <span>Querying IPFS decentralised storage hash: QmXoyp...</span>
                                </div>
                              )}

                              {verifyStep === 'done' && (
                                <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between text-accent-cyan font-bold text-xs animate-fadeIn">
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-accent-cyan animate-pulse" />
                                    <span>CERTIFICATE VERIFIED</span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-semibold">EXEC_TIME: 1.18s</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SIMULATOR 2: SOS EMERGENCY */}
                    {selectedProject.id === 'proj-2' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between bg-red-500/5 border border-red-500/10 p-3 rounded-lg text-red-400">
                          <span className="text-[10px] font-bold">MODE: ESP32_DISTRESS_TRANSMITTER</span>
                          <span className="text-[9px] px-2 py-0.5 bg-red-400/10 rounded font-bold animate-pulse">TELEMETRY_LINK</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-[#050507] border border-white/10 p-4 rounded-xl flex flex-col justify-center text-center">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1">LATITUDE_VAL</span>
                            <span className="text-slate-200 text-base font-bold">{currentCoords.lat}° N</span>
                          </div>
                          <div className="bg-[#050507] border border-white/10 p-4 rounded-xl flex flex-col justify-center text-center">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1">LONGITUDE_VAL</span>
                            <span className="text-slate-200 text-base font-bold">{currentCoords.lon}° E</span>
                          </div>
                        </div>

                        <div className="bg-[#050507] border border-white/10 rounded-lg p-4 font-mono text-[9px] h-[130px] overflow-y-auto space-y-1 text-slate-400">
                          {sosLogs.length === 0 ? (
                            <div className="text-slate-500 text-center py-8">
                              Awaiting panic button trigger.
                            </div>
                          ) : (
                            sosLogs.map((log, i) => (
                              <div key={i} className={log.includes('WARN') ? 'text-red-400 font-bold' : log.includes('OK') ? 'text-emerald-400' : ''}>
                                {log}
                              </div>
                            ))
                          )}
                        </div>

                        <button
                          onClick={triggerSOS}
                          className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer border ${
                            sosActive
                              ? 'bg-red-500/10 hover:bg-red-500/15 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                              : 'bg-accent-cyan hover:bg-accent-cyan/90 text-[#050507] border-accent-cyan'
                          }`}
                        >
                          {sosActive ? 'TERMINATE_DISTRESS_ALARM' : 'TRIGGER_SOS_PANIC_PING'}
                        </button>
                      </div>
                    )}

                    {/* SIMULATOR 3: CYBER DEFENSE SUITE */}
                    {selectedProject.id === 'proj-3' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between bg-accent-purple/5 border border-accent-purple/10 p-3 rounded-lg text-accent-purple">
                          <span className="text-[10px] font-bold">MODE: AI_ANOMALY_CLASSIFIER_SUITE</span>
                          <button
                            onClick={() => setScanning(!scanning)}
                            className="text-[9px] px-2.5 py-1 bg-accent-purple/20 hover:bg-accent-purple/30 text-accent-purple rounded-full font-bold border border-accent-purple/30 cursor-pointer"
                          >
                            {scanning ? 'HALT_SCAN' : 'BOOT_SCANNER'}
                          </button>
                        </div>

                        <div className="bg-[#050507] border border-white/10 rounded-lg p-4 font-mono text-[10px] min-h-[140px] space-y-2">
                          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 text-slate-500 text-[9px] font-bold">
                            <span>SOURCE_ADDRESS</span>
                            <span>INSPECTED_SIGNATURE</span>
                            <span>DECISION</span>
                          </div>

                          {threatLogs.length === 0 ? (
                            <div className="text-slate-500 text-center py-8">
                              Scanner initialized. Press Boot Scanner to capture live packet payloads.
                            </div>
                          ) : (
                            <AnimatePresence>
                              {threatLogs.map((log) => (
                                <motion.div
                                  key={log.id}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0 }}
                                  className="flex items-center justify-between text-[10px] border-b border-white/5 pb-1"
                                >
                                  <span className="text-slate-400 font-semibold">{log.ip}</span>
                                  <span className="text-slate-300 font-mono text-[9px] max-w-[150px] truncate">{log.payload}</span>
                                  <span className={log.status === 'BLOCKED' ? 'text-red-400 font-bold bg-red-500/5 px-1 rounded text-[9px]' : 'text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded text-[9px]'}>
                                    {log.status}
                                  </span>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SIMULATOR 4: SMART PARKING */}
                    {selectedProject.id === 'proj-4' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between bg-accent-cyan/5 border border-accent-cyan/10 p-3 rounded-lg text-accent-cyan">
                          <span className="text-[10px] font-bold">MODE: ULTRASONIC_REALTIME_GRID</span>
                          <span className="text-[9px] px-2 py-0.5 bg-accent-cyan/10 rounded font-bold">
                            AVAILABLE: {getAvailableCount()} / 6 SLOTS
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {parkingSlots.map((slot) => (
                            <button
                              key={slot.id}
                              onClick={() => toggleSlot(slot.id)}
                              className={`p-3.5 rounded-xl border text-center transition-all duration-300 cursor-pointer relative group ${
                                slot.occupied
                                  ? 'bg-red-500/5 border-red-500/20 text-red-400'
                                  : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              <span className="text-[8px] font-bold block text-slate-500 font-mono tracking-widest uppercase">SLOT_0{slot.id}</span>
                              <span className="text-xs font-bold block uppercase mt-1">
                                {slot.occupied ? 'OCCUPIED' : 'VACANT'}
                              </span>
                              <span className="text-[8px] opacity-60 block mt-0.5 text-slate-400 font-semibold uppercase">{slot.type}</span>
                            </button>
                          ))}
                        </div>

                        <div className="text-[10px] text-slate-500 border-t border-white/5 pt-3 flex justify-between items-center">
                          <span>* CLICK ON SLOTS TO SIMULATE VEHICLE ARRIVAL / ARDUINO INTERRUPT TRIGGER</span>
                          <RefreshCw className="w-3.5 h-3.5 text-accent-cyan animate-spin" style={{ animationDuration: '6s' }} />
                        </div>
                      </div>
                    )}

                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
