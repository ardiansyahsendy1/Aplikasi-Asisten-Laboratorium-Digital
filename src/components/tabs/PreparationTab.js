import React from 'react';
import { Microscope, TestTube } from 'lucide-react';
import { toolsAndMaterials } from '../../data/protocolData';
import { ChecklistItem } from '../ChecklistItem';

export const PreparationTab = ({ checkedItems, onToggle }) => (
  <div className="animate-fadeIn">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">Persiapan Alat dan Bahan</h2>
    
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Microscope className="text-blue-600" size={20}/> Persiapan Alat
        </h3>
        <ul className="space-y-3">
          {toolsAndMaterials.alat.map((item, idx) => (
            <li key={`alat-${idx}`}>
              <ChecklistItem
                checked={checkedItems.has(`alat-${idx}`)}
                onToggle={() => onToggle(`alat-${idx}`)}
              >
                {item}
              </ChecklistItem>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <TestTube className="text-rose-600" size={20}/> Persiapan Bahan
        </h3>
        <ul className="space-y-3">
          {toolsAndMaterials.bahan.map((item, idx) => (
            <li key={`bahan-${idx}`}>
              <ChecklistItem
                checked={checkedItems.has(`bahan-${idx}`)}
                onToggle={() => onToggle(`bahan-${idx}`)}
              >
                {item}
              </ChecklistItem>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);
