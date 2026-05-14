import React, { useState } from 'react';
import { socket } from '@/src/lib/socket';
import { motion } from 'motion/react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, CornerUpLeft, CornerUpRight } from 'lucide-react';

export default function MovementControl() {
  const [active, setActive] = useState<string | null>(null);

  const sendMove = (action: string) => {
    setActive(action);
    socket.emit('move_command', { action });
    setTimeout(() => setActive(null), 200);
  };

  return (
    <div className="flex-1 border border-cyan-500/20 bg-cyan-950/10 p-3 flex flex-col min-h-0">
      <h2 className="text-[10px] uppercase tracking-widest border-l-2 border-[#ff00ea] pl-2 mb-4 opacity-80">AI Movement Control</h2>
      
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className="w-40 h-40 rounded-full border-2 border-dashed border-cyan-500/30 flex items-center justify-center relative">
          <div className="w-32 h-32 rounded-full border border-cyan-500/50 relative flex items-center justify-center">
            {/* Compass labels */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[8px] opacity-50">N</div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[8px] opacity-50">S</div>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[8px] opacity-50">W</div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] opacity-50">E</div>

            {/* Core center */}
            <motion.div 
              animate={{ 
                scale: active ? 1.2 : 1,
                boxShadow: active ? '0 0 25px #ff00ea' : '0 0 10px #ff00ea'
              }}
              className="w-4 h-4 bg-[#ff00ea] rounded-full shadow-[0_0_15px_#ff00ea]" 
            />
          </div>

          {/* D-Pad Buttons absolute positioned */}
          <button 
            onClick={() => sendMove('FORWARD')}
            className={`absolute top-0 left-1/2 -translate-x-1/2 p-1 hover:text-white transition-colors ${active === 'FORWARD' ? 'text-white' : 'text-cyan-500/40'}`}
          >
            <ArrowUp size={20} />
          </button>
          <button 
            onClick={() => sendMove('BACKWARD')}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 p-1 hover:text-white transition-colors ${active === 'BACKWARD' ? 'text-white' : 'text-cyan-500/40'}`}
          >
            <ArrowDown size={20} />
          </button>
          <button 
            onClick={() => sendMove('LEFT')}
            className={`absolute left-0 top-1/2 -translate-y-1/2 p-1 hover:text-white transition-colors ${active === 'LEFT' ? 'text-white' : 'text-cyan-500/40'}`}
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => sendMove('RIGHT')}
            className={`absolute right-0 top-1/2 -translate-y-1/2 p-1 hover:text-white transition-colors ${active === 'RIGHT' ? 'text-white' : 'text-cyan-500/40'}`}
          >
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-[200px]">
           <button onClick={() => sendMove('PIVOT_LEFT')} className="flex flex-col items-center gap-1 border border-cyan-500/20 bg-cyan-900/20 py-2 hover:bg-cyan-500/10 hover:border-cyan-500 transition-all">
              <CornerUpLeft size={16} />
              <span className="text-[8px]">PIVOT L</span>
           </button>
           <button onClick={() => sendMove('PIVOT_RIGHT')} className="flex flex-col items-center gap-1 border border-cyan-500/20 bg-cyan-900/20 py-2 hover:bg-cyan-500/10 hover:border-cyan-500 transition-all">
              <CornerUpRight size={16} />
              <span className="text-[8px]">PIVOT R</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]">
        <div className="p-2 border border-cyan-500/20 bg-cyan-900/20">
          VELOCITY: <span className="text-white">2.4 M/S</span>
        </div>
        <div className="p-2 border border-cyan-500/20 bg-cyan-900/20">
          TORQUE: <span className="text-white">88%</span>
        </div>
      </div>
    </div>
  );
}
