import React, { useEffect, useState, useRef } from 'react';
import { socket } from '@/src/lib/socket';
import { motion, AnimatePresence } from 'motion/react';

export default function CommandLog() {
  const [logs, setLogs] = useState<any[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.on('robot_log', (log) => {
      setLogs(prev => [log, ...prev].slice(0, 40));
    });

    return () => {
      socket.off('robot_log');
    };
  }, []);

  useEffect(() => {
    // We don't scroll to bottom because we shift new ones to top (reverse order for log look)
    // But if we want it like a real terminal bottom-up:
  }, [logs]);

  const getLogColor = (type: string) => {
    switch(type) {
      case 'success': return 'text-green-400';
      case 'command': return 'text-[#ff00ea]';
      case 'voice': return 'text-white italic';
      default: return 'text-cyan-500/60';
    }
  };

  return (
    <div className="h-48 border border-cyan-500/20 bg-cyan-950/10 p-3 flex flex-col min-h-0">
      <h2 className="text-[10px] uppercase tracking-widest border-l-2 border-cyan-500 pl-2 mb-2">Voice & Command Interface</h2>
      
      <div className="flex-1 overflow-y-auto overflow-x-hidden font-mono text-[10px] space-y-1 custom-scrollbar pr-2">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-2 py-0.5 border-b border-cyan-500/5`}
            >
              <span className="opacity-40 shrink-0">[{new Date(log.time).toLocaleTimeString([], { hour12: false })}]</span>
              <span className={`${getLogColor(log.type)} break-words`}>{log.msg}</span>
            </motion.div>
          ))}
          {logs.length === 0 && (
            <div className="text-cyan-500/30">LNK_MONITOR: LISTENING FOR COMMANDS...</div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
