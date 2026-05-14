import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';

export default function LiveCamera() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let frame = 0;

    const render = () => {
      frame++;
      ctx.fillStyle = '#010101';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Simulated noise/static
      for (let i = 0; i < 1000; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const opacity = Math.random() * 0.1;
        ctx.fillStyle = `rgba(0, 242, 255, ${opacity})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // Simulated grid lines moving
      ctx.strokeStyle = 'rgba(0, 242, 255, 0.05)';
      ctx.setLineDash([5, 15]);
      ctx.beginPath();
      for (let i = 0; i < canvas.height; i += 20) {
        ctx.moveTo(0, i + (frame % 20));
        ctx.lineTo(canvas.width, i + (frame % 20));
      }
      ctx.stroke();

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="flex-1 relative border border-cyan-500/40 bg-black overflow-hidden group">
      {/* Background Simulated Feed */}
      <canvas ref={canvasRef} width={800} height={450} className="w-full h-full object-cover" />
      
      {/* Theme Scanline Overlay */}
      <div className="scanline-overlay" />
      
      {/* Navigation HUD */}
      <div className="absolute inset-4 border border-cyan-500/10 pointer-events-none"></div>
      
      {/* Rec Indicator */}
      <div className="absolute top-6 left-6 text-white text-[12px] flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-600 animate-pulse"></div>
          REC [LIVESTREAM]
        </div>
        <div className="opacity-60 text-[10px]">CAM_ID: 08-FRNT-OBS</div>
      </div>

      {/* Target Info */}
      <div className="absolute top-6 right-6 text-right text-[10px] space-y-1">
         <div className="text-xs font-bold">AZIMUTH: 182.4°</div>
         <div className="opacity-60">AUTO_FOCUS: ACTIVE</div>
      </div>

      {/* Thermal Overlay PIP */}
      <div className="absolute bottom-6 right-6 w-32 h-24 border border-white/20 bg-black/40 backdrop-blur-sm p-1 group-hover:border-cyan-500 transition-all">
        <div className="w-full h-full bg-cyan-900/30 flex items-center justify-center text-[8px] opacity-40 uppercase">Thermal Overlay</div>
      </div>

      {/* Reticle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-48 h-48 border border-cyan-400/20 rounded-full flex items-center justify-center">
          <div className="w-12 h-0.5 bg-cyan-400/50"></div>
          <div className="h-12 w-0.5 bg-cyan-400/50 absolute"></div>
          
          {/* Animated corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400/40"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400/40"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400/40"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400/40"></div>
        </div>
      </div>

      {/* Stats overlay */}
      <div className="absolute bottom-6 left-6 text-[10px] opacity-80 flex flex-col gap-1">
        <span>TARGET_ID: UNKNOWN_OBJECT_01</span>
        <span>CONFIDENCE: 99.4%</span>
        <span>DIST: 4.82M</span>
      </div>
    </div>
  );
}
