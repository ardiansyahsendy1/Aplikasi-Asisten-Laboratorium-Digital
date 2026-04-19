import React from 'react';
import { CheckSquare } from 'lucide-react';
import { ProtocolList } from '../ProtocolPhase';

export const ProtocolTab = ({ checkedItems, onToggle }) => {
  const totalSteps = 17; // Total steps across all phases
  const completedSteps = Array.from(checkedItems).filter(id => id.length === 2).length;
  const progress = Math.round((completedSteps / totalSteps) * 100) || 0;

  return (
    <div className="animate-fadeIn">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Progres Pelaksanaan</h2>
          <p className="text-sm text-slate-500">Centang langkah yang telah diselesaikan.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-3xl font-black text-blue-600">{progress}%</div>
          <div className="w-32 h-3 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <ProtocolList checkedItems={checkedItems} onToggle={onToggle} />
    </div>
  );
};
