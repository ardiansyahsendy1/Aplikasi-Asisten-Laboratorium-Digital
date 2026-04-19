import React from 'react';
import { BookOpen, ShieldCheck, AlertTriangle } from 'lucide-react';

export const InfoTab = () => (
  <div className="space-y-6 animate-fadeIn">
    <div className="border-b pb-4">
      <h2 className="text-2xl font-bold text-slate-800">Tujuan Protokol</h2>
      <p className="text-slate-600 mt-2 leading-relaxed">
        Menghasilkan Platelet-Derived Nanovesicles (nanobubbles) yang steril, 
        berukuran seragam (nano-scale), bebas dari debris selular besar, dan aman 
        diaplikasikan untuk pengujian in vivo pada hewan coba maupun uji klinis pada manusia.
      </p>
    </div>
    <div>
      <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
        <ShieldCheck className="text-green-600" /> Kualifikasi Fasilitas
      </h3>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-3 flex gap-3 text-amber-800">
        <AlertTriangle className="flex-shrink-0" />
        <p className="text-sm">
          Pekerjaan <strong>harus dilakukan</strong> di dalam ruang bersih (Cleanroom) kelas ISO 5 
          atau setidaknya di dalam Biosafety Cabinet (BSC) Kelas II A2 dengan menerapkan standar{' '}
          <em>Current Good Manufacturing Practice (cGMP)</em> untuk memastikan sterilitas.
        </p>
      </div>
    </div>
  </div>
);
