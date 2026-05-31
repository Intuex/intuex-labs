/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Cpu } from 'lucide-react';

export default function Header() {
  return (
    <header id="nexus-header" className="w-full flex items-center justify-between pb-4 md:pb-6 border-b border-white/10 relative z-30 select-none">
      {/* Brand logo - NEXUS SYSTEM */}
      <div className="flex items-center gap-3">
        {/* Customized glowing geometric wings SVG logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <svg className="w-8 h-8 text-[#F5F5F5] filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.1)]" viewBox="0 0 100 100" fill="currentColor">
            {/* Cybernetic wings structure */}
            <path d="M10 20 L40 50 L25 80 L50 40 L75 80 L60 50 L90 20 L50 30 Z" />
            <path d="M25 40 L50 35 L75 40 L50 75 Z" fill="rgba(255, 255, 255, 0.2)" />
          </svg>
        </motion.div>

        <div className="flex flex-col">
          <h1 className="font-display text-xl font-black uppercase tracking-[0.2em] text-[#F5F5F5] leading-none">
            Intuex Lab
          </h1>
          <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-white/50 mt-1.5 leading-none">
            Subsidiary of <a href="https://github.com/Intuex" target="_blank" rel="noopener noreferrer" className="text-white hover:underline transition-all font-bold">Intuex</a>
          </span>
        </div>
      </div>

      {/* Decorative center grid points and ticker */}
      <div className="hidden lg:flex items-center gap-8 font-mono text-[9px] text-[#F5F5F5]/40">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-ping" />
          <span className="tracking-widest">RF_LINK: SECURED</span>
        </div>
        <div className="tracking-widest">GRID: 31-EVE // STUDIO NOIR COCKPIT</div>
      </div>

      {/* Top Right Widget: Class Omega badge */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex items-center gap-2.5"
      >
        {/* Class definition block */}
        <div className="h-11 px-4 flex flex-col justify-center bg-white/5 border border-white/10 rounded-sm rect-shadow cyber-corners">
          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-white/40">
            Class
          </span>
          <span className="font-display text-xs font-extrabold uppercase tracking-widest text-[#F5F5F5]">
            Omega
          </span>
        </div>

        {/* Delta Triangular Insignia Block */}
        <div className="w-11 h-11 flex items-center justify-center bg-white/5 border border-white/20 rounded-sm relative">
          {/* Neon micro triangular delta */}
          <div className="absolute inset-px border border-white/5" />
          <svg className="w-5 h-5 text-white filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.15)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="12">
            <polygon points="50,15 15,85 85,85" />
            <polygon points="50,38 32,75 68,75" fill="currentColor" opacity="0.3" />
          </svg>
        </div>
      </motion.div>
    </header>
  );
}
