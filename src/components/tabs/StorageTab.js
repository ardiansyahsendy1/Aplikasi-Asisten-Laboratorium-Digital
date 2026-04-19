import React from 'react';
import { Clock, Archive } from 'lucide-react';

export const StorageTab = () => (
  <div className="animate-fadeIn">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">Panduan Penyimpanan</h2>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="border-2 border-blue-100 bg-blue-50 rounded-2xl p-6 text-center">
        <Clock size={48} className="mx-auto text-blue-400 mb-4" />
        <h3 className="text-xl font-bold text-blue-900 mb-2">Jangka Pendek</h3>
        <p className="text-blue-800 text-3xl font-black mb-2">4°C</p>
        <p className="text-blue-700 text-sm">
          Bertahan hingga 1-2 minggu tanpa kehilangan bioaktivitas yang signifikan.
        </p>
      </div>
      <div className="border-2 border-indigo-100 bg-indigo-50 rounded-2xl p-6 text-center">
        <Archive size={48} className="mx-auto text-indigo-400 mb-4" />
        <h3 className="text-xl font-bold text-indigo-900 mb-2">Jangka Panjang</h3>
        <p className="text-indigo-800 text-3xl font-black mb-2">-80°C</p>
        <p className="text-indigo-700 text-sm">
          Tambahkan krioprotektan (trehalosa 5-10%). <br/>
          Atau lakukan <strong>Liofilisasi (freeze-drying)</strong> menjadi bubuk 
          (rekonstitusi dengan air steril sebelum pakai).
        </p>
      </div>
    </div>
  </div>
);
