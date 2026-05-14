import React, { useState } from 'react';

export default function AIDialog() {
  const [patrol, setPatrol] = useState(true);
  const [faceRecog, setFaceRecog] = useState(true);
  const [nightMode, setNightMode] = useState(false);

  return (
    <div className="h-48 border border-cyan-500/20 bg-cyan-950/10 p-3">
      <h2 className="text-[10px] uppercase tracking-widest border-l-2 border-cyan-500 pl-2 mb-3">AI Automation</h2>
      
      <div className="flex flex-col gap-2">
        <AutomationToggle label="AUTO-PATROL" active={patrol} onToggle={() => setPatrol(!patrol)} />
        <AutomationToggle label="FACE-RECOG" active={faceRecog} onToggle={() => setFaceRecog(!faceRecog)} />
        <AutomationToggle label="NIGHT-MODE" active={nightMode} onToggle={() => setNightMode(!nightMode)} />

        <div className="mt-4 p-2 bg-black/40 border border-cyan-500/5 text-[8px] opacity-60">
           LOGIC_ENGINE: NEURAL_NET_V2.0.4.R
           <br />
           STATUS: LEARNING_COEFFICIENT_0.84
        </div>
      </div>
    </div>
  );
}

function AutomationToggle({ label, active, onToggle }: { label: string, active: boolean, onToggle: () => void }) {
  return (
    <div 
      onClick={onToggle}
      className={`flex items-center justify-between p-2 cursor-pointer transition-all ${active ? 'bg-cyan-900/20 border border-cyan-500/10' : 'bg-cyan-900/10 border border-cyan-500/10 opacity-50'}`}
    >
      <span className="text-[10px]">{label}</span>
      <div className={`w-8 h-4 rounded-full flex items-center px-1 transition-all ${active ? 'bg-cyan-500 justify-end' : 'bg-gray-600'}`}>
        <div className="w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_5px_white]"></div>
      </div>
    </div>
  );
}
