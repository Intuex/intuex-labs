/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function RadarScanner() {
  return (
    <div
      id="radar-scanners-overlay"
      className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-[85%] lg:max-w-[55%] aspect-square pointer-events-none z-10 flex items-center justify-center overflow-visible select-none opacity-40 lg:opacity-75"
    >
      <div className="relative w-full aspect-square flex items-center justify-center">
        {/* Outer rotating coordinates ring */}
        <motion.div
          className="absolute w-[95%] h-[95%] border border-white/5 rounded-full border-dashed"
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: 'linear' }}
        />

        {/* Medium dashed grid scanner */}
        <motion.div
          className="absolute w-[80%] h-[80%] border-2 border-white/5 rounded-full border-dashed"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        />

        {/* Rotating sweep hand */}
        <motion.div
          className="absolute w-[80%] h-[80%] rounded-full overflow-hidden pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            background: 'conic-gradient(from 0deg, rgba(255, 255, 255, 0.08) 0deg, rgba(255, 255, 255, 0) 90deg)',
          }}
        />

        {/* Core HUD Concentric rings */}
        <div className="absolute w-[60%] h-[60%] border border-white/10 rounded-full flex items-center justify-center">
          <div className="absolute w-[75%] h-[75%] border border-white/5 rounded-full border-dotted" />
          <div className="absolute w-[50%] h-[50%] border-2 border-white/5 rounded-full" />
          <div className="absolute w-[25%] h-[25%] border border-white/10 rounded-full flex items-center justify-center">
            {/* Center crosshair */}
            <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_2px_4px_rgba(255,255,255,0.4)]" />
          </div>
        </div>

        {/* Compass Ticks / Degrees scale overlay */}
        <svg className="absolute w-full h-full text-white/20 text-[8px] font-mono" viewBox="0 0 200 200">
          {/* Circular reference ticks */}
          <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="1,4" />
          
          {/* Coordinates and Degree reading points */}
          <text x="100" y="10" textAnchor="middle" fill="rgba(255,255,255,0.3)">0° N</text>
          <text x="192" y="102" textAnchor="middle" fill="rgba(255,255,255,0.3)">90° E</text>
          <text x="100" y="196" textAnchor="middle" fill="rgba(255,255,255,0.3)">180° S</text>
          <text x="8" y="102" textAnchor="middle" fill="rgba(255,255,255,0.3)">270° W</text>

          {/* HUD Tech lines extending */}
          <line x1="100" y1="2" x2="100" y2="198" stroke="rgba(255,255,255,0.03)" />
          <line x1="2" y1="100" x2="198" y2="100" stroke="rgba(255,255,255,0.03)" />

          {/* Target marker brackets */}
          <path d="M 40,40 L 30,40 L 30,30" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <path d="M 160,40 L 170,40 L 170,30" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <path d="M 40,160 L 30,160 L 30,170" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <path d="M 160,160 L 170,160 L 170,170" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
        </svg>

        {/* Cyber letters floating details */}
        <div className="absolute top-[18%] left-[25%] font-mono text-[9px] text-white/30 scale-75 select-none">
          SEC: LOC 87.2P
        </div>
        <div className="absolute bottom-[20%] right-[22%] font-mono text-[9px] text-white/20 scale-75 select-none">
          SYS: DET_ACTIVE
        </div>
      </div>
    </div>
  );
}
