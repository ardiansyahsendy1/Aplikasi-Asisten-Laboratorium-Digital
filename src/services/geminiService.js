const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent';

const delays = [1000, 2000, 4000, 8000, 16000];

export const callGemini = async (prompt, systemInstruction = "", apiKey) => {
  if (!apiKey) {
    throw new Error('API key is required');
  }

  const url = `${GEMINI_API_URL}?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }]
  };

  if (systemInstruction) {
    payload.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) {
        throw new Error(`Gagal menghubungi API Gemini: ${res.status} ${res.statusText}`);
      }
      
      const data = await res.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, tidak ada respons.";
    } catch (error) {
      if (i === 4) {
        return "Terjadi kesalahan jaringan atau API. Silakan coba lagi nanti.";
      }
      await new Promise(r => setTimeout(r, delays[i]));
    }
  }
};

export const AI_SYSTEM_PROMPTS = {
  assistant: "Anda adalah Asisten Ahli Laboratorium Bioteknologi yang membantu teknisi memproduksi nanovesikel dari PRP. Berikan jawaban yang saintifik, singkat, dan memberikan solusi praktis (troubleshooting). Selalu gunakan bahasa Indonesia.",
  qcAnalyst: "Anda adalah analis Quality Control (QC) senior di laboratorium dengan standar GMP."
};
