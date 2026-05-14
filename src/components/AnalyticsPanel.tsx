import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Cell, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: '01', value: 20 },
  { name: '02', value: 45 },
  { name: '03', value: 30 },
  { name: '04', value: 60 },
  { name: '05', value: 80 },
  { name: '06', value: 40 },
  { name: '07', value: 55 },
  { name: '08', value: 25 },
  { name: '09', value: 70 },
  { name: '10', value: 90 },
];

export default function AnalyticsPanel() {
  return (
    <div className="h-24 grid grid-cols-4 gap-3">
      <div className="col-span-3 border border-cyan-500/20 bg-cyan-950/10 p-2 flex flex-col relative overflow-hidden">
        <div className="flex-1 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.value > 75 ? '#00f2ff' : 'rgba(0, 242, 255, 0.4)'} 
                    />
                  ))}
                </Bar>
              </BarChart>
           </ResponsiveContainer>
        </div>
        <div className="absolute bottom-2 right-2 flex flex-col items-end pointer-events-none">
           <div className="text-[10px] text-[#ff00ea] font-medium leading-none">PEAK TRAFFIC</div>
           <div className="text-white font-bold text-lg leading-none">1.4 GB/S</div>
        </div>
      </div>

      <div className="border border-[#ff00ea]/30 bg-pink-950/10 p-2 flex flex-col justify-center items-center text-center">
        <span className="text-[8px] opacity-60 uppercase">Active Alert</span>
        <span className="text-[10px] text-[#ff00ea] font-bold animate-pulse-fast">PROXIMITY WARNING</span>
      </div>
    </div>
  );
}
