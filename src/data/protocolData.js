export const toolsAndMaterials = {
  alat: [
    "Biosafety Cabinet (BSC) Kelas II",
    "Sentrifus berpendingin (Rotor swing-bucket)",
    "Biosonikator (Probe/Bath Sonicator)",
    "Ekstruder Mini (Membran polikarbonat 400nm & 200nm)",
    "Ultra-low temperature freezer (-80°C)",
    "Water bath (37°C)",
    "Jarum suntik",
    "Syringe filter steril (0.22 µm)"
  ],
  bahan: [
    "Darah utuh (hewan coba / donor manusia sehat)",
    "Antikoagulan (ACD-A atau Sodium Citrate 3.2%)",
    "Phosphate Buffered Saline (PBS) steril (tanpa Ca/Mg)"
  ]
};

export const protocolPhases = [
  {
    id: 'A',
    title: 'Tahap A: Preparasi PRP Dasar (Double-Spin)',
    steps: [
      { id: 'a1', text: 'Ambil darah vena secara aseptik ke dalam tabung ber-antikoagulan (rasio 9:1).' },
      { id: 'a2', text: 'Sentrifugasi Pertama (Soft Spin): 200 x g, 10 menit, suhu ruang (20-22°C), TANPA brake.', timer: 10 },
      { id: 'a3', text: 'Ambil lapisan plasma atas dan bagian atas buffy coat. Pindahkan ke tabung steril baru.' },
      { id: 'a4', text: 'Sentrifugasi Kedua (Hard Spin): 1000 x g, 10 menit.', timer: 10 },
      { id: 'a5', text: 'Buang 2/3 bagian plasma atas (PPP). Resuspensi pelet dengan sisa 1/3 plasma (PRP murni).' }
    ]
  },
  {
    id: 'B',
    title: 'Tahap B: Lisis Platelet (Freeze-Thaw)',
    steps: [
      { id: 'b1', text: 'Bekukan PRP di freezer -80°C selama 30 menit (atau Nitrogen cair 5 menit).', timer: 30 },
      { id: 'b2', text: 'Cairkan PRP di water bath 37°C hingga cair sepenuhnya.' },
      { id: 'b3', text: 'Ulangi siklus Freeze-Thaw ini sebanyak 3 hingga 5 kali.' }
    ]
  },
  {
    id: 'C',
    title: 'Tahap C: Fabrikasi Nano Bubble / Nanovesikel',
    steps: [
      { id: 'c1', text: 'Siapkan ice bath (penangas es) untuk proses sonikasi.' },
      { id: 'c2', text: 'Sonikasi (Probe): Daya 20-30 W, siklus 5 dtk ON / 5 dtk OFF selama total 5-10 menit.', timer: 10 },
      { id: 'c3', text: 'Ekstrusi 1: Lewatkan sampel pada Mini Extruder dengan membran 400 nm (5-7 kali).' },
      { id: 'c4', text: 'Ekstrusi 2: Ganti membran dengan 200 nm, lewatkan sampel (5-7 kali).' }
    ]
  },
  {
    id: 'D',
    title: 'Tahap D: Purifikasi dan Sterilisasi',
    steps: [
      { id: 'd1', text: 'Sentrifugasi hasil ekstrusi: 10.000 x g, 20 menit, suhu 4°C.', timer: 20 },
      { id: 'd2', text: 'Ambil supernatan (cairan atas yang kaya nanovesikel dan Growth Factors).' },
      { id: 'd3', text: 'Filtrasi Steril: Saring supernatan menggunakan syringe filter steril 0.22 µm ke tabung baru.' }
    ]
  }
];
