import React from 'react';
import { 
  TestTube, BookOpen, ListTodo, CheckSquare, Microscope, 
  Archive, ShieldCheck, Sparkles 
} from 'lucide-react';
import { NavItem } from '../components/NavItem';

export const Sidebar = ({ activeTab, onTabChange }) => (
  <nav className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col shadow-xl z-10">
    <div className="p-6">
      <h1 className="text-xl font-bold leading-tight flex items-center gap-2">
        <TestTube className="text-blue-400" />
        PRP Nano Vesikel
      </h1>
      <p className="text-slate-400 text-xs mt-2 uppercase tracking-wider font-semibold">
        Protokol Lab Terstandar
      </p>
    </div>

    <div className="flex-1 px-4 space-y-2 overflow-y-auto pb-6">
      <NavItem 
        active={activeTab === 'info'} 
        onClick={() => onTabChange('info')} 
        icon={<BookOpen size={18} />} 
        label="Informasi Umum" 
      />
      <NavItem 
        active={activeTab === 'persiapan'} 
        onClick={() => onTabChange('persiapan')} 
        icon={<ListTodo size={18} />} 
        label="Alat & Bahan" 
      />
      <NavItem 
        active={activeTab === 'protokol'} 
        onClick={() => onTabChange('protokol')} 
        icon={<CheckSquare size={18} />} 
        label="Protokol Pelaksanaan" 
      />
      <NavItem 
        active={activeTab === 'qc'} 
        onClick={() => onTabChange('qc')} 
        icon={<Microscope size={18} />} 
        label="Quality Control (QC)" 
      />
      <NavItem 
        active={activeTab === 'penyimpanan'} 
        onClick={() => onTabChange('penyimpanan')} 
        icon={<Archive size={18} />} 
        label="Penyimpanan" 
      />
      <NavItem 
        active={activeTab === 'etika'} 
        onClick={() => onTabChange('etika')} 
        icon={<ShieldCheck size={18} />} 
        label="Regulasi & Etika" 
      />
      <div className="pt-4 pb-2">
        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider px-2">
          Gemini AI Tools
        </p>
      </div>
      <NavItem 
        active={activeTab === 'asisten-ai'} 
        onClick={() => onTabChange('asisten-ai')} 
        icon={<Sparkles size={18} className="text-amber-400" />} 
        label="Asisten AI" 
      />
    </div>
  </nav>
);
