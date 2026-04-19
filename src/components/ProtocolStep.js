import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { LabTimer } from './LabTimer';

export const ProtocolStep = ({ step, checked, onToggle }) => (
  <div className="flex gap-4 p-4 hover:bg-slate-50 rounded-lg transition-colors group border-b border-slate-100 last:border-0">
    <button 
      onClick={() => onToggle(step.id)} 
      className="mt-1 flex-shrink-0 focus:outline-none"
      aria-label={`Mark step "${step.text}" as ${checked ? 'incomplete' : 'complete'}`}
    >
      {checked ? (
        <CheckCircle 
          size={24} 
          className="text-green-500 transition-transform group-hover:scale-110" 
        />
      ) : (
        <Circle 
          size={24} 
          className="text-slate-300 transition-transform group-hover:scale-110" 
        />
      )}
    </button>
    <div className="flex-1">
      <p className={`text-base ${
        checked ? 'text-slate-400 line-through' : 'text-slate-800'
      }`}>
        {step.text}
      </p>
      {step.timer && !checked && (
        <LabTimer initialMinutes={step.timer} />
      )}
    </div>
  </div>
);
