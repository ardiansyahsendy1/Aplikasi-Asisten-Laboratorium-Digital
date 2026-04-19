import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';

export const ChecklistItem = ({ checked, onToggle, children }) => (
  <div 
    className="flex items-start gap-3 cursor-pointer" 
    onClick={onToggle}
  >
    <div className="mt-0.5 text-blue-600">
      {checked ? (
        <CheckCircle size={20} className="text-green-500" />
      ) : (
        <Circle size={20} />
      )}
    </div>
    <span className={checked ? 'text-slate-400 line-through' : 'text-slate-700'}>
      {children}
    </span>
  </div>
);
