import React, { useState } from 'react';
import { Bot, Send, Loader2, Sparkles } from 'lucide-react';
import { callGemini, AI_SYSTEM_PROMPTS } from '../../services/geminiService';

export const AssistantTab = ({ apiKey }) => {
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { 
      role: 'model', 
      text: 'Halo! Saya Asisten AI Lab Anda. Ada yang bisa saya bantu terkait fabrikasi nanovesikel, sterilisasi, atau trouble-shooting alat?' 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    
    const newMessages = [...chatMessages, { role: 'user', text: chatInput }];
    setChatMessages(newMessages);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await callGemini(chatInput, AI_SYSTEM_PROMPTS.assistant, apiKey);
      setChatMessages([...newMessages, { role: 'model', text: response }]);
    } catch (error) {
      setChatMessages([...newMessages, { role: 'model', text: 'Terjadi kesalahan saat menghubungi AI.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="animate-fadeIn flex flex-col h-[70vh]">
      <div className="flex items-center gap-3 mb-6 border-b pb-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
          <Bot size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tanya Asisten Ahli AI ✨</h2>
          <p className="text-sm text-slate-500">
            Tanyakan solusi troubleshooting, mitigasi kontaminasi, atau hal spesifik terkait protokol lab.
          </p>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-4 mb-4 overflow-y-auto space-y-4">
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
            }`}>
              <div className="font-semibold text-xs mb-1 opacity-75">
                {msg.role === 'user' ? 'Anda' : 'Asisten AI'}
              </div>
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 text-slate-500 p-3 rounded-2xl rounded-bl-none shadow-sm flex gap-2 items-center text-sm">
              <Loader2 size={16} className="animate-spin" /> Menganalisis...
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ketik pertanyaan (Contoh: Apa solusi jika membran extruder saya tersumbat?)"
          className="flex-1 p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          disabled={isTyping}
        />
        <button
          onClick={handleSendMessage}
          disabled={isTyping || !chatInput.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl transition-colors flex items-center justify-center"
          aria-label="Send message"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};
