import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { InfoTab } from './components/tabs/InfoTab';
import { PreparationTab } from './components/tabs/PreparationTab';
import { ProtocolTab } from './components/tabs/ProtocolTab';
import { QCTab } from './components/tabs/QCTab';
import { StorageTab } from './components/tabs/StorageTab';
import { EthicsTab } from './components/tabs/EthicsTab';
import { AssistantTab } from './components/tabs/AssistantTab';

// Configure your Gemini API key here or via environment variable
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function App() {
  const [activeTab, setActiveTab] = useState('persiapan');
  const [checkedItems, setCheckedItems] = useState(new Set());

  const toggleCheck = (id) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'info':
        return <InfoTab />;
      case 'persiapan':
        return <PreparationTab checkedItems={checkedItems} onToggle={toggleCheck} />;
      case 'protokol':
        return <ProtocolTab checkedItems={checkedItems} onToggle={toggleCheck} />;
      case 'qc':
        return <QCTab apiKey={GEMINI_API_KEY} />;
      case 'penyimpanan':
        return <StorageTab />;
      case 'etika':
        return <EthicsTab />;
      case 'asisten-ai':
        return <AssistantTab apiKey={GEMINI_API_KEY} />;
      default:
        return <InfoTab />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex flex-col md:flex-row">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 min-h-[70vh]">
            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
