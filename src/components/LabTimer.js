import React from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';
import { useLabTimer } from '../hooks/useLabTimer';

export const LabTimer = ({ initialMinutes }) => {
  const {
    isRunning,
    isDone,
    minutes,
    seconds,
    toggleTimer,
    resetTimer,
  } = useLabTimer(initialMinutes);

  return (
    <div className={`mt-2 flex items-center gap-3 p-2 rounded-lg border ${
      isDone ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200'
    } w-max`}>
      <div className={`font-mono text-xl font-bold ${
        isDone ? 'text-green-600' : 'text-slate-700'
      }`}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
      <div className="flex gap-1">
        <button 
          onClick={toggleTimer} 
          disabled={isDone} 
          className="p-1.5 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 disabled:opacity-50"
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
        >
          {isRunning ? <Square size={16} /> : <Play size={16} />}
        </button>
        <button 
          onClick={resetTimer} 
          className="p-1.5 rounded bg-slate-200 text-slate-700 hover:bg-slate-300"
          aria-label="Reset timer"
        >
          <RotateCcw size={16} />
        </button>
      </div>
      {isDone && (
        <span className="text-sm font-semibold text-green-600 ml-2">
          Waktu Habis!
        </span>
      )}
    </div>
  );
};
