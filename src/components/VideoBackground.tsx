/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, DragEvent, ChangeEvent } from 'react';
import { Upload, Film, AlertTriangle, AlertCircle } from 'lucide-react';

interface VideoBackgroundProps {
  customVideoUrl: string | null;
  setCustomVideoUrl: (url: string | null) => void;
  videoPlaying: boolean;
  setVideoPlaying: (playing: boolean) => void;
}

export default function VideoBackground({
  customVideoUrl,
  setCustomVideoUrl,
  videoPlaying,
  setVideoPlaying,
}: VideoBackgroundProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync external state play/pause
  useEffect(() => {
    if (videoRef.current) {
      if (videoPlaying) {
        videoRef.current.play().catch(() => {
          // Silent catch for auto-play block
          setVideoPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [videoPlaying, setVideoPlaying]);

  // Handle Drag Events
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processVideoFile = (file: File) => {
    if (!file.type.startsWith('video/')) {
      setErrorMsg('Invalid file type. Please upload a video file (.mp4, etc.)');
      return;
    }
    setErrorMsg(null);
    const localUrl = URL.createObjectURL(file);
    setCustomVideoUrl(localUrl);
    setVideoPlaying(true);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processVideoFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processVideoFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Canvas high-tech particle fallback network
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles representing electronic cybernetic pulses
    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      glow: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        glow: Math.random() * 8 + 2,
      });
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, width, height);

      // Draw cybernetic grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw radar circular scanner
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(width * 0.65, height * 0.5, 250, 0, Math.PI * 2);
      ctx.arc(width * 0.65, height * 0.5, 400, 0, Math.PI * 2);
      ctx.stroke();

      // Update and draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.shadowBlur = p.glow;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.2)';
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles
        particles.forEach((other) => {
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            ctx.shadowBlur = 0;
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - distance / 120) * 0.04})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });

      // Central cybernetic holographic grid overlay in center-right
      const centerX = width * 0.65;
      const centerY = height * 0.5;
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleVideoError = () => {
    // Falls back to showing our custom error/upload placeholder inside HUD cleanly
    console.log('Main video source failed or pending custom file upload.');
  };

  return (
    <div
      id="video-container"
      className="absolute inset-0 w-full h-full overflow-hidden bg-black select-none z-0"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Dynamic Animated Canvas Backdrop */}
      <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none mix-blend-screen transition-opacity duration-500 ${customVideoUrl ? 'opacity-40' : 'opacity-80'}`} />

      {/* Main Video Stream */}
      {customVideoUrl && (
        <video
          ref={videoRef}
          key={customVideoUrl}
          className="absolute inset-0 w-full h-full object-cover opacity-60 md:opacity-75 transition-opacity duration-1000"
          src={customVideoUrl}
          loop
          muted
          autoPlay
          playsInline
          onError={handleVideoError}
        />
      )}

      {/* Cybernetic grid color grading filters */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)] pointer-events-none" />
      
      {/* CRITICAL: Authentic CRT Scanlines */}
      <div className="scanlines" />

      {/* Futuristic Hover Overlay for dragging video */}
      {isDragOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 border-2 border-dashed border-white/40 m-4 rounded-none z-50 backdrop-blur-md animate-pulse">
          <Upload className="w-16 h-16 text-white/80 mb-4 animate-bounce" id="drag-upload-icon" />
          <h3 className="font-display text-lg font-extrabold uppercase tracking-widest text-[#F5F5F5]">
            Link Interface Core
          </h3>
          <p className="font-mono text-xs text-white/60 mt-2">
            Drop .mp4 telemetry stream to mount background loop
          </p>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileChange}
        className="hidden"
        id="cyber-video-input"
      />

      {/* Upload trigger hud corner utility widget */}
      <div className="absolute bottom-4 right-4 z-40 bg-[#050505]/95 border border-white/10 font-mono text-[9px] uppercase tracking-widest text-white/70 py-1.5 px-3 rounded-none flex items-center gap-2 hover:bg-white/5 hover:border-white/30 hover:text-white transition-all cursor-pointer box-glow-noir" onClick={triggerFileSelect}>
        <Film className="w-3.5 h-3.5 text-white/60" />
        <span>PORT INTF: {customVideoUrl ? "ACTIVE_CUSTOM_LINK" : "CONNECT_VIDEO"}</span>
      </div>

      {errorMsg && (
        <div className="absolute top-20 right-4 z-40 bg-red-950/80 border border-red-500/30 font-mono text-[10px] text-red-300 p-2.5 rounded-none max-w-xs flex items-start gap-2 shadow-lg animate-bounce">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
