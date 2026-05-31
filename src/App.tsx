/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import LeftPanel from './components/LeftPanel';
import BottomPanel from './components/BottomPanel';
import RightPanel from './components/RightPanel';
import VideoBackground from './components/VideoBackground';
import RadarScanner from './components/RadarScanner';
import { SystemMetrics, SystemStatus } from './types';

export default function App() {
  // Shared tactical telemetry states
  const [metrics, setMetrics] = useState<SystemMetrics>({
    health: 100,
    power: 80,
    sensors: 100,
    mobility: 80,
  });

  const [status, setStatus] = useState<SystemStatus>({
    status: 'OPERATIONAL',
    temperature: 42,
    cpuLoad: 18,
    secureLink: true,
  });

  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between p-4 md:p-6 lg:p-8 bg-[#050505] bg-dots overflow-hidden select-none">
      
      {/* Cinematic Viewport Target Corner Frames from Theme */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-white/25 pointer-events-none z-10" />
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-white/25 pointer-events-none z-10" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-white/25 pointer-events-none z-10" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-white/25 pointer-events-none z-10" />

      {/* 1. Looping Background Video stream with shaders and drag & drop support */}
      <VideoBackground
        customVideoUrl={customVideoUrl}
        setCustomVideoUrl={setCustomVideoUrl}
        videoPlaying={videoPlaying}
        setVideoPlaying={setVideoPlaying}
      />

      {/* 2. Concentric floating target-gaseous vector scanner sweeps behind panel details */}
      <RadarScanner />

      {/* 3. Top Section Banner */}
      <Header />

      {/* 4. Core Active Space - Responsive Tactical Grid */}
      <main className="w-full flex-1 flex flex-col lg:flex-row justify-between items-stretch gap-6 py-6 md:py-8 relative z-20 overflow-y-auto lg:overflow-visible no-scrollbar">
        {/* Left Hand Block: Action rails & Model definitions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <LeftPanel videoPlaying={videoPlaying} setVideoPlaying={setVideoPlaying} />
        </motion.div>

        {/* Right Hand Block: Capabilities performance grids & core node monitors */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col justify-center lg:items-end"
        >
          <RightPanel />
        </motion.div>
      </main>

      {/* 5. Bottom Diagnostics Footer Area */}
      <footer className="w-full flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/10 pt-4 md:pt-6 relative z-30 select-none">
        
        {/* Bottom Left Panel: Status logs, Circular health metrics gauge, Level segments */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full md:w-auto"
        >
          <BottomPanel
            metrics={metrics}
            setMetrics={setMetrics}
            status={status}
            setStatus={setStatus}
          />
        </motion.div>

        {/* Diagnostic coordinates indicator & live local clock */}
        <div className="flex flex-col items-end text-right font-mono text-[8px] text-white/40 max-w-[200px]">
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 bg-white rounded-full inline-block animate-ping" />
            <span>TER_COORD: 35.7981° N // 139.6917° E</span>
          </div>
          <span className="mt-1 leading-none">SYS_LNK: COCKPIT_FEED_SECURE_128</span>
          <span className="mt-1 text-white/30 block">TIME_SERIES: {new Date().toISOString().substring(11, 19)} UTC</span>
        </div>
      </footer>
    </div>
  );
}
