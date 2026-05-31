/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Dispatch, SetStateAction } from 'react';
import { ShieldCheck, HardDrive, Radio, Zap } from 'lucide-react';
import { SystemMetrics, SystemStatus } from '../types';

interface BottomPanelProps {
  metrics: SystemMetrics;
  setMetrics: Dispatch<SetStateAction<SystemMetrics>>;
  status: SystemStatus;
  setStatus: Dispatch<SetStateAction<SystemStatus>>;
}

export default function BottomPanel({
  metrics,
  setMetrics,
  status,
  setStatus,
}: BottomPanelProps) {
  // Toggle status cycle
  const cycleStatus = () => {
    const states: Array<SystemStatus['status']> = ['OPERATIONAL', 'CALIBRATING', 'WARNING'];
    const currentIndex = states.indexOf(status.status);
    const nextIndex = (currentIndex + 1) % states.length;
    const nextStatus = states[nextIndex];

    let healthVal = 100;
    if (nextStatus === 'CALIBRATING') healthVal = 85;
    if (nextStatus === 'WARNING') healthVal = 42;

    setStatus((prev) => ({
      ...prev,
      status: nextStatus,
      cpuLoad: nextStatus === 'WARNING' ? 88 : nextStatus === 'CALIBRATING' ? 64 : 18,
    }));

    setMetrics((prev) => ({
      ...prev,
      health: healthVal,
    }));
  };

  // Increment metrics helper
  const adjustMetric = (key: keyof SystemMetrics) => {
    setMetrics((prev) => {
      const current = prev[key];
      // Cycle through levels 20, 40, 60, 80, 100
      let next = current + 20;
      if (next > 100) next = 20;
      return {
        ...prev,
        [key]: next,
      };
    });
  };

  // Status visual attributes
  const getStatusColor = () => {
    switch (status.status) {
      case 'OPERATIONAL':
        return { text: 'text-white', bg: 'bg-white', border: 'border-white/20 bg-white/5' };
      case 'CALIBRATING':
        return { text: 'text-white/70', bg: 'bg-white/30', border: 'border-white/10 bg-white/5' };
      case 'WARNING':
        return { text: 'text-rose-400', bg: 'bg-rose-500', border: 'border-rose-500/20 bg-rose-950/20' };
      default:
        return { text: 'text-white', bg: 'bg-white', border: 'border-white/20 bg-white/5' };
    }
  };

  const statusStyle = getStatusColor();

  // Draw Segmented Line Level indicator (5 steps)
  const drawSegments = (value: number, activeColor: string) => {
    const totalSegments = 5;
    const activeSegments = Math.round(value / 20);

    return (
      <div className="flex gap-1 items-center">
        {Array.from({ length: totalSegments }).map((_, idx) => {
          const isActive = idx < activeSegments;
          return (
            <div
              key={idx}
              className={`h-2 w-5 rounded-none transition-all duration-300 ${
                isActive
                  ? 'bg-white border border-white/10'
                  : 'bg-white/5 border border-white/5'
              }`}
            />
          );
        })}
      </div>
    );
  };

  // Health Circular SVG Gauge Arc Coordinates
  const radius = 34;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (metrics.health / 100) * circumference;

  return (
    <div
      id="bottom-telemetry-panel"
      className="bg-[#050505]/85 border border-white/10 p-5 rounded-none flex flex-col md:flex-row items-center gap-7 select-none z-30 box-glow-noir cyber-corners max-w-full md:max-w-md lg:max-w-lg"
    >
      {/* 1. SYSTEM STATUS SELECTOR */}
      <div className="flex flex-col shrink-0 text-center md:text-left">
        <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-white/40">
          System Status
        </span>
        <button
          onClick={cycleStatus}
          className={`mt-2 flex items-center justify-center md:justify-start gap-2.5 px-3 py-1.5 border ${statusStyle.border} rounded-none cursor-pointer hover:bg-white/5 transition-all duration-300`}
        >
          <span className={`w-2 h-2 rounded-full ${statusStyle.bg} ${status.status === 'OPERATIONAL' ? 'animate-pulse' : ''}`} />
          <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.15em] ${statusStyle.text}`}>
            {status.status}
          </span>
        </button>
        <span className="font-mono text-[7px] text-white/40 mt-2 tracking-wide leading-none">
          CPU CORE_TEMP: {status.cpuLoad}% // 42°C
        </span>
      </div>

      {/* 2. CIRCULAR HEALTH GAUGE */}
      <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
        {/* SVG background circle and progress health meter */}
        <svg className="w-full h-full transform -rotate-90">
          {/* Inner track */}
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth={strokeWidth}
          />
          {/* Dashed outer indicator ticks */}
          <circle
            cx="48"
            cy="48"
            r={radius + 4}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
            strokeDasharray="2,3"
          />
          {/* Active progress track */}
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={status.status === 'WARNING' ? '#ef4444' : '#f5f5f5'}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
            strokeLinecap="square"
          />
        </svg>

        {/* Central numbers centered perfectly inside the circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center -mt-0.5 pointer-events-none">
          <span className="font-display text-base font-black tracking-tight leading-none text-white filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.15)]">
            {metrics.health}%
          </span>
          <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.2em] text-white/40 mt-0.5 leading-none">
            Health
          </span>
        </div>
      </div>

      {/* 3. SEGMENTED TELEMETRY GAUGES */}
      <div className="flex flex-col gap-2.5 w-full">
        {/* Power segmented slider */}
        <div
          onClick={() => adjustMetric('power')}
          className="flex items-center justify-between gap-4 py-0.5 px-2 rounded-none hover:bg-white/5 cursor-pointer transition-colors"
          title="Click to calibrate POWER supply"
        >
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-white/60" />
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/50 font-semibold w-12">
              Power
            </span>
          </div>
          {drawSegments(metrics.power, 'bg-white')}
        </div>

        {/* Sensors segmented slider */}
        <div
          onClick={() => adjustMetric('sensors')}
          className="flex items-center justify-between gap-4 py-0.5 px-2 rounded-none hover:bg-white/5 cursor-pointer transition-colors"
          title="Click to calibrate SENSORS sweep"
        >
          <div className="flex items-center gap-2">
            <Radio className="w-3 h-3 text-white/60" />
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/50 font-semibold w-12">
              Sensors
            </span>
          </div>
          {drawSegments(metrics.sensors, 'bg-white')}
        </div>

        {/* Mobility segmented slider */}
        <div
          onClick={() => adjustMetric('mobility')}
          className="flex items-center justify-between gap-4 py-0.5 px-2 rounded-none hover:bg-white/5 cursor-pointer transition-colors"
          title="Click to calibrate MOBILITY joints"
        >
          <div className="flex items-center gap-2">
            <HardDrive className="w-3 h-3 text-white/60" />
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/50 font-semibold w-12">
              Mobility
            </span>
          </div>
          {drawSegments(metrics.mobility, 'bg-white')}
        </div>
      </div>
    </div>
  );
}
