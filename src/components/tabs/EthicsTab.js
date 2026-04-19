import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const EthicsTab = () => (
  <div className="animate-fadeIn space-y-6">
    <h2 className="text-2xl font-bold text-slate-800">Pertimbangan Etis dan Regulasi</h2>
    
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
      <div className="w-2 h-full bg-emerald-500 absolute left-0 top-0"></div>
      <h3 className="text-xl font-bold text-slate-800 mb-3 ml-4">Untuk Hewan Coba</h3>
      <ul className="list-disc ml-10 space-y-2 text-slate-700">
        <li>
          Harus disetujui oleh <strong>Institutional Animal Care and Use Committee (IACUC)</strong>{' '}
          atau Komite Etik Hewan institusi setempat.
        </li>
        <li>
          Rute Pemberian: Intravena (IV), subkutan (SC), atau intra-artikular (IA).
        </li>
      </ul>
    </div>

    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
      <div className="w-2 h-full bg-purple-500 absolute left-0 top-0"></div>
      <h3 className="text-xl font-bold text-slate-800 mb-3 ml-4">Untuk Manusia (Uji Klinis)</h3>
      <ul className="list-disc ml-10 space-y-2 text-slate-700">
        <li>
          Membutuhkan persetujuan <strong>Institutional Review Board (IRB)</strong>{' '}
          / Komisi Etik Penelitian Kesehatan (KEPK).
        </li>
        <li>
          Mengacu pada panduan regulasi terapi selular/turunan sel dari <strong>BPOM/FDA</strong>.
        </li>
        <li>
          Harus menggunakan darah autologus (dari pasien itu sendiri) atau donor alogenik yang telah 
          melalui screening penyakit infeksi menular (HIV, Hepatitis B/C, Sifilis).
        </li>
      </ul>
    </div>
  </div>
);
