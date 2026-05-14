import React from 'react';
import { motion } from 'motion/react';

interface RobotStatsProps {
  status: any;
}

export default function RobotStats({ status }: RobotStatsProps) {
  if (!status) return (
    <div className="flex-1 border border-cyan-500/20 bg-cyan-950/10 p-3 flex items-center justify-center">
       <span className="animate-pulse">CONNECTING TO CORE...</span>
    </div>
  );

  return (
    <div className="flex-1 border border-cyan-500/20 bg-cyan-950/10 p-3">
      <h2 className="text-[10px] uppercase tracking-widest border-l-2 border-cyan-500 pl-2 mb-4">Robot Diagnostics</h2>
      
      <div className="space-y-4">
        {/* Battery */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span>BATTERY UNIT</span>
            <span className="text-white">{Math.floor(status.battery)}%</span>
          </div>
          <div className="w-full h-1 bg-cyan-950 border border-cyan-500/30 overflow-hidden">
            <motion.div 
              className="h-full bg-cyan-400" 
              initial={{ width: 0 }}
              animate={{ width: `${status.battery}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Temp */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span>CORE TEMP</span>
            <span className="text-white">{status.temp.toFixed(1)}°C</span>
          </div>
          <div className="w-full h-1 bg-cyan-950 border border-cyan-500/30 overflow-hidden">
            <motion.div 
              className="h-full bg-orange-500" 
              initial={{ width: 0 }}
              animate={{ width: `${(status.temp / 100) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* CPU Load */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span>CPU LOAD</span>
            <span className="text-white">{status.cpuLoad}%</span>
          </div>
          <div className="w-full h-1 bg-cyan-950 border border-cyan-500/30 overflow-hidden">
            <motion.div 
              className="h-full bg-cyan-400" 
              initial={{ width: 0 }}
              animate={{ width: `${status.cpuLoad}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Sub-Systems */}
        <div className="mt-6 p-2 border-t border-cyan-500/10">
          <div className="text-[9px] uppercase opacity-50 mb-2">Sub-Systems</div>
          <div className="grid grid-cols-2 gap-1 text-[9px]">
            <div className="text-green-400">✓ SENSORS</div>
            <div className="text-green-400">✓ HYDRAULICS</div>
            <div className="text-green-400">✓ RADIOS</div>
            <div className="text-[#ff00ea]">⚠ LIDAR_2</div>
          </div>
        </div>
      </div>
    </div>
  );
}
