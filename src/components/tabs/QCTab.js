import React, { useState } from 'react';
import { TestTube, Thermometer, ShieldCheck, Microscope } from 'lucide-react';
import { Sparkles, Loader2 } from 'lucide-react';
import { QCCard } from '../QCCard';
import { callGemini, AI_SYSTEM_PROMPTS } from '../../services/geminiService';

export const QCTab = ({ apiKey }) => {
  const [qcData, setQcData] = useState({ ukuran: '', protein: '', endotoksin: '' });
  const [qcAnalysis, setQcAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyzeQC = async () => {
    if (!qcData.ukuran && !qcData.protein && !qcData.endotoksin) return;
    setIsAnalyzing(true);
    
    const prompt = `Tolong evaluasi kelayakan sampel nanovesikel PRP ini berdasarkan data Quality Control berikut:
- Rata-rata Ukuran: ${qcData.ukuran || '-'} nm
- Konsentrasi Protein: ${qcData.protein || '-'} µg/mL
- Level Endotoksin: ${qcData.endotoksin || '-'} EU/mL

Berikan analisis apakah sampel ini memenuhi standar lab secara umum (ukuran 50-200nm, endotoksin <0.5 EU/mL) dan berikan saran langkah selanjutnya jika ada data yang anomali.`;
    
    try {
      const response = await callGemini(prompt, AI_SYSTEM_PROMPTS.qcAnalyst, apiKey);
      setQcAnalysis(response);
    } catch (error) {
      setQcAnalysis('Terjadi kesalahan saat menganalisis data QC.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Protokol Kontrol Kualitas (QC)</h2>
      <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6 text-sm flex gap-3 border border-blue-200">
        <ShieldCheck className="flex-shrink-0" />
        <p>
          Sebelum diinjeksikan ke hewan coba atau manusia, sampel <strong>wajib</strong> melewati uji QC 
          dari batch yang dihasilkan.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <QCCard 
          title="Analisis Ukuran & Konsentrasi" 
          icon={<TestTube />}
          desc="Gunakan Nanoparticle Tracking Analysis (NTA) atau Dynamic Light Scattering (DLS)."
          target="Rata-rata ukuran vesikel: 50 nm - 200 nm."
        />
        <QCCard 
          title="Kuantifikasi Protein / GF" 
          icon={<Thermometer />}
          desc="BCA Protein Assay (total protein) dan ELISA (kadar VEGF, PDGF, atau TGF-β)."
          target="Memastikan sonikasi tidak merusak protein fungsional."
        />
        <QCCard 
          title="Uji Sterilitas (Wajib In Vivo)" 
          icon={<ShieldCheck />}
          desc="Kultur bakteri/jamur (inkubasi 14 hari). LAL Assay untuk level endotoksin."
          target="Nihil pertumbuhan. Endotoksin < 0.5 EU/mL (Standar FDA/BPOM)."
          highlight
        />
        <QCCard 
          title="Morfologi (Opsional)" 
          icon={<Microscope />}
          desc="Transmission Electron Microscopy (TEM)."
          target="Memastikan bentuk sferis gelembung nano."
        />
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
          <Sparkles className="text-blue-500" /> Analisis Hasil QC Otomatis ✨
        </h3>
        <p className="text-sm text-blue-800 mb-4">
          Masukkan data pengukuran Anda, lalu biarkan Asisten AI mengevaluasi apakah batch ini lolos standar kualifikasi.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Ukuran Rata-rata (nm)
            </label>
            <input 
              type="number" 
              value={qcData.ukuran} 
              onChange={e => setQcData({...qcData, ukuran: e.target.value})} 
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Contoh: 120" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Total Protein (µg/mL)
            </label>
            <input 
              type="number" 
              value={qcData.protein} 
              onChange={e => setQcData({...qcData, protein: e.target.value})} 
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Contoh: 500" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Endotoksin (EU/mL)
            </label>
            <input 
              type="number" 
              value={qcData.endotoksin} 
              onChange={e => setQcData({...qcData, endotoksin: e.target.value})} 
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Contoh: 0.1" 
            />
          </div>
        </div>
        <button
          onClick={handleAnalyzeQC}
          disabled={isAnalyzing}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 disabled:opacity-50 transition-all"
        >
          {isAnalyzing ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
          Evaluasi dengan AI ✨
        </button>

        {qcAnalysis && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            <div className="font-bold text-blue-800 mb-2 border-b pb-2">Hasil Evaluasi Asisten AI:</div>
            {qcAnalysis}
          </div>
        )}
      </div>
    </div>
  );
};
