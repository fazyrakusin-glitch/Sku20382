import type {
  MatchingItem,
  McqQuestion,
  MindMapNodeData,
  ModuleMeta,
  ThreeDPartInfo,
} from '../types/course';

export const COURSE_INFO = {
  code: 'SKU20282',
  courseName: 'Fundamentals of Kitchen Operation',
  topic: 'Topik 1: Pengenalan Kepada Katering dan Industri Hospitaliti',
  lecturer: 'Pn. Norfazirah Kusin',
  year: '2026',
  overviewSubtitle:
    'Menelusuri Ekosistem Perkhidmatan Makanan dan Penginapan dalam Konteks Malaysia.',
};

export const MODULES: ModuleMeta[] = [
  {
    id: 'modul-1',
    number: 1,
    shortTitle: 'Asas Industri',
    title: 'Asas Katering & Industri Hospitaliti',
    subtitle: 'Definisi, fokus teras, peranan pengalaman pelanggan dan contoh acara di Malaysia',
    slideRefs: 'Slaid 1–3',
    accent: 'indigo',
    estimatedMinutes: 6,
    has3D: true,
  },
  {
    id: 'modul-2',
    number: 2,
    shortTitle: 'Komersial & Pelancongan',
    title: 'Katering Komersial & Industri Pelancongan',
    subtitle: 'Premis untung awam (mewah hingga mamak) serta sajian udara & darat berstandard tinggi',
    slideRefs: 'Slaid 4–5',
    accent: 'teal',
    estimatedMinutes: 7,
    has3D: true,
  },
  {
    id: 'modul-3',
    number: 3,
    shortTitle: 'Awam & Riadah',
    title: 'Katering Sektor Awam & Makanan Riadah',
    subtitle: 'Kebajikan kerajaan (RMT & diet hospital) berbanding servis pantas taman tema & pawagam',
    slideRefs: 'Slaid 6–7',
    accent: 'amber',
    estimatedMinutes: 6,
    has3D: false,
  },
  {
    id: 'modul-4',
    number: 4,
    shortTitle: 'Kontrak & Francais',
    title: 'Perkhidmatan Kontrak Makanan & Francais',
    subtitle: 'Kontrak jangka panjang organisasi serta sistem jenama seragam & menu adaptasi tempatan',
    slideRefs: 'Slaid 8–9',
    accent: 'indigo',
    estimatedMinutes: 7,
    has3D: true,
  },
  {
    id: 'modul-5',
    number: 5,
    shortTitle: 'Awam vs. Swasta',
    title: 'Perbezaan Struktur: Sektor Awam vs. Swasta',
    subtitle: 'Analisis perbandingan matlamat, status keuntungan, sumber dana dan penentuan harga',
    slideRefs: 'Slaid 10',
    accent: 'teal',
    estimatedMinutes: 6,
    has3D: true,
  },
  {
    id: 'modul-6',
    number: 6,
    shortTitle: 'Peta Minda',
    title: 'Peta Minda Interaktif Ekosistem Topik 1',
    subtitle: 'Teroka perkaitan antara asas industri, 6 kategori katering dan struktur sektor',
    slideRefs: 'Semua Slaid',
    accent: 'amber',
    estimatedMinutes: 5,
    has3D: false,
  },
  {
    id: 'modul-7',
    number: 7,
    shortTitle: 'Kuiz MCQ & Padanan',
    title: 'Kuiz Pengukuhan: Aneka Pilihan & Padanan',
    subtitle: 'Uji kefahaman dengan 10 soalan MCQ berpandukan penjelasan serta cabaran padanan kes Malaysia',
    slideRefs: 'Penilaian',
    accent: 'indigo',
    estimatedMinutes: 8,
    has3D: false,
  },
  {
    id: 'modul-8',
    number: 8,
    shortTitle: 'Rumusan & Progres',
    title: 'Rumusan Ekosistem, Kerjaya & Rekod Progres',
    subtitle: 'Sintesis industri Malaysia, 4 laluan kerjaya utama dan papan pemuka pencapaian pelajar',
    slideRefs: 'Slaid 11',
    accent: 'teal',
    estimatedMinutes: 5,
    has3D: false,
  },
];

export const SLIDE_GALLERY = [
  { id: 's1', label: 'Slaid 1: Muka Hadapan', src: '/assets/pdf-images/slide_01_cover.jpg' },
  { id: 's2', label: 'Slaid 2: Panduan Lengkap', src: '/assets/pdf-images/slide_02_pengenalan.jpg' },
  { id: 's3', label: 'Slaid 3: Asas Industri', src: '/assets/pdf-images/slide_03_asas_industri.jpg' },
  { id: 's4', label: 'Slaid 4: 1. Katering Komersial', src: '/assets/pdf-images/slide_04_komersial.jpg' },
  { id: 's5', label: 'Slaid 5: 2. Katering Pelancongan', src: '/assets/pdf-images/slide_05_pelancongan.jpg' },
  { id: 's6', label: 'Slaid 6: 3. Katering Sektor Awam', src: '/assets/pdf-images/slide_06_sektor_awam.jpg' },
  { id: 's7', label: 'Slaid 7: 4. Makanan dan Riadah', src: '/assets/pdf-images/slide_07_riadah.jpg' },
  { id: 's8', label: 'Slaid 8: 5. Kontrak Makanan', src: '/assets/pdf-images/slide_08_kontrak.jpg' },
  { id: 's9', label: 'Slaid 9: 6. Francais', src: '/assets/pdf-images/slide_09_francais.jpg' },
  { id: 's10', label: 'Slaid 10: Awam vs. Swasta', src: '/assets/pdf-images/slide_10_perbandingan.jpg' },
  { id: 's11', label: 'Slaid 11: Rumusan Ekosistem', src: '/assets/pdf-images/slide_11_rumusan.jpg' },
];

export const THREE_D_PARTS: Record<string, ThreeDPartInfo> = {
  // Scene 1: banquet-hotel
  'bh-table': {
    id: 'bh-table',
    label: 'Meja Jamuan Berhias (Banquet Table)',
    category: 'Katering Acara',
    summary:
      'Susun atur meja bulat formal yang dirancang khusus untuk menampung tetamu acara khas dengan aliran servis teratur.',
    malaysiaExample: 'Jamuan makan majlis perkahwinan di dewan komuniti atau kenduri katering.',
    tone: 'indigo',
  },
  'bh-cake': {
    id: 'bh-cake',
    label: 'Kek Bertingkat & Pusat Hiasan (Centerpiece)',
    category: 'Estetika & Kualiti',
    summary:
      'Elemen persembahan visual yang menggabungkan seni kulinari dengan tema majlis untuk meningkatkan kepuasan pelanggan.',
    malaysiaExample: 'Majlis persandingan dan jamuan rasmi korporat di hotel atau dewan.',
    tone: 'amber',
  },
  'bh-cutlery': {
    id: 'bh-cutlery',
    label: 'Set Pinggan, Gelas & Kutleri Seragam',
    category: 'Kebersihan & Piawaian',
    summary:
      'Menunjukkan kecekapan perkhidmatan serta piawaian sanitasi tinggi bagi setiap tetamu sebelum hidangan disajikan.',
    malaysiaExample: 'Piawaian hidangan bermeja (plated service) dan jamuan VIP.',
    tone: 'teal',
  },
  'bh-reception': {
    id: 'bh-reception',
    label: 'Kaunter Lobi & Daftar Masuk (Front Desk)',
    category: 'Industri Hospitaliti',
    summary:
      'Titik sentuhan pertama pengalaman pelanggan dalam sektor penginapan, menggabungkan sambutan mesra dan pengurusan bilik.',
    malaysiaExample: 'Perkhidmatan di lobi hotel 5 bintang di Kuala Lumpur atau resort Pulau Langkawi.',
    tone: 'teal',
  },
  'bh-bell': {
    id: 'bh-bell',
    label: 'Loceng Concierge & Penyerahan Kunci',
    category: 'Orientasi Perkhidmatan',
    summary:
      'Melambangkan kesediaan perkhidmatan pantas, mesra dan berorientasikan pengalaman pelanggan sepanjang penginapan.',
    malaysiaExample: 'Khidmat concierge dan daftar masuk pantas di resort pelancongan Malaysia.',
    tone: 'amber',
  },
  'bh-luggage': {
    id: 'bh-luggage',
    label: 'Bagasi Tetamu & Penginapan',
    category: 'Sektor Penginapan',
    summary:
      'Hospitaliti melangkaui makanan & minuman—ia turut merangkumi penginapan dan rekreasi pelancong.',
    malaysiaExample: 'Penginapan keluarga & pelancong antarabangsa di resort tepi pantai Langkawi.',
    tone: 'indigo',
  },

  // Scene 2: airline-tray
  'at-satay': {
    id: 'at-satay',
    label: 'Hidangan Utama: Sate & Ketupat Kompak',
    category: 'Menu Ikonik Udara',
    summary:
      'Hidangan ikonik yang diporsikan secara tepat agar mengekalkan rasa autentik walaupun dipanaskan semula dalam ketuhar pesawat.',
    malaysiaExample: "Brahim's SATS Food Services — Sate Malaysia Airlines.",
    tone: 'amber',
  },
  'at-sauce': {
    id: 'at-sauce',
    label: 'Mangkuk Kuah Kacang & Sambal Bertutup',
    category: 'Kawalan Tumpahan',
    summary:
      'Direka dengan saiz mangkuk stabil dan kedalaman seimbang bagi mengelakkan tumpahan ketika pergolakan udara.',
    malaysiaExample: 'Sajian kelas perniagaan & ekonomi syarikat penerbangan serantau.',
    tone: 'teal',
  },
  'at-cover': {
    id: 'at-cover',
    label: 'Penutup Terma & Keselamatan Makanan',
    category: 'Standard Keselamatan Tinggi',
    summary:
      'Melindungi makanan daripada pencemaran silang serta mengekalkan suhu selamat sepanjang tempoh penyediaan hingga penyajian.',
    malaysiaExample: 'Protokol HACCP dan pensijilan Halal ketat dapur penerbangan di KLIA.',
    tone: 'indigo',
  },
  'at-cutlery': {
    id: 'at-cutlery',
    label: 'Pek Kutleri Kompak & Napkin Berikat',
    category: 'Kecekapan Ruang Terhad',
    summary:
      'Susunan padat di ruang kabin sempit untuk memudahkan kru kabin mengedar ratusan dulang dengan pantas dan selamat.',
    malaysiaExample: 'Kabin pesawat serta kaunter kafe bistro di dalam tren KTM ETS.',
    tone: 'teal',
  },
  'at-base': {
    id: 'at-base',
    label: 'Tapak Dulang Anti-Gelincir & Bibir Penahan',
    category: 'Kejuruteraan Pengangkutan',
    summary:
      'Bingkai dulang berkunci kemas pada meja lipat tempat duduk untuk menahan pergerakan tren laju, kapal persiaran atau pesawat.',
    malaysiaExample: 'Meja lipat pesawat dan meja penumpang tren KTM ETS.',
    tone: 'indigo',
  },

  // Scene 3: franchise-kiosk
  'fk-signage': {
    id: 'fk-signage',
    label: 'Papan Tanda Jenama Seragam',
    category: 'Identiti Francais',
    summary:
      'Penggunaan tanda dagang, warna dan reka bentuk identiti visual yang konsisten di semua cawangan di bawah perjanjian yuran francais.',
    malaysiaExample: "McDonald's Malaysia, Marrybrown & Tealive.",
    tone: 'amber',
  },
  'fk-menu': {
    id: 'fk-menu',
    label: 'Papan Menu Adaptasi Tempatan',
    category: 'Penyesuaian Budaya',
    summary:
      'Walaupun SOP teras diseragamkan, francais antarabangsa dan tempatan menyesuaikan menu mengikut cita rasa rakyat Malaysia.',
    malaysiaExample: "Nasi Lemak McD oleh McDonald's Malaysia atau menu nasi ayam rangup Marrybrown.",
    tone: 'teal',
  },
  'fk-counter': {
    id: 'fk-counter',
    label: 'Kaunter Servis & Terminal POS Piawai',
    category: 'Operasi Seragam',
    summary:
      'Aliran pesanan, skrip layanan dan pembungkusan mengikut manual operasi piawai (SOP) yang dipantau oleh francaisor.',
    malaysiaExample: 'Cawangan rangkaian pantas di pusat beli-belah dan hentian lebuh raya.',
    tone: 'indigo',
  },
  'fk-kitchen': {
    id: 'fk-kitchen',
    label: 'Stesen Dapur Modular Berkapasiti Tinggi',
    category: 'Konsistensi & Kontrak',
    summary:
      'Susun atur keluli tahan karat yang meminimumkan masa penyediaan sambil mengekalkan kualiti rasa yang sama di setiap lokasi.',
    malaysiaExample: 'Dapur francais seragam & kafeteria kontrak korporat Menara Petronas.',
    tone: 'teal',
  },

  // Scene 4: welfare-profit-scale
  'wp-welfare': {
    id: 'wp-welfare',
    label: 'Dulang Sektor Awam (Kebajikan & Subsidi)',
    category: 'Non-Profit · Dana Kerajaan',
    summary:
      'Matlamat utama ialah kebajikan masyarakat dengan harga berpatutan atau bersubsidi yang dibiayai oleh kerajaan.',
    malaysiaExample: 'Program RMT kantin sekolah & sajian diet pesakit di Hospital Kuala Lumpur (HKL).',
    tone: 'teal',
  },
  'wp-profit': {
    id: 'wp-profit',
    label: 'Dulang Sektor Swasta (Keuntungan & Pasaran)',
    category: 'Profit · Pelabur / Pemilik',
    summary:
      'Matlamat utama ialah menjana keuntungan melalui modal pelabur/pemilik dengan harga ditentukan mengikut kuasa pasaran.',
    malaysiaExample: 'Restoran komersial (Atmosphere 360, Mamak) dan hotel komersial.',
    tone: 'amber',
  },
  'wp-fulcrum': {
    id: 'wp-fulcrum',
    label: 'Tiang Teras Ekosistem Negara',
    category: 'Keseimbangan Industri',
    summary:
      'Ekosistem Katering & Hospitaliti Malaysia menggabungkan tanggungjawab sosial sektor awam dengan inovasi komersial sektor swasta.',
    malaysiaExample: 'Keseluruhan landskap makanan & hospitaliti Malaysia (Slaid 11).',
    tone: 'indigo',
  },
};

export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 'q1',
    moduleRef: 'Modul 1 · Asas Industri',
    question: 'Apakah perbezaan utama antara takrifan "Katering" dan "Industri Hospitaliti"?',
    options: [
      'Katering hanya untuk hospital, manakala hospitaliti hanya untuk restoran mewah.',
      'Katering memfokuskan penyediaan makanan & minuman terancang untuk acara khas, manakala industri hospitaliti merangkumi penginapan, makanan & minuman serta rekreasi.',
      'Katering sentiasa tidak berorientasikan keuntungan, manakala hospitaliti sentiasa bersubsidi.',
      'Tiada perbezaan kerana kedua-duanya hanya melibatkan pengurusan bilik hotel.',
    ],
    correctIndex: 1,
    explanation:
      'Menurut Slaid 3, Katering ialah penyediaan makanan dan minuman terancang untuk acara khas, manakala Industri Hospitaliti lebih luas—merangkumi penginapan, makanan & minuman, serta rekreasi yang mengutamakan pengalaman pelanggan.',
    hint: 'Rujuk tiga komponen utama hospitaliti berbanding fokus acara dalam katering.',
  },
  {
    id: 'q2',
    moduleRef: 'Modul 1 · Asas Industri',
    question: 'Antara berikut, yang manakah merupakan fokus utama dalam operasi katering?',
    options: [
      'Jualan tiket pengangkutan dan daftar masuk bagasi hotel',
      'Pengiklanan papan tanda francais antarabangsa',
      'Kualiti & kebersihan makanan, kecekapan perkhidmatan, dan kepuasan pelanggan',
      'Penetapan cukai pendapatan untuk pelabur swasta',
    ],
    correctIndex: 2,
    explanation:
      'Tiga tunggak utama katering (Slaid 3) ialah kualiti & kebersihan makanan, kecekapan perkhidmatan, serta kepuasan pelanggan.',
    hint: 'Fikirkan faktor yang menentukan kejayaan sesuatu majlis jamuan.',
  },
  {
    id: 'q3',
    moduleRef: 'Modul 2 · Katering Komersial',
    question:
      'Mengapakah Atmosphere 360 (Menara KL) dan Restoran Mamak (Pelita/Hakim) berada dalam kategori yang sama iaitu Katering Komersial?',
    options: [
      'Kedua-duanya menerima subsidi penuh daripada Kementerian Kesihatan.',
      'Kedua-duanya beroperasi secara kontrak tertutup untuk kakitangan kilang sahaja.',
      'Kedua-duanya berasaskan keuntungan dan terbuka kepada orang awam merentasi segmen mewah hingga kasual.',
      'Kedua-duanya menggunakan sistem yuran francais kerajaan.',
    ],
    correctIndex: 2,
    explanation:
      'Katering Komersial (Slaid 4) merangkumi semua premis berasaskan keuntungan yang terbuka kepada orang awam—dari pengalaman mewah (Atmosphere 360) hingga kasual & budaya (Restoran Mamak), termasuk Bufet Ramadan hotel.',
    hint: 'Lihat ciri "berasaskan keuntungan" dan "terbuka kepada orang awam".',
  },
  {
    id: 'q4',
    moduleRef: 'Modul 2 · Industri Pelancongan',
    question:
      'Apakah dua cabaran ciri utama yang membezakan Katering Industri Pelancongan seperti Brahim’s SATS dan kafe bistro KTM ETS?',
    options: [
      'Menu berbilang minggu dan harga subsidi sekolah',
      'Standard keselamatan makanan yang tinggi dan kekangan ruang terhad',
      'Keperluan dewan perkahwinan dan kek bertingkat',
      'Pengurusan asrama pelajar dan kilang elektronik',
    ],
    correctIndex: 1,
    explanation:
      'Slaid 5 menegaskan bahawa katering pengangkutan (udara, darat dan laut) dikenali dengan standard keselamatan tinggi serta operasi dalam ruang yang terhad.',
    hint: 'Bayangkan saiz dapur di dalam pesawat atau gerabak tren.',
  },
  {
    id: 'q5',
    moduleRef: 'Modul 3 · Sektor Awam',
    question:
      'Manakah antara berikut merupakan contoh tepat Katering Sektor Awam di Malaysia bagi bidang pendidikan dan kesihatan?',
    options: [
      'Kios Sunway Lagoon dan pawagam GSC',
      'McDonald’s Malaysia dan Marrybrown',
      'Pengurusan kantin sekolah di bawah program RMT dan penyediaan diet khusus pesakit di Hospital Kuala Lumpur (HKL)',
      'Kafeteria staf Menara Berkembar Petronas dan Bufet Ramadan hotel 5 bintang',
    ],
    correctIndex: 2,
    explanation:
      'Katering Sektor Awam (Slaid 6) disediakan oleh kerajaan, tidak berorientasikan keuntungan dan mengutamakan kebajikan—contohnya RMT di sekolah dan sajian diet pesakit di HKL.',
    hint: 'Cari contoh yang melibatkan kebajikan murid sekolah dan pesakit hospital kerajaan.',
  },
  {
    id: 'q6',
    moduleRef: 'Modul 3 · Makanan dan Riadah',
    question:
      'Mengapakah sektor Makanan dan Riadah seperti di Sunway Lagoon, Genting SkyWorlds dan pawagam mengutamakan menu ringkas?',
    options: [
      'Kerana pengguna sedang bergegas atau berehat di kawasan hiburan dan memerlukan perkhidmatan pantas',
      'Kerana undang-undang melarang penggunaan pinggan mangkuk di hotel',
      'Kerana harga makanan disubsidi sepenuhnya oleh kerajaan negeri',
      'Kerana pelanggan perlu menandatangani kontrak tahunan sebelum membeli',
    ],
    correctIndex: 0,
    explanation:
      'Dalam sektor hiburan dan riadah (Slaid 7), pengunjung mahu menikmati tarikan atau filem tanpa menunggu lama, justeru perkhidmatan pantas dengan menu ringkas seperti bertih jagung dan snek kios amat diperlukan.',
    hint: 'Kaitkan dengan keperluan "perkhidmatan pantas" di taman tema dan pawagam.',
  },
  {
    id: 'q7',
    moduleRef: 'Modul 4 · Kontrak Makanan',
    question:
      'Organisasi manakah yang lazimnya menggunakan Perkhidmatan Kontrak Makanan jangka panjang mengikut Slaid 8?',
    options: [
      'Pejabat korporat (Petronas), kilang (Zon Perindustrian Bebas Bayan Lepas / Shah Alam) dan institusi pendidikan (dewan makan asrama UiTM / MRSM)',
      'Gerai pasar malam hujung minggu dan trak makanan bergerak',
      'Kabin kapal terbang dan panggung wayang',
      'Majlis kenduri kahwin persendirian satu hari sahaja',
    ],
    correctIndex: 0,
    explanation:
      'Perkhidmatan Kontrak Makanan (Slaid 8) diurus melalui kontrak jangka panjang bersama organisasi dalam tiga kelompok utama: Korporat, Industri dan Institusi.',
    hint: 'Ingat tiga kata kunci pada Slaid 8: Korporat, Industri, Institusi.',
  },
  {
    id: 'q8',
    moduleRef: 'Modul 4 · Francais',
    question:
      'Apakah syarat asas sistem perniagaan francais dan bagaimanakah gergasi global menyesuaikannya di Malaysia?',
    options: [
      'Bebas menggunakan jenama tanpa bayaran; menu kekal 100% dari negara asal',
      'Menggunakan jenama dan operasi seragam dengan bayaran yuran francais; mengadaptasi menu tempatan seperti Nasi Lemak McD',
      'Dibiayai oleh cukai kerajaan; tiada SOP diperlukan',
      'Hanya beroperasi di dalam tren antara bandar sahaja',
    ],
    correctIndex: 1,
    explanation:
      'Menurut Slaid 9, francais menggunakan jenama serta operasi seragam dan memerlukan yuran francais. Di Malaysia, jenama global seperti McDonald’s memperkenalkan menu adaptasi Nasi Lemak McD selain kejayaan jenama tempatan seperti Marrybrown dan Tealive.',
    hint: 'Perhatikan perkataan yang ditebalkan pada Slaid 9: jenama dan yuran francais.',
  },
  {
    id: 'q9',
    moduleRef: 'Modul 5 · Awam vs. Swasta',
    question:
      'Dalam perbandingan struktur antara Sektor Awam dan Sektor Swasta (Slaid 10), bagaimanakah sumber dana dan penentuan harga Sektor Swasta berfungsi?',
    options: [
      'Sumber dana daripada kerajaan; harga bersubsidi',
      'Sumber dana daripada sumbangan sukarela; harga percuma',
      'Sumber dana daripada pelabur atau pemilik; harga berdasarkan pasaran',
      'Sumber dana daripada kesatuan sekerja; harga ditetapkan oleh sekolah',
    ],
    correctIndex: 2,
    explanation:
      'Sektor Swasta berstatus profit dengan matlamat keuntungan, dibiayai oleh pelabur/pemilik dan menentukan harga berdasarkan kuasa pasaran (Slaid 10).',
    hint: 'Bandingkan bahagian kanan gambar rajah neraca "Profit".',
  },
  {
    id: 'q10',
    moduleRef: 'Modul 8 · Rumusan Ekosistem',
    question:
      'Berdasarkan Rumusan Ekosistem (Slaid 11), industri katering dan hospitaliti Malaysia terbentuk daripada gabungan dinamik antara:',
    options: [
      'Tanggungjawab sosial (sektor awam) dan inovasi komersial (sektor swasta)',
      'Sajian penerbangan antarabangsa dan pertanian sara diri sahaja',
      'Kerja sukarela dan jualan tiket taman tema sahaja',
      'Sekolah berasrama penuh dan pengangkutan laut semata-mata',
    ],
    correctIndex: 0,
    explanation:
      'Slaid 11 merumuskan bahawa kekuatan industri Malaysia terletak pada keseimbangan dinamik antara tanggungjawab sosial sektor awam dengan inovasi komersial sektor swasta.',
    hint: 'Gabungkan dua sisi utama dalam topik perbezaan struktur.',
  },
];

export const MATCHING_ITEMS: MatchingItem[] = [
  {
    id: 'm1',
    prompt: 'Atmosphere 360 (Menara KL) & Restoran Mamak Pelita/Hakim',
    subLabel: 'Premis terbuka kepada orang awam · Mewah hingga kasual',
    categoryId: 'komersial',
    categoryLabel: '1. Katering Komersial',
    explanation:
      'Kedua-duanya dibuka kepada orang awam untuk menjana keuntungan merentasi spektrum mewah dan kasual.',
  },
  {
    id: 'm2',
    prompt: "Brahim's SATS (Sate Malaysia Airlines) & Kafe Bistro KTM ETS",
    subLabel: 'Ruang kabin terhad · Standard keselamatan tinggi',
    categoryId: 'pelancongan',
    categoryLabel: '2. Katering Industri Pelancongan',
    explanation:
      'Menyediakan sajian khas untuk pengangkutan udara dan darat dengan protokol keselamatan ketat.',
  },
  {
    id: 'm3',
    prompt: 'Kantin Sekolah (Program RMT) & Sajian Diet Pesakit Hospital Kuala Lumpur',
    subLabel: 'Bukan bermotifkan untung · Dana kerajaan',
    categoryId: 'awam',
    categoryLabel: '3. Katering Sektor Awam',
    explanation:
      'Mengutamakan kebajikan serta nutrisi murid dan pesakit melalui pembiayaan dan subsidi kerajaan.',
  },
  {
    id: 'm4',
    prompt: 'Kios Pantas Sunway Lagoon / Genting SkyWorlds & Bertih Jagung GSC',
    subLabel: 'Sektor hiburan · Servis pantas & menu ringkas',
    categoryId: 'riadah',
    categoryLabel: '4. Makanan dan Riadah',
    explanation:
      'Menyokong pengalaman pengunjung di pusat hiburan dan riadah dengan jualan pantas.',
  },
  {
    id: 'm5',
    prompt: 'Kafeteria Staf Menara Petronas, Kilang Bayan Lepas & Asrama UiTM/MRSM',
    subLabel: 'Kontrak jangka panjang · Korporat, industri & institusi',
    categoryId: 'kontrak',
    categoryLabel: '5. Perkhidmatan Kontrak Makanan',
    explanation:
      'Operasi katering harian secara kontrak berterusan untuk komuniti kerja atau pelajar tetap.',
  },
  {
    id: 'm6',
    prompt: "McDonald's Malaysia (Nasi Lemak McD), Marrybrown & Tealive",
    subLabel: 'Jenama & SOP seragam · Memerlukan yuran francais',
    categoryId: 'francais',
    categoryLabel: '6. Francais',
    explanation:
      'Model perniagaan berlesen menggunakan jenama seragam, yuran francais serta adaptasi menu tempatan.',
  },
];

export const MIND_MAP_NODES: MindMapNodeData[] = [
  {
    id: 'root',
    label: 'Ekosistem Katering & Hospitaliti Malaysia',
    shortTag: 'Topik 1 · SKU20282',
    parentId: null,
    tone: 'indigo',
    slideSource: 'Slaid 1–2 & 11',
    definition:
      'Gabungan dinamik antara perkhidmatan makanan, penginapan dan rekreasi yang memacu tanggungjawab sosial (sektor awam) serta inovasi komersial (sektor swasta).',
    keyPoints: [
      'Merangkumi 6 kategori utama katering di Malaysia',
      'Menghubungkan sektor bukan untung dan komersial',
      'Membuka peluang kerjaya kulinari, sajian, pengemasan & pengurusan hotel',
    ],
    examples: ['Kopitiam & Mamak', 'Penerbangan MAS', 'Hotel 5 Bintang KL', 'Resort Langkawi'],
    x: 450,
    y: 260,
  },
  {
    id: 'asas',
    label: 'Asas Industri',
    shortTag: 'Katering vs. Hospitaliti',
    parentId: 'root',
    tone: 'indigo',
    slideSource: 'Slaid 3',
    definition:
      'Katering memfokuskan penyediaan F&B terancang untuk acara khas, manakala Hospitaliti meliputi penginapan, F&B dan rekreasi berteraskan pengalaman pelanggan.',
    keyPoints: [
      'Katering: Kualiti & kebersihan makanan, kecekapan servis, kepuasan pelanggan',
      'Hospitaliti: Berorientasikan perkhidmatan menyeluruh & pengalaman tetamu',
    ],
    examples: [
      'Jamuan perkahwinan dewan komuniti / kenduri',
      'Resort Pulau Langkawi & hotel 5 bintang KL',
    ],
    x: 155,
    y: 120,
  },
  {
    id: 'komersial',
    label: '1. Katering Komersial',
    shortTag: 'Untung · Awam',
    parentId: 'root',
    tone: 'amber',
    slideSource: 'Slaid 4',
    definition:
      'Berasaskan keuntungan dan terbuka kepada orang awam daripada segmen kasual sehingga mewah, termasuk bufet hotel.',
    keyPoints: [
      'Terbuka kepada orang awam dengan harga pasaran',
      'Merangkumi fine dining, restoran budaya dan bufet hotel bermusim',
    ],
    examples: [
      'Mewah: Atmosphere 360, Menara KL',
      'Kasual & Budaya: Restoran Mamak (Pelita/Hakim)',
      'Hospitaliti: Bufet Ramadan hotel terkemuka',
    ],
    x: 450,
    y: 78,
  },
  {
    id: 'pelancongan',
    label: '2. Industri Pelancongan',
    shortTag: 'Pengangkutan',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Slaid 5',
    definition:
      'Penyediaan makanan untuk pengangkutan udara, darat dan laut dengan standard keselamatan tinggi serta ruang terhad.',
    keyPoints: [
      'Kawalan kebersihan dan suhu sangat ketat',
      'Reka bentuk sajian kompak bagi ruang kabin atau gerabak terhad',
    ],
    examples: [
      "Udara: Brahim's SATS Food Services (Sate Malaysia Airlines)",
      'Darat: Kafe bistro dalam tren KTM ETS',
      'Laut: Kapal persiaran (cruise)',
    ],
    x: 745,
    y: 120,
  },
  {
    id: 'awam',
    label: '3. Sektor Awam',
    shortTag: 'Kebajikan · Non-Profit',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Slaid 6',
    definition:
      'Disediakan oleh kerajaan, tidak berorientasikan keuntungan dan mengutamakan kebajikan serta nutrisi rakyat.',
    keyPoints: [
      'Pendidikan: Nutrisi murid melalui kantin & program RMT',
      'Kesihatan: Sajian diet terapeutik khusus mengikut keadaan pesakit',
    ],
    examples: [
      'Program Rancangan Makanan Tambahan (RMT) sekolah',
      'Diet khusus pesakit Hospital Kuala Lumpur (HKL)',
    ],
    x: 765,
    y: 265,
  },
  {
    id: 'riadah',
    label: '4. Makanan & Riadah',
    shortTag: 'Hiburan · Pantas',
    parentId: 'root',
    tone: 'amber',
    slideSource: 'Slaid 7',
    definition:
      'Perkhidmatan makanan di sektor hiburan yang memerlukan perkhidmatan pantas dan menu ringkas mudah dibawa.',
    keyPoints: [
      'Aliran pelanggan tinggi dalam masa singkat',
      'Menu ringkas, snek dan minuman segera',
    ],
    examples: [
      'Taman Tema: Kios makanan pantas Sunway Lagoon / Genting SkyWorlds',
      'Pawagam: Bertih jagung di panggung wayang utama (GSC)',
    ],
    x: 740,
    y: 412,
  },
  {
    id: 'kontrak',
    label: '5. Kontrak Makanan',
    shortTag: 'Jangka Panjang',
    parentId: 'root',
    tone: 'indigo',
    slideSource: 'Slaid 8',
    definition:
      'Katering yang diurus melalui kontrak jangka panjang dengan organisasi seperti pejabat, kilang dan universiti.',
    keyPoints: [
      'Korporat: Kafeteria staf bangunan pejabat utama',
      'Industri: Kantin kilang berskala besar berjadual syif',
      'Institusi: Dewan makan asrama pendidikan',
    ],
    examples: [
      'Kafeteria staf Menara Berkembar Petronas',
      'Kilang Zon Perindustrian Bebas (Bayan Lepas / Shah Alam)',
      'Dewan makan asrama UiTM atau MRSM',
    ],
    x: 450,
    y: 446,
  },
  {
    id: 'francais',
    label: '6. Francais',
    shortTag: 'Jenama & SOP Seragam',
    parentId: 'root',
    tone: 'amber',
    slideSource: 'Slaid 9',
    definition:
      'Sistem perniagaan berlesen yang menggunakan jenama dan operasi seragam serta memerlukan bayaran yuran francais.',
    keyPoints: [
      'Pematuhan jenama, resipi dan SOP yang konsisten',
      'Adaptasi menu tempatan membantu penerimaan pasaran Malaysia',
    ],
    examples: [
      "Gergasi Global: McDonald's Malaysia (Nasi Lemak McD)",
      'Kebanggaan Tempatan: Marrybrown / Tealive di pentas dunia',
    ],
    x: 158,
    y: 405,
  },
  {
    id: 'struktur',
    label: 'Awam vs. Swasta',
    shortTag: 'Welfare vs. Profit',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Slaid 10',
    definition:
      'Perbezaan struktur operasi antara sektor awam yang berasaskan kebajikan dan subsidi berbanding sektor swasta yang berasaskan keuntungan dan harga pasaran.',
    keyPoints: [
      'Awam: Kebajikan · Non-profit · Dana Kerajaan · Subsidi',
      'Swasta: Keuntungan · Profit · Pelabur/Pemilik · Harga Pasaran',
    ],
    examples: ['Awam: Hospital kerajaan, sekolah', 'Swasta: Restoran, hotel komersial'],
    x: 132,
    y: 265,
  },
];

export const CAREER_ROLES = [
  {
    id: 'chef',
    title: 'Chef Eksekutif & Kulinari',
    sector: 'Komersial / Hotel / Kontrak',
    focus: 'Perancangan menu, kawalan kualiti bahan, keselamatan dapur dan inovasi sajian.',
    tone: 'indigo' as const,
  },
  {
    id: 'server',
    title: 'Pramusaji & Operasi F&B',
    sector: 'Fine Dining / Penerbangan / Majlis',
    focus: 'Etika layanan meja, kecekapan penyajian pantas dan kepuasan pelanggan secara langsung.',
    tone: 'teal' as const,
  },
  {
    id: 'housekeeping',
    title: 'Pengurusan Pengemasan (Housekeeping)',
    sector: 'Hospitaliti / Resort / Hospital',
    focus: 'Kebersihan bilik penginapan, piawaian sanitasi dan keselesaan ruang tetamu.',
    tone: 'amber' as const,
  },
  {
    id: 'frontoffice',
    title: 'Pengurusan Lobi & Hospitaliti',
    sector: 'Hotel 5 Bintang / Resort Pelancongan',
    focus: 'Pengalaman pelanggan menyeluruh, daftar masuk concierge dan penyelarasan acara.',
    tone: 'indigo' as const,
  },
];
