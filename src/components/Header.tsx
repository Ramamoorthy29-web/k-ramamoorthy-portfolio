/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Shield, Cpu, Terminal, Layers, FileText, Send, GraduationCap } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Dynamic digital clock simulation for HUD
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      setCurrentTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { id: 'hero', label: 'SYSTEM', icon: Cpu },
    { id: 'about', label: 'ABOUT', icon: Terminal },
    { id: 'skills', label: 'DECK', icon: Layers },
    { id: 'projects', label: 'BUILDS', icon: Shield },
    { id: 'experience', label: 'TIMELINE', icon: FileText },
    { id: 'education', label: 'ACADEMICS', icon: GraduationCap },
    { id: 'contact', label: 'COMM', icon: Send },
  ];

  return (
    <header
      id="portfolio-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#050507]/70 backdrop-blur-md border-accent-cyan/10 py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Futuristic Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => scrollToSection('hero')}
        >
          <div className="relative w-9 h-9 rounded-lg bg-accent-cyan/5 border border-accent-cyan/30 flex items-center justify-center overflow-hidden">
            <Shield className="w-5 h-5 text-accent-cyan group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div>
            <span className="font-display text-sm tracking-widest text-slate-100 font-black block">
              KR // CORE
            </span>
            <span className="text-[9px] font-mono text-accent-cyan/80 tracking-wider">
              PORTFOLIO_OS.v1
            </span>
          </div>
        </div>

        {/* Center: Interactive Glass HUD Nav bar */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1.5 backdrop-blur-md">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan font-bold shadow-sm shadow-accent-cyan/20'
                    : 'text-slate-400 hover:text-slate-100 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-accent-cyan' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Digital Time / Location Metadata */}
        <div className="hidden lg:flex items-center gap-4 text-right font-mono text-[10px] text-slate-400">
          <div className="border-r border-white/5 pr-4">
            <span className="block text-slate-500">SYS_LOC</span>
            <span className="text-accent-cyan">10.01 N, 77.96 E [TN]</span>
          </div>
          <div>
            <span className="block text-slate-500">UTC_TIME</span>
            <span className="text-accent-purple font-semibold">{currentTime}</span>
          </div>
        </div>

        {/* Mobile: Small hamburger icon representation to avoid clutter */}
        <div className="md:hidden flex items-center gap-2">
          <span className="font-mono text-[10px] bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan px-2 py-1 rounded">
            {activeSection.toUpperCase()}
          </span>
        </div>
      </div>
    </header>
  );
}
