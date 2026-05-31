/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Cpu, ShieldAlert, Cpu as BrainIcon, Settings, ChevronRight, Play, Pause } from 'lucide-react';
import { useState } from 'react';

interface LeftPanelProps {
  videoPlaying: boolean;
  setVideoPlaying: (playing: boolean) => void;
}

export default function LeftPanel({ videoPlaying, setVideoPlaying }: LeftPanelProps) {
  const [activeIcon, setActiveIcon] = useState<number>(0);

  const leftRailIcons = [
    { icon: Cpu, label: 'PROC_01', desc: 'Central Processing Kernel Active' },
    { icon: ShieldAlert, label: 'SHLD_75', desc: 'Active Deflector Armor Engaged' },
    { icon: BrainIcon, label: 'NEUR_V4', desc: 'Synaptic Autonomous Decision Engine' },
    { icon: Settings, label: 'CONF_G9', desc: 'Auxiliary System Calibration OK' },
  ];

  return (
    <div id="left-hud-panel" className="flex flex-row items-stretch gap-6 select-none z-30 max-w-full lg:max-w-[420px] shrink-0">
      {/* 1. Futuristic Vertical Icon Rail */}
      <div className="flex flex-col items-center justify-between py-6 px-1 border-r border-white/10 shrink-0">
        <div className="flex flex-col gap-4">
          {/* Top bracket anchor */}
          <span className="font-mono text-[7px] text-white/30">┌ SYS</span>
          
          {leftRailIcons.map((item, index) => {
            const IconComponent = item.icon;
            const isActive = activeIcon === index;
            return (
              <div key={index} className="flex flex-col items-center gap-1 group">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveIcon(index)}
                  className={`w-10 h-10 flex items-center justify-center border rounded-none relative cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'bg-white/15 border-white text-white box-glow-noir-active'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-white/30 hover:text-white'
                  }`}
                  title={item.desc}
                >
                  {/* Subtle active indicators */}
                  {isActive && (
                    <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1 h-3 bg-white" />
                  )}
                  <IconComponent className="w-5 h-5" />
                </motion.button>
                <span className="font-mono text-[7px] uppercase text-white/40 font-semibold scale-90 tracking-wide">
                  {item.label}
                </span>
              </div>
            );
          })}

          {/* Bottom bracket anchor */}
          <span className="font-mono text-[7px] text-white/30 mt-1">└ END</span>
        </div>
      </div>

      {/* 2. Core Model Information Card */}
      <div className="flex flex-col justify-center py-4">
        {/* Model Identifier Line */}
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="h-1.5 w-1.5 bg-white/60 rounded-full" />
          <div className="h-5 px-3 bg-white/5 border border-white/15 rounded-full flex items-center">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-white/70 font-semibold">
              LABORATORY
            </span>
          </div>
        </div>
 
        {/* Large Display Title AX-9 / NX-9 */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-[64px] md:text-[76px] font-black uppercase tracking-tighter leading-[0.82] text-white select-none group"
        >
          INTUEX<span className="text-transparent" style={{ WebkitTextStroke: '1.5px #F5F5F5' }}> LAB</span>
        </motion.h2>
 
        {/* High-Impact Slogans */}
        <div className="mt-4 leading-tight select-none">
          <p className="font-display text-sm font-extrabold uppercase tracking-[0.25em] text-[#F5F5F5]">
            Advanced Software.
          </p>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mt-1">
            Designed for Scalability.
          </p>
        </div>
 
        {/* System Description */}
        <p className="max-w-md text-xs leading-relaxed text-white/60 font-medium italic border-l-2 border-white/20 pl-6 mt-6 select-none">
          Intuex Lab is an exploratory engineering unit under Intuex, specializing in high-performance compilers, specialized software platforms, real-time analytics dashboards, and open-source system innovations.
        </p>
 
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-8 select-none">
          {/* Explore Button */}
          <motion.a
            href="https://github.com/Intuex"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, backgroundColor: '#ffffff', color: '#000000' }}
            whileTap={{ scale: 0.98 }}
            className="h-11 px-6 bg-[#F5F5F5] text-[#050505] rounded-none flex items-center justify-center gap-2 font-display text-[10px] font-black uppercase tracking-[0.2em] cursor-pointer transition-all duration-300 group"
          >
            <span>Explore Intuex</span>
            <ChevronRight className="w-4 h-4 text-inherit group-hover:translate-x-1.5 transition-transform duration-300" />
          </motion.a>
 
          {/* Learn More (Toggles Background Loop Play/Pause) */}
          <motion.button
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setVideoPlaying(!videoPlaying)}
            className="h-11 px-5 bg-transparent border border-white/20 text-[#F5F5F5] rounded-none flex items-center justify-center gap-2.5 font-display text-[10px] font-bold uppercase tracking-[0.2em] hover:border-white/50 hover:text-white cursor-pointer transition-all duration-300"
          >
            {videoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-white text-white" id="btn-pause-icon" />
                <span>Pause Feed</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white text-white animate-pulse" id="btn-play-icon" />
                <span>Learn More</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
