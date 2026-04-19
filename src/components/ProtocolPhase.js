import React from 'react';
import { protocolPhases } from '../data/protocolData';
import { ProtocolStep } from './ProtocolStep';

export const ProtocolPhase = ({ phase, checkedItems, onToggle }) => (
  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
    <div className="bg-slate-100 px-5 py-3 border-b border-slate-200 font-bold text-slate-800">
      {phase.title}
    </div>
    <div className="p-2">
      {phase.steps.map((step) => (
        <ProtocolStep
          key={step.id}
          step={step}
          checked={checkedItems.has(step.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  </div>
);

export const ProtocolList = ({ checkedItems, onToggle }) => (
  <div className="space-y-8 animate-fadeIn">
    {protocolPhases.map((phase) => (
      <ProtocolPhase
        key={phase.id}
        phase={phase}
        checkedItems={checkedItems}
        onToggle={onToggle}
      />
    ))}
  </div>
);
