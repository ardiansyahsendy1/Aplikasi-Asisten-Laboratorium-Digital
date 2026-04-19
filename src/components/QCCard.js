import React from 'react';

export const QCCard = ({ title, icon, desc, target, highlight }) => (
  <div className={`p-5 rounded-xl border ${
    highlight ? 'border-rose-200 bg-rose-50' : 'border-slate-200 bg-slate-50'
  }`}>
    <div className={`flex items-center gap-2 font-bold mb-2 ${
      highlight ? 'text-rose-800' : 'text-slate-800'
    }`}>
      {icon} {title}
    </div>
    <p className="text-sm text-slate-600 mb-3">{desc}</p>
    <div className={`text-sm p-2 rounded-lg font-semibold ${
      highlight 
        ? 'bg-rose-100 text-rose-800' 
        : 'bg-white border border-slate-200 text-slate-700'
    }`}>
      Target: {target}
    </div>
  </div>
);
