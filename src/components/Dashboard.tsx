import React, { useEffect, useState } from 'react';
import { socket } from '@/src/lib/socket';
import RobotStats from './RobotStats';
import MovementControl from './MovementControl';
import LiveCamera from './LiveCamera';
import CommandLog from './CommandLog';
import AnalyticsPanel from './AnalyticsPanel';
import AIDialog from './AIDialog';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const [status, setStatus] = useState<any>(null);
  const [latency, setLatency] = useState(14);

  useEffect(() => {
    socket.on('robot_status', (data) => {
      setStatus(data);
    });

    const latInterval = setInterval(() => {
       setLatency(prev => Math.max(8, Math.min(25, prev + (Math.random() - 0.5) * 4)));
    }, 3000);

    return () => {
      socket.off('robot_status');
      clearInterval(latInterval);
    };
  }, []);

  return (
    <div className="w-full h-screen flex flex-col p-3 overflow-hidden text-[#00f2ff]">
      {/* Header */}
      <header className="flex justify-between items-end border-b border-[#00f2ff]/30 pb-2 mb-3">
        <div className="flex items-baseline gap-4">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            ROBOMIND<span className="text-[#ff00ea] animate-pulse-fast">_</span>V4.2
          </h1>
          <div className="flex items-center gap-2 px-2 py-0.5 bg-cyan-950/50 border border-cyan-500/40 text-[10px]">
            <div className={`w-2 h-2 rounded-full ${status ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></div>
            <span>SYSTEM: {status ? status.status.toUpperCase() : 'OFFLINE'}</span>
          </div>
        </div>
        <div className="flex gap-6 text-[11px] opacity-70">
          <div>LATENCY: {latency.toFixed(1)}MS</div>
          <div>COORDINATES: 34.0522° N, 118.2437° W</div>
          <div>UPTIME: 142:12:09</div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-12 gap-3 min-h-0">
        {/* Left Column: Control & Voice */}
        <section className="col-span-3 flex flex-col gap-3 min-h-0">
           <MovementControl />
           <AIDialog />
        </section>

        {/* Middle Column: Camera & Live Analytics */}
        <section className="col-span-6 flex flex-col gap-3 min-h-0">
           <LiveCamera />
           <AnalyticsPanel />
        </section>

        {/* Right Column: Diagnostics & Patterns */}
        <section className="col-span-3 flex flex-col gap-3 min-h-0">
           <RobotStats status={status} />
           <CommandLog />
        </section>
      </main>

      {/* Footer */}
      <footer className="h-10 mt-3 flex items-center justify-between px-3 bg-cyan-950/30 border-t border-cyan-500/20 text-[9px] text-cyan-500/80">
        <div className="flex gap-4">
          <span>SATELLITE LINK: ESTABLISHED ({status?.signal || 0}%)</span>
          <span>ENCRYPTION: AES-256-GCM</span>
        </div>
        <div className="flex gap-4">
          <span className="text-[#ff00ea] underline cursor-pointer hover:text-white transition-colors">LOG_EXPORT.JSON</span>
          <span className="text-white">v.4.2.0-STABLE</span>
        </div>
      </footer>
    </div>
  );
}
