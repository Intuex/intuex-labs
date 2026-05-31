/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Eye, Shield, Award, Sparkles, Brain, Lock, Unlock } from 'lucide-react';
import { Capability } from '../types';
import { useState } from 'react';

export default function RightPanel() {
  const [capabilities, setCapabilities] = useState<Capability[]>([
    { id: 'autonomy', name: 'Autonomy', value: 85, max: 100 },
    { id: 'perception', name: 'Perception', value: 90, max: 100 },
    { id: 'adaptability', name: 'Adaptability', value: 78, max: 100 },
    { id: 'precision', name: 'Precision', value: 95, max: 100 },
  ]);

  const [secureLinkEnabled, setSecureLinkEnabled] = useState(true);

  // Ability tuning interaction helper
  const tuneCapability = (id: string) => {
    setCapabilities((prev) =>
      prev.map((cap) => {
        if (cap.id === id) {
          // Cycle through levels 50 -> 65 -> 80 -> 95 -> 100
          let val = cap.value + 15;
          if (val > 100) val = 40;
          return { ...cap, value: val };
        }
        return cap;
      })
    );
  };

  const getCapIcon = (id: string) => {
    switch (id) {
      case 'autonomy':
        return Eye;
      case 'perception':
        return Shield;
      case 'adaptability':
        return Sparkles;
      case 'precision':
        return Award;
      default:
        return Eye;
    }
  };

  return (
    <div
      id="right-hud-panel"
      className="flex flex-col gap-6 select-none z-30 max-w-full lg:max-w-[340px] shrink-0"
    >
      {/* 1. CAPABILITIES SECTION */}
      <div className="bg-[#050505]/85 border border-white/10 p-5 rounded-none box-glow-noir cyber-corners">
        <h3 className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#F5F5F5] font-bold mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-white rounded-sm" />
          Capabilities
        </h3>

        <div className="flex flex-col gap-4">
          {capabilities.map((cap) => {
            const Icon = getCapIcon(cap.id);
            return (
              <div
                key={cap.id}
                onClick={() => tuneCapability(cap.id)}
                className="group cursor-pointer hover:bg-white/5 py-1 px-1.5 rounded-none transition-colors"
                title="Shift click target to tune node performance levels"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2 text-white/75 group-hover:text-white transition-colors">
                    <Icon className="w-3.5 h-3.5 text-white/60" />
                    <span className="font-display text-[10px] font-bold uppercase tracking-wider">
                      {cap.name}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] font-medium text-white/80 group-hover:text-white">
                    {cap.value}%
                  </span>
                </div>

                {/* Cyber progress meter with notch ticks */}
                <div className="relative h-2 w-full bg-white/5 rounded-none overflow-hidden border border-white/10">
                  {/* Dynamic metric glow overlay */}
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-[#F5F5F5]"
                    initial={{ width: 0 }}
                    animate={{ width: `${cap.value}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  {/* Static ticks layer overlay to make it look grid segmented */}
                  <div className="absolute inset-0 flex justify-between pointer-events-none opacity-25">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span key={i} className="w-[1.5px] h-full bg-black" />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CORE SYSTEM: NEXUS AI SCANNER */}
      <div className="bg-[#050505]/85 border border-white/10 p-5 rounded-none box-glow-noir cyber-corners">
        <h3 className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#F5F5F5] font-bold mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-white rounded-sm" />
          Core System
        </h3>

        <div className="flex flex-col items-center">
          <span className="font-display text-xs font-black text-white uppercase tracking-wider mb-2">
            INTUEX ENGINE
          </span>

          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Outer coordinate ring rotating */}
            <motion.div
              className="absolute inset-2 border border-white/10 rounded-full border-dashed"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            />

            {/* Inner ring rotating */}
            <motion.div
              className="absolute inset-5 border border-white/5 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />

            {/* Rotating radar laser beam */}
            <motion.div
              className="absolute inset-2 rounded-full overflow-hidden pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              style={{
                background: 'conic-gradient(from 0deg, rgba(255, 255, 255, 0.12) 0deg, rgba(255, 255, 255, 0) 120deg)',
              }}
            />

            {/* Micro brain grid circuit graphic */}
            <div className="absolute w-20 h-20 bg-white/5 rounded-full border border-white/10 flex items-center justify-center shadow-inner relative">
              <Brain className="w-10 h-10 text-white/90 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.15)]" />
              
              {/* Pulsing glow particle ring */}
              <div className="absolute inset-0 rounded-full border border-white/15 animate-ping opacity-25" />
            </div>
            
            {/* Telemetry labels outside scope */}
            <div className="absolute bottom-4 left-0 font-mono text-[8px] text-white/40 scale-90">LAB_SYS: SEC</div>
            <div className="absolute bottom-4 right-0 font-mono text-[8px] text-white/40 scale-90">LOAD: 12.8ms</div>
          </div>
        </div>
      </div>

      {/* 3. QUOTE BLOCK AND LOCK INDICATOR */}
      <div className="flex flex-col gap-3">
        {/* Quote overlay */}
        <div className="border-l-2 border-white bg-white/5 p-4 rounded-none">
          <p className="font-mono text-[9px] text-white/70 font-semibold tracking-wider leading-relaxed">
            “ THE FUTURE ISN'T COMING.
            <br />
            &nbsp;&nbsp;IT'S ALREADY <span className="text-white font-black underline decoration-white/20">ONLINE.</span> ”
          </p>
        </div>

        {/* Lock and Key status line */}
        <div className="flex items-center justify-end">
          <button
            onClick={() => setSecureLinkEnabled(!secureLinkEnabled)}
            className="flex items-center gap-2 hover:text-white font-mono text-[9px] uppercase tracking-widest text-white/60 cursor-pointer group transition-colors"
          >
            {secureLinkEnabled ? (
              <>
                <span className="w-1.5 h-1.5 bg-white rounded-full group-hover:scale-125 transition-transform" />
                <Lock className="w-3.5 h-3.5 text-white/80" />
                <span>Secure Link Enabled</span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full group-hover:scale-125 transition-transform animate-ping" />
                <Unlock className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                <span className="text-rose-400 font-bold">Secure Link Bypassed</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
