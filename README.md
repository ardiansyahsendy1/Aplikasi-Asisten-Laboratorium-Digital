# PRP Nano Vesikel - Protokol Lab

Aplikasi React untuk memandu teknisi laboratorium dalam fabrikasi nanovesikel dari Platelet-Rich Plasma (PRP).

## Fitur

- **Persiapan Alat & Bahan**: Checklist interaktif untuk mempersiapkan semua peralatan dan bahan
- **Protokol Pelaksanaan**: Panduan langkah demi langkah dengan timer terintegrasi
- **Quality Control (QC)**: Protokol QC dan analisis otomatis menggunakan AI
- **Asisten AI**: Chatbot berbasis Gemini AI untuk troubleshooting dan konsultasi
- **Penyimpanan**: Panduan penyimpanan jangka pendek dan jangka panjang
- **Etika & Regulasi**: Informasi mengenai persyaratan etik untuk penelitian hewan dan manusia

## Teknologi

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
- Gemini AI API

## Instalasi

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## Konfigurasi API Key

Untuk menggunakan fitur AI (Asisten AI dan Analisis QC), buat file `.env` di root project:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Dapatkan API key dari [Google AI Studio](https://makersuite.google.com/app/apikey).

## Struktur Folder

```
src/
├── components/
│   ├── tabs/
│   │   ├── InfoTab.jsx
│   │   ├── PreparationTab.jsx
│   │   ├── ProtocolTab.jsx
│   │   ├── QCTab.jsx
│   │   ├── StorageTab.jsx
│   │   ├── EthicsTab.jsx
│   │   └── AssistantTab.jsx
│   ├── ChecklistItem.jsx
│   ├── LabTimer.jsx
│   ├── NavItem.jsx
│   ├── ProtocolPhase.jsx
│   ├── ProtocolStep.jsx
│   ├── QCCard.jsx
│   └── Sidebar.jsx
├── data/
│   └── protocolData.js
├── hooks/
│   └── useLabTimer.js
├── services/
│   └── geminiService.js
├── App.jsx
├── main.jsx
└── index.css
```

## Lisensi

MIT
