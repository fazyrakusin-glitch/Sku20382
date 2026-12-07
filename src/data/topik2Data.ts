import type {
  ChefFigureCard,
  ComparisonRow,
  MatchingItem,
  McqQuestion,
  MindMapNodeData,
  ModuleMeta,
  ThreeDPartInfo,
  TimelineEraItem,
} from '../types/course';

export const TOPIK2_INFO = {
  code: 'SKU20282',
  courseName: 'Fundamentals of Kitchen Operation',
  topic: 'Topik 2: Sejarah Dapur Moden',
  shortTopic: 'Topik 2: Sejarah Dapur Moden',
  lecturer: 'Pn. Norfazirah Kusin',
  year: '2026',
  overviewSubtitle:
    'Dari Tavern Purba & Thermopolium Rom ke Sistem Brigade Escoffier, Nouvelle Cuisine serta Tokoh Dapur Dunia.',
};

export const TOPIK2_MODULES: ModuleMeta[] = [
  {
    id: 'modul-1',
    number: 1,
    shortTitle: 'Sejarah Perkhidmatan',
    title: '2.1 Sejarah Ringkas Industri Perkhidmatan Makanan',
    subtitle: 'Evolusi makan di luar rumah dari 1700 S.M., Rom Purba, Paris 1765 hingga era makanan segera',
    slideRefs: 'Subtopik 2.1',
    accent: 'indigo',
    estimatedMinutes: 6,
    has3D: false,
  },
  {
    id: 'modul-2',
    number: 2,
    shortTitle: 'Lahirnya Dapur Moden',
    title: '2.2 Terciptanya Dapur Moden & Sistem Brigade',
    subtitle: 'Pengaruh Catherine de’ Medici (1533), revolusi Escoffier (1903) & anjakan Nouvelle Cuisine',
    slideRefs: 'Subtopik 2.2 · 3D Brigade',
    accent: 'teal',
    estimatedMinutes: 7,
    has3D: true,
  },
  {
    id: 'modul-3',
    number: 3,
    shortTitle: 'Tokoh Klasik & AS',
    title: '2.3A Tokoh Dapur Klasik Eropah & Perintis AS',
    subtitle: 'Kad selak interaktif Catherine de’ Medici, La Varenne, Boulanger, Carême, Escoffier & Delmonico',
    slideRefs: 'Subtopik 2.3 (Bahagian A)',
    accent: 'amber',
    estimatedMinutes: 7,
    has3D: false,
  },
  {
    id: 'modul-4',
    number: 4,
    shortTitle: 'Tokoh Moden & Segera',
    title: '2.3B Tokoh Masakan Moden, Fusion & Makanan Segera',
    subtitle: 'Julia Child, Alice Waters, Wolfgang Puck, Ray Kroc, Harland Sanders, Bob Wian & Norman Brinker',
    slideRefs: 'Subtopik 2.3 (Bahagian B)',
    accent: 'indigo',
    estimatedMinutes: 7,
    has3D: false,
  },
  {
    id: 'modul-5',
    number: 5,
    shortTitle: 'Banding Era & Gaya',
    title: '2.4 Perbandingan Masakan Klasik, Abad Ke-20 & Nouvelle Cuisine',
    subtitle: 'Analisis terperinci sos roux vs reduction, tempoh memasak & simulasi 3D evolusi hidangan',
    slideRefs: 'Subtopik 2.4 · 3D Evolusi',
    accent: 'teal',
    estimatedMinutes: 7,
    has3D: true,
  },
  {
    id: 'modul-6',
    number: 6,
    shortTitle: 'Peta Minda Topik 2',
    title: 'Peta Minda Interaktif Sejarah Dapur Moden',
    subtitle: 'Teroka 9 nod sejarah dari zaman purba, tokoh klasik hingga revolusi makanan segera',
    slideRefs: 'Sintesis 2.1–2.4',
    accent: 'amber',
    estimatedMinutes: 5,
    has3D: false,
  },
  {
    id: 'modul-7',
    number: 7,
    shortTitle: 'Kuiz Nota Topik 2',
    title: 'Kuiz Pengukuhan Topik 2 (10 MCQ + 6 Padanan)',
    subtitle: 'Uji kefahaman sejarah, tokoh dapur dunia dan perbezaan falsafah masakan',
    slideRefs: 'Penilaian Formatif',
    accent: 'indigo',
    estimatedMinutes: 8,
    has3D: false,
  },
  {
    id: 'modul-8',
    number: 8,
    shortTitle: 'Rumusan & Progres',
    title: 'Rumusan Sejarah Dapur Moden & Rekod Belajar',
    subtitle: 'Semak penguasaan Topik 2, penemuan 3D brigade & pautan terus ke Latihan Kendiri PDF',
    slideRefs: 'Penutup Topik 2',
    accent: 'teal',
    estimatedMinutes: 4,
    has3D: false,
  },
];

export const TOPIK2_TIMELINE_ERAS: TimelineEraItem[] = [
  {
    id: 'era-taverns',
    yearLabel: '1700 S.M.',
    title: 'Taverns Purba — Awal Makan Di Luar',
    location: 'Tamadun Purba & Laluan Pedagang',
    tone: 'indigo',
    summary:
      'Kemunculan tavern purba menandakan titik permulaan budaya makan di luar rumah apabila pengembara, pedagang dan tentera memerlukan tempat singgah untuk makanan asas dan minuman.',
    keyBreakthrough: 'Mewujudkan ruang komersial terawal untuk menyediakan makanan kepada pengembara bukan ahli keluarga.',
    culinaryEvidence: 'Hidangan ringkas satu periuk menggunakan hasil bijirin dan ternakan tempatan.',
    imageSrc: '/src/assets/images/roman_thermopolium_ruins_1796623429549.jpg',
    imageAlt: 'Ilustrasi runtuhan bar snek Rom purba thermopolium',
  },
  {
    id: 'era-mesir',
    yearLabel: '512 S.M.',
    title: 'Mesir Purba — Menu Terhad & Teratur',
    location: 'Lembah Nil, Mesir Purba',
    tone: 'amber',
    summary:
      'Catatan sejarah Mesir Purba menunjukkan wujudnya penyediaan makanan di luar kediaman dengan pilihan menu yang sangat terhad tetapi konsisten.',
    keyBreakthrough: 'Rekod awal pembahagian kerja dapur untuk menyediakan roti gandum, bijirin dan unggas buruan.',
    culinaryEvidence: 'Menu terhad berfokus kepada bijirin panggang, roti asas dan burung liar.',
    imageSrc: '/src/assets/images/roman_thermopolium_ruins_1796623429549.jpg',
    imageAlt: 'Runtuhan struktur batu penyediaan makanan zaman purba',
  },
  {
    id: 'era-rom',
    yearLabel: '70 Masihi',
    title: 'Rom Purba (Herculaneum) — Bar Snek Thermopolium',
    location: 'Herculaneum & Pompeii, Empayar Rom',
    tone: 'teal',
    summary:
      'Penemuan arkeologi di kota Herculaneum yang tertimbus akibat letusan Gunung Vesuvius membuktikan kewujudan bar snek jalanan moden awal yang digelar thermopolium.',
    keyBreakthrough: 'Kaunter batu berlubang dengan tempayan tanah liat (dolia) untuk mengekalkan suhu makanan panas.',
    culinaryEvidence: 'Menjual snek cepat seperti roti, keju segar, sup panas dan wain berempah kepada pekerja bandar.',
    imageSrc: '/src/assets/images/roman_thermopolium_ruins_1796623429549.jpg',
    imageAlt: 'Tapak arkeologi thermopolium Rom di Herculaneum dengan kaunter tempayan batu',
  },
  {
    id: 'era-boulanger',
    yearLabel: '1765',
    title: 'Paris — Monsieur Boulanger & Lahirnya "Restoran"',
    location: 'Paris, Perancis',
    tone: 'indigo',
    summary:
      'Monsieur Boulanger membuka kedai menjual sup pekat berkhasiat yang dipanggil restorantes ("sesuatu yang memulihkan"). Apabila beliau menghidangkan kaki kambing bersos putih, persatuan hotel (traiteurs) menyamannya namun mahkamah memihak kepada Boulanger.',
    keyBreakthrough: 'Memecahkan monopoli hotel/traiteurs serta melahirkan perkataan dan konsep "restoran" awam moden.',
    culinaryEvidence: 'Sup restorantes dan hidangan berkuah yang dipesan terus oleh pelanggan individu mengikut kehendak.',
    imageSrc: '/src/assets/images/paris_bistro_soup_1765_1796623430780.jpg',
    imageAlt: 'Bistro Paris tahun 1765 menyajikan sup restorantes panas dalam mangkuk porselin',
  },
  {
    id: 'era-usa',
    yearLabel: '1634 & 1827',
    title: 'Amerika Syarikat — Coles Ordinary & Delmonico’s',
    location: 'Boston (1634) & New York (1827)',
    tone: 'amber',
    summary:
      'Coles Ordinary di Boston (1634) menjadi titik mula rasmi industri perkhidmatan makanan di AS. Kemudian pada 1827, Delmonico’s di New York (dikembangkan oleh Lorenzo Delmonico sejak 1832) mengangkat standard restoran mewah kepada rakyat awam.',
    keyBreakthrough: 'Mempelopori menu bercetak dwibahasa (Perancis–Inggeris), latihan pelayan profesional dan la grande cuisine untuk awam.',
    culinaryEvidence: 'Menjadikan santapan halus Perancis boleh diakses oleh ahli perniagaan dan masyarakat bandar New York.',
    imageSrc: '/src/assets/images/french_haute_cuisine_brigade_1796623430692.jpg',
    imageAlt: 'Dapur klasik mewah dengan stesen kerja tersusun gaya Perancis',
  },
  {
    id: 'era-fastfood',
    yearLabel: 'Abad ke-20',
    title: 'Era Makanan Segera — Pasca Perang Dunia Kedua',
    location: 'Amerika Syarikat & Global',
    tone: 'teal',
    summary:
      'Selepas Perang Dunia Kedua, pembinaan lebuh raya moden dan peningkatan pemilikan kenderaan persendirian mewujudkan gaya hidup pantas. Masyarakat mencari makanan yang cepat siap, bersih, seragam dan berpatutan.',
    keyBreakthrough: 'Pengenalan sistem dapur berbaris pemasangan (assembly-line), pandu lalu dan francais berskala global.',
    culinaryEvidence: 'Rantaian ikonik seperti McDonald’s (Ray Kroc), KFC (Harland Sanders) dan Big Boy (Bob Wian).',
    imageSrc: '/src/assets/images/modern_nouvelle_cuisine_plating_1796623431687.jpg',
    imageAlt: 'Persembahan hidangan dapur moden yang pantas dan teratur',
  },
];

export const TOPIK2_CHEF_FIGURES: ChefFigureCard[] = [
  // Kumpulan A: Tokoh Klasik Eropah & Perintis AS (6 tokoh)
  {
    id: 'tokoh-catherine',
    group: 'classic-us',
    eraBadge: '1533 · Renaissance',
    name: 'Catherine de’ Medici',
    roleTitle: 'Puteri Florence & Pemangkin Masakan Perancis',
    tone: 'indigo',
    keyContribution:
      'Membawa rombongan cef mahir Itali, adab meja makan (penggunaan garpu) serta teknik memasak halus ke istana Perancis selepas berkahwin dengan Raja Henri II.',
    signatureWork:
      'Memperkenalkan bahan baharu ke dapur Perancis termasuk brokoli, bayam, articok dan minyak zaitun berkualiti.',
    modernImpact:
      'Menjadi pencetus asas evolusi daripada masakan zaman pertengahan kepada Haute Cuisine Perancis.',
  },
  {
    id: 'tokoh-lavarenne',
    group: 'classic-us',
    eraBadge: '1651 · Klasik Awal',
    name: 'François Pierre de La Varenne',
    roleTitle: 'Pengarang Le Cuisinier François',
    tone: 'teal',
    keyContribution:
      'Menolak penggunaan rempah tebal zaman pertengahan ("masking sauces") yang menutup rasa sebenar bahan makanan.',
    signatureWork:
      'Memperkenalkan penggunaan jus daging asli (au jus), sos duxelles berasaskan cendawan dan asas pemekat roux.',
    modernImpact:
      'Menulis buku resipi Perancis moden pertama (1651) yang memuliakan rasa asli bahan mentah segar.',
  },
  {
    id: 'tokoh-boulanger',
    group: 'classic-us',
    eraBadge: '1765 · Paris',
    name: 'Monsieur Boulanger',
    roleTitle: 'Pengasas Restoran Awam Moden Pertama',
    tone: 'amber',
    keyContribution:
      'Menjual sup panas dipanggil "restorantes" (sesuatu yang memulihkan tenaga) kepada orang ramai di Paris dan mencabar monopoli persatuan hotel/traiteurs.',
    signatureWork:
      'Kemenangan kes mahkamahnya membolehkan kedai persendirian menghidangkan pelbagai lauk daging berkuah kepada pelanggan individu.',
    modernImpact:
      'Melahirkan istilah "Restoran" dan model perniagaan memilih hidangan mengikut menu peribadi.',
  },
  {
    id: 'tokoh-careme',
    group: 'classic-us',
    eraBadge: 'm. 1833 · Haute Cuisine',
    name: 'Marie-Antoine Carême',
    roleTitle: 'Ikon Haute Cuisine & "Cef Para Raja"',
    tone: 'indigo',
    keyContribution:
      'Mengangkat seni kulinari sebagai bentuk seni bina jamuan diraja (pièces montées) dengan hiasan mewah, rumit dan megah untuk golongan bangsawan.',
    signatureWork:
      'Mengelaskan sistem Sos Ibu terawal dan mencipta manisan serta pastri terkenal seperti Charlotte Russe.',
    modernImpact:
      'Meninggalkan piawaian seragam tukang masak (topi toque putih) dan asas teknik sos Perancis klasik.',
  },
  {
    id: 'tokoh-escoffier',
    group: 'classic-us',
    eraBadge: '1903 · Abad Ke-20',
    name: 'Georges Auguste Escoffier',
    roleTitle: 'Bapa Masakan Abad Ke-20',
    tone: 'teal',
    keyContribution:
      'Merombak pengurusan dapur hotel mewah (Savoy & Ritz) menjadi sistem kerja saintifik, berdisiplin, senyap dan cekap masa.',
    signatureWork:
      'Menerbitkan buku panduan dapur ikonik Le Guide Culinaire (1903) serta membangunkan Sistem Brigade de Cuisine dan 5 Sos Ibu moden.',
    modernImpact:
      'Struktur jawatan Executive Chef, Sous Chef hingga Chef de Partie di seluruh hotel dunia hari ini adalah warisan langsung beliau.',
  },
  {
    id: 'tokoh-delmonico',
    group: 'classic-us',
    eraBadge: '1832 · New York, AS',
    name: 'Lorenzo Delmonico',
    roleTitle: 'Perintis Restoran Fine Dining Amerika',
    tone: 'amber',
    keyContribution:
      'Mengembangkan restoran Delmonico’s di New York agar santapan la grande cuisine tidak lagi terhad kepada golongan bangsawan Eropah.',
    signatureWork:
      'Memperkenalkan menu bercetak dwibahasa (Perancis–Inggeris), melatih staf perkhidmatan secara formal dan mempelopori hidangan klasik New York.',
    modernImpact:
      'Menetapkan acuan pengurusan restoran moden yang menggabungkan makanan berkualiti dan layanan meja profesional.',
  },
  // Kumpulan B: Tokoh Masakan Moden, Fusion & Makanan Segera (7 tokoh)
  {
    id: 'tokoh-julia',
    group: 'modern-fastfood',
    eraBadge: '1960-an · TV & Buku',
    name: 'Julia Child',
    roleTitle: 'Ikon Pendidikan Masakan Perancis di AS',
    tone: 'indigo',
    keyContribution:
      'Menterjemah teknik kulinari klasik Perancis yang rumit ke dalam bahasa mudah supaya boleh dipraktikkan oleh tukang masak di rumah.',
    signatureWork:
      'Buku "Mastering the Art of French Cooking" dan rancangan televisyen terkenal "The French Chef".',
    modernImpact:
      'Mencetuskan gelombang minat masyarakat awam terhadap teknik memasak profesional serta membuka jalan kepada era cef media.',
  },
  {
    id: 'tokoh-alice',
    group: 'modern-fastfood',
    eraBadge: '1971 · Chez Panisse',
    name: 'Alice Waters',
    roleTitle: 'Pelopor Gerakan Farm-to-Table',
    tone: 'teal',
    keyContribution:
      'Menubuhkan restoran Chez Panisse di Berkeley, California dengan falsafah bahawa rasa hebat bermula daripada bahan mentah yang tulen dan segar.',
    signatureWork:
      'Mengutamakan bahan organik, bermusim dan hasil tanaman petani tempatan terus ke dapur restoran setiap hari.',
    modernImpact:
      'Membentuk kesedaran kelestarian rantaian bekalan dapur moden dan menu harian berasaskan musim.',
  },
  {
    id: 'tokoh-wolfgang',
    group: 'modern-fastfood',
    eraBadge: '1982 · Spago & Chinois',
    name: 'Wolfgang Puck',
    roleTitle: 'Cef Selebriti Perintis Masakan Fusion',
    tone: 'amber',
    keyContribution:
      'Menggabungkan disiplin teknik memasak klasik Perancis dengan kesegaran hasil California serta rempah dan perisa eksotik Asia.',
    signatureWork:
      'Restoran Spago (terkenal dengan piza kayu api gourmet) dan Chinois on Main (ikon masakan East-meets-West).',
    modernImpact:
      'Membuka pintu kepada konsep dapur terbuka (open kitchen) serta inovasi masakan fusion moden di restoran mewah.',
  },
  {
    id: 'tokoh-raykroc',
    group: 'modern-fastfood',
    eraBadge: '1955 · McDonald’s',
    name: 'Ray Kroc',
    roleTitle: 'Arkitek Sistem Makanan Segera Global',
    tone: 'indigo',
    keyContribution:
      'Membawa disiplin "sistem kilang" ke dalam penyediaan makanan melalui prosedur operasi piawai (SOP) yang pantas, bersih dan seragam di mana-mana cawangan.',
    signatureWork:
      'Sistem Speedee Service System dan perluasan empayar francais McDonald’s ke seluruh dunia.',
    modernImpact:
      'Membuktikan bahawa kawalan kualiti dapur melalui pemasaan dan penyeragaman peralatan mampu melayani jutaan pelanggan sehari.',
  },
  {
    id: 'tokoh-sanders',
    group: 'modern-fastfood',
    eraBadge: '1939–1952 · KFC',
    name: 'Harland Sanders (Kolonel Sanders)',
    roleTitle: 'Inovator Ayam Goreng Tekanan Komersial',
    tone: 'amber',
    keyContribution:
      'Menyelesaikan masalah ayam goreng tradisional yang mengambil masa terlalu lama dengan mengadaptasi periuk tekanan berkapasiti industri.',
    signatureWork:
      'Resipi rahsia 11 herba dan rempah bersama kaedah menggoreng bertekanan tinggi yang mengekalkan jus daging ayam dalam masa singkat.',
    modernImpact:
      'Mengubah peralatan dapur komersial bagi menghasilkan produk panas segar secara pantas pada skala restoran berangkai.',
  },
  {
    id: 'tokoh-bobwian',
    group: 'modern-fastfood',
    eraBadge: '1937 · Big Boy',
    name: 'Bob Wian',
    roleTitle: 'Pencipta Double-Pattied Hamburger',
    tone: 'teal',
    keyContribution:
      'Mencipta burger dua lapis daging (double-pattied hamburger) di restoran Big Boy di California sebagai sajian mengenyangkan pada harga berpatutan.',
    signatureWork:
      'Burger tiga lapis roti bersama dua keping daging lembu panggang dan sos istimewa yang menjadi ikon restoran pandu-masuk AS.',
    modernImpact:
      'Mengilhamkan struktur menu burger bertingkat dalam hampir semua rantaian makanan segera moden hari ini.',
  },
  {
    id: 'tokoh-brinker',
    group: 'modern-fastfood',
    eraBadge: '1970-an · Chili’s',
    name: 'Norman Brinker',
    roleTitle: 'Bapa Konsep Casual Dining',
    tone: 'indigo',
    keyContribution:
      'Mengisi jurang pasaran antara restoran makanan segera yang terlalu ringkas dengan restoran mewah (fine dining) yang terlalu formal dan mahal.',
    signatureWork:
      'Menerajui rantaian Steak & Ale serta Chili’s dan menjadi mentor kepada ramai pengasas rantaian restoran terkenal AS.',
    modernImpact:
      'Melahirkan segmen restoran santai keluarga (casual dining) dengan layanan meja penuh tetapi suasana selesa.',
  },
];

export const TOPIK2_CARE_VS_ESC: ComparisonRow[] = [
  {
    aspect: 'Sasaran Pelanggan',
    leftTitle: 'Golongan Bangsawan & Istana',
    leftDetail:
      'Disediakan khusus untuk jamuan diraja, pembesar dan majlis tertutup berprestij tinggi pada abad ke-18 hingga awal abad ke-19.',
    rightTitle: 'Restoran Komersial & Awam',
    rightDetail:
      'Membuka pintu masakan bertaraf tinggi kepada pelanggan hotel besar dan restoran bandar yang membayar untuk kualiti serta kepantasan.',
  },
  {
    aspect: 'Falsafah & Pengurusan',
    leftTitle: 'Kemewahan Seni Bina Visual',
    leftDetail:
      'Makanan dianggap sebagai karya seni bina (pièces montées) dengan hiasan menara pastri dan ukiran kompleks tanpa mengira kos buruh dapur.',
    rightTitle: 'Kecekapan Saintifik & Brigade',
    rightDetail:
      'Menekankan keteraturan stesen kerja (Brigade de Cuisine), pembahagian tugas yang jelas, kelancaran servis dan kawalan masa.',
  },
  {
    aspect: 'Sos & Pendokumentasian',
    leftTitle: 'Sos Berat Berlapik Rumit',
    leftDetail:
      'Menggunakan pelbagai sos asas yang kompleks dan resipi panjang berfokus kepada pameran kemewahan.',
    rightTitle: '5 Sos Ibu & Le Guide Culinaire (1903)',
    rightDetail:
      'Meringkaskan ratusan sos kepada 5 Sos Ibu standard (Béchamel, Velouté, Espagnole, Tomato, Hollandaise) dan mendokumentasikan resipi ringkas.',
  },
];

export const TOPIK2_HAUTE_VS_NOUVELLE: ComparisonRow[] = [
  {
    aspect: 'Fokus Kesihatan & Kalori',
    leftTitle: 'Sarat Lemak, Berat & Mahal',
    leftDetail:
      'Menampilkan hidangan berbilang kursus yang kaya mentega, krim tebal dan daging berat sehingga membebankan penghadaman.',
    rightTitle: 'Cuisine Minceur (Ringan & Rendah Kalori)',
    rightDetail:
      'Bantahan cef muda abad ke-20 yang mengutamakan hidangan lebih ringan, seimbang nutrien dan sesuai dengan gaya hidup moden.',
  },
  {
    aspect: 'Tempoh Memasak & Bahan',
    leftTitle: 'Masa Memasak Panjang',
    leftDetail:
      'Bahan dimasak lama atau direbus dalam sos berat sehingga rasa asli dan warna semula jadi sayuran sering pudar.',
    rightTitle: 'Masa Memasak Singkat & Segar',
    rightDetail:
      'Tempoh memasak dipendekkan secara drastik supaya tekstur rangup, warna cerah, aroma dan khasiat bahan kekal terpelihara.',
  },
  {
    aspect: 'Pemekatan Sos (Roux vs Reduction)',
    leftTitle: 'Sos Pekat Berasaskan Roux',
    leftDetail:
      'Bergantung kuat pada roux (campuran lemak/mentega + tepung) untuk menghasilkan kuah tebal yang berat.',
    rightTitle: 'Menolak Roux — Teknik Reneh & Puri',
    rightDetail:
      'Menolak tepung berat dan menggantikannya dengan pemekatan stok semula jadi (reduction), pati herba atau puri sayur/buah segar.',
  },
  {
    aspect: 'Gaya Persembahan Pinggan',
    leftTitle: 'Ukiran Cerewet & Forcemeats',
    leftDetail:
      'Penuh ukiran sayuran rumit, isian forcemeats dan hidangan besar di atas dulang perak (silver service).',
    rightTitle: 'Au Naturel & Plated Minimalis',
    rightDetail:
      'Persembahan terus di pinggan individu (plated service) secara ringkas, bersih dan menyerlahkan keaslian bahan (au naturel).',
  },
];

export const TOPIK2_THREE_D_PARTS: Record<string, ThreeDPartInfo> = {
  // Model 3D 1: Sistem Brigade Dapur Escoffier (kitchen-brigade)
  'kb-passe': {
    id: 'kb-passe',
    label: 'Meja Passe & Eksekutif Chef (Aboyeur)',
    category: 'Pusat Kawalan Brigade Escoffier',
    summary:
      'Kaunter semakan akhir antara dapur panas dan ruang makan. Executive Chef atau Sous Chef memanggil pesanan (aboyeur) serta memeriksa suhu, kebersihan tepi pinggan dan persembahan sebelum dihidang.',
    malaysiaExample: 'Diamalkan di hotel 5 bintang Kuala Lumpur seperti Mandarin Oriental & Shangri-La.',
    tone: 'indigo',
  },
  'kb-saucier': {
    id: 'kb-saucier',
    label: 'Stesen Saucier & Rôtisseur (Dapur Panas)',
    category: 'Penyediaan Sos Ibu & Daging Utama',
    summary:
      'Jantung dapur Escoffier. Saucier menyediakan semua jenis sos panas termasuk 5 Sos Ibu (Béchamel, Velouté, Espagnole, Tomato, Hollandaise) dan daging tumis, manakala Rôtisseur menguruskan panggang dan gorengan.',
    malaysiaExample: 'Cef stesen sos & gril di dapur bankuet utama serta restoran stik komersial.',
    tone: 'amber',
  },
  'kb-garde': {
    id: 'kb-garde',
    label: 'Stesen Garde Manger (Dapur Sejuk)',
    category: 'Salad, Pembuka Selera & Charcuterie',
    summary:
      'Stesen bersuhu terkawal khusus untuk penyediaan pembuka selera sejuk, salad segar, dressing, terrine dan ukiran buah atau ais tanpa gangguan haba dapur panas.',
    malaysiaExample: 'Bahagian penyediaan kerabu, ulam-ulaman hotel, salad dan gubahan buah bufet.',
    tone: 'teal',
  },
  'kb-patissier': {
    id: 'kb-patissier',
    label: 'Stesen Pâtissier (Pastri & Pencuci Mulut)',
    category: 'Bakeri, Kek & Manisan Klasik',
    summary:
      'Dipisahkan daripada asap masakan berat supaya doh, coklat, roti dan manisan seperti Charlotte Russe (ciptaan Carême) kekal stabil pada suhu dan kelembapan tepat.',
    malaysiaExample: 'Bilik pastri berhawa dingin di hotel peranginan dan kafe artisan.',
    tone: 'indigo',
  },

  // Model 3D 2: Evolusi Masakan Haute vs Nouvelle Cuisine (cuisine-evolution)
  'ce-classic': {
    id: 'ce-classic',
    label: 'Dulang Perak Haute Cuisine (Carême)',
    category: 'Masakan Klasik Berlapik & Mewah',
    summary:
      'Hidangan besar di atas dulang perak yang dibina secara bertingkat seperti seni bina jamuan diraja, kaya daging berat, pastri rumit dan ukiran hiasan yang mengambil masa berhari-hari.',
    malaysiaExample: 'Konsep hidangan banquet istana dan sajian silver service di hotel klasik.',
    tone: 'amber',
  },
  'ce-roux': {
    id: 'ce-roux',
    label: 'Bot Sos Pekat Roux (Lemak + Tepung)',
    category: 'Teknik Pemekat Sos Era Klasik',
    summary:
      'Penggunaan campuran sama banyak mentega dan tepung (roux putih, perang atau gelap) yang dimasak lama bagi menghasilkan sos berkrim tebal dalam masakan klasik abad ke-19.',
    malaysiaExample: 'Asas kuah putih berkrim Béchamel atau kuah perang daging gaya Barat klasik.',
    tone: 'indigo',
  },
  'ce-nouvelle': {
    id: 'ce-nouvelle',
    label: 'Pinggan Nouvelle Cuisine (Au Naturel)',
    category: 'Persembahan Moden & Cuisine Minceur',
    summary:
      'Porsi lebih ringan dan seimbang kalori yang disusun kemas terus di atas pinggan porselin luas. Sayuran dimasak sekejap agar kekal rangup, berwarna cerah dan segar.',
    malaysiaExample: 'Gaya fine dining moden oleh cef tempatan yang menonjolkan bahan segar tempatan.',
    tone: 'teal',
  },
  'ce-puree': {
    id: 'ce-puree',
    label: 'Titisan Sos Reduction & Puri Semula Jadi',
    category: 'Pengganti Roux dalam Nouvelle Cuisine',
    summary:
      'Menolak tepung roux yang berat; sebaliknya memekatkan jus pati stok melalui renehan perlahan (reduction) serta kisaran puri sayur atau herba segar bagi menonjolkan rasa semula jadi.',
    malaysiaExample: 'Sos pati lada hitam atau puri labu/mangga ringan dalam hidangan kontemporari.',
    tone: 'teal',
  },
};

export const TOPIK2_MIND_MAP_NODES: MindMapNodeData[] = [
  {
    id: 'root',
    label: 'Sejarah Dapur Moden',
    shortTag: 'Topik 2 · Teras',
    parentId: null,
    tone: 'indigo',
    slideSource: 'Subtopik 2.1–2.4',
    definition:
      'Evolusi perkhidmatan makanan daripada bar snek purba dan jamuan diraja kepada organisasi dapur profesional Escoffier, Nouvelle Cuisine serta rantaian makanan segera.',
    keyPoints: [
      '4 Tonggak: Sejarah awal (2.1), Dapur Moden (2.2), 13 Tokoh (2.3) & Perbandingan Gaya (2.4)',
      'Peralihan daripada dapur istana yang huru-hara kepada pengurusan saintifik dan sistematik',
      'Perubahan gaya hidangan daripada berat berlemak (roux) kepada ringan dan segar (au naturel)',
    ],
    examples: [
      'Thermopolium Herculaneum (70 M) & Sup Restorantes Paris (1765)',
      'Sistem Brigade Hotel 5 Bintang & Rantaian Francais Moden',
    ],
    x: 450,
    y: 255,
  },
  {
    id: 'purba',
    label: '2.1A Zaman Purba',
    shortTag: '1700 S.M.–70 M',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Subtopik 2.1',
    definition:
      'Budaya makan di luar rumah bermula dengan taverns purba (1700 S.M.), catatan menu terhad Mesir Purba (512 S.M.) dan bar snek thermopolium Rom di Herculaneum (70 M).',
    keyPoints: [
      '1700 S.M.: Taverns purba melayan pengembara jauh',
      '512 S.M.: Menu terhad bijirin & burung liar di Mesir',
      '70 M: Penemuan arkeologi Herculaneum buktikan jualan roti, keju & wain berempah',
    ],
    examples: [
      'Konsep kaunter batu tempayan panas thermopolium menyerupai lauk campur / gerai cepat hari ini',
    ],
    x: 155,
    y: 95,
  },
  {
    id: 'paris-as',
    label: '2.1B Paris & Awal AS',
    shortTag: '1634–1832',
    parentId: 'root',
    tone: 'indigo',
    slideSource: 'Subtopik 2.1',
    definition:
      'Lahirnya restoran awam moden melalui Monsieur Boulanger di Paris (1765) serta perkembangan restoran di AS bermula Coles Ordinary (1634) dan Delmonico’s (1827/1832).',
    keyPoints: [
      '1765: Sup restorantes Boulanger memecahkan monopoli hotel/traiteurs',
      '1634: Coles Ordinary (Boston) titik mula industri makanan AS',
      '1832: Lorenzo Delmonico perkenal menu dwibahasa & la grande cuisine untuk awam',
    ],
    examples: [
      'Asal perkataan "Restoran" daripada sup pemulih tenaga (restorantes)',
    ],
    x: 145,
    y: 255,
  },
  {
    id: 'segera',
    label: '2.1C Era Makanan Segera',
    shortTag: 'Abad Ke-20',
    parentId: 'root',
    tone: 'amber',
    slideSource: 'Subtopik 2.1 & 2.3',
    definition:
      'Selepas Perang Dunia Kedua, kebergantungan pada lebuh raya dan kenderaan mencetuskan industri makanan segera yang pantas, bersih dan seragam.',
    keyPoints: [
      'Ray Kroc (McDonald’s): Sistem kilang dapur seragam global',
      'Harland Sanders (KFC): Memasak ayam komersial guna periuk tekanan industri',
      'Bob Wian (Big Boy, 1937): Double-pattied burger · Norman Brinker (Chili’s): Bapa casual dining',
    ],
    examples: [
      'Konsep pandu-lalu (drive-thru) & restoran santai keluarga di pusat beli-belah Malaysia',
    ],
    x: 165,
    y: 420,
  },
  {
    id: 'medici-careme',
    label: '2.2A Haute Cuisine',
    shortTag: '1533–1833',
    parentId: 'root',
    tone: 'indigo',
    slideSource: 'Subtopik 2.2 & 2.3',
    definition:
      'Catherine de’ Medici (1533) membawa cef Itali ke Perancis, diikuti La Varenne (1651) dan Antoine Carême (m. 1833) yang memuncak dengan Haute Cuisine untuk bangsawan.',
    keyPoints: [
      '1533: Pengenalan brokoli, bayam, articok, minyak zaitun & adab meja halus',
      '1651: La Varenne tolak masking sauces, perkenal au jus & duxelles',
      'Carême: Makanan sebagai seni bina diraja, sos pekat roux & Charlotte Russe',
    ],
    examples: [
      'Jamuan istana & seni hiasan pastri bertingkat (pièces montées)',
    ],
    x: 450,
    y: 78,
  },
  {
    id: 'escoffier',
    label: '2.2B Brigade Escoffier',
    shortTag: '1903 · Abad 20',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Subtopik 2.2 & 2.4',
    definition:
      'Georges Auguste Escoffier digelar Bapa Masakan Abad Ke-20 melalui buku Le Guide Culinaire (1903) yang mencipta keteraturan dan sistem organisasi dapur komersial moden.',
    keyPoints: [
      'Sistem Brigade de Cuisine: Saucier, Rôtisseur, Garde Manger, Pâtissier, Aboyeur',
      'Menekankan kecekapan saintifik, kelancaran operasi & kebersihan seragam',
      'Meringkaskan 5 Sos Ibu standard untuk kegunaan dapur hotel awam',
    ],
    examples: [
      'Struktur jawatan dapur Executive Chef hingga Commis di hotel Malaysia masa kini',
    ],
    x: 745,
    y: 95,
  },
  {
    id: 'nouvelle',
    label: '2.2C Nouvelle Cuisine',
    shortTag: 'Pertengahan Abad 20',
    parentId: 'root',
    tone: 'amber',
    slideSource: 'Subtopik 2.2 & 2.4',
    definition:
      'Gerakan cef muda menentang hidangan klasik yang berat; menekankan masakan rendah kalori (cuisine minceur), masa memasak singkat dan menolak sos roux.',
    keyPoints: [
      'Menolak tepung roux; guna teknik reneh (reduction) & puri bahan segar',
      'Masa memasak dipendekkan bagi memelihara kesegaran, warna & nutrien',
      'Persembahan au naturel terus di pinggan individu tanpa ukiran cerewet',
    ],
    examples: [
      'Sajian fine dining kontemporari berporsi seimbang dengan sos pati herba ringan',
    ],
    x: 755,
    y: 255,
  },
  {
    id: 'tokoh-moden',
    label: '2.3 Tokoh Moden & Fusion',
    shortTag: '1960-an–1980-an',
    parentId: 'root',
    tone: 'teal',
    slideSource: 'Subtopik 2.3',
    definition:
      'Gelombang perubahan budaya memasak awam oleh Julia Child (TV/buku), Alice Waters (farm-to-table Chez Panisse 1971) dan Wolfgang Puck (perintis fusion Spago/Chinois).',
    keyPoints: [
      'Julia Child: Membawa teknik masakan Perancis ke dapur rumah AS',
      'Alice Waters (1971): Pelopor bahan organik, bermusim & petani tempatan',
      'Wolfgang Puck: Menggabungkan teknik Perancis dengan bahan & perisa Asia',
    ],
    examples: [
      'Konsep dapur terbuka (open kitchen) dan menu fusion Asia-Barat di kafe/restoran bandar',
    ],
    x: 735,
    y: 420,
  },
  {
    id: 'banding',
    label: '2.4 Perbandingan 2 Gaya',
    shortTag: 'Klasik vs Moden',
    parentId: 'root',
    tone: 'indigo',
    slideSource: 'Subtopik 2.4',
    definition:
      'Sintesis perbezaan antara Masakan Klasik (Carême) dengan Abad Ke-20 (Escoffier), serta perbandingan langsung Haute Cuisine menentang Nouvelle Cuisine.',
    keyPoints: [
      'Carême (diraja & seni bina) vs Escoffier (komersial awam & 5 Sos Ibu)',
      'Haute Cuisine (roux, masa panjang, ukiran) vs Nouvelle (reduction/puri, singkat, au naturel)',
      'Memahami sejarah membantu cef moden memilih teknik tepat mengikut konsep restoran',
    ],
    examples: [
      'Gabungan teknik klasik Escoffier dalam penyediaan menu ringan gaya Nouvelle Cuisine',
    ],
    x: 450,
    y: 438,
  },
];

export const TOPIK2_MINDMAP_TO_MODULE: Record<string, 'modul-1' | 'modul-2' | 'modul-3' | 'modul-4' | 'modul-5'> = {
  root: 'modul-1',
  purba: 'modul-1',
  'paris-as': 'modul-1',
  segera: 'modul-4',
  'medici-careme': 'modul-3',
  escoffier: 'modul-2',
  nouvelle: 'modul-2',
  'tokoh-moden': 'modul-4',
  banding: 'modul-5',
};

export const TOPIK2_MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 't2-mcq-1',
    moduleRef: 'Subtopik 2.1 · Zaman Purba',
    question:
      'Penemuan arkeologi di bandar Rom purba Herculaneum (70 Masihi) membuktikan kewujudan bar snek awal bernama thermopolium yang menjual:',
    options: [
      'Stik daging panggang dengan lima jenis sos ibu Perancis.',
      'Roti, keju dan wain berempah melalui kaunter batu berlubang.',
      'Burger daging dua lapis dan kentang goreng segera.',
      'Manisan Charlotte Russe dalam balang kaca kedap udara.',
    ],
    correctIndex: 1,
    hint: 'Ingat semula hidangan ringkas pekerja di jalanan Rom Purba pada tahun 70 M.',
    explanation:
      'Thermopolium di Herculaneum mempunyai kaunter batu berlubang dengan tempayan panas yang menjual snek ringkas seperti roti, keju dan wain berempah.',
  },
  {
    id: 't2-mcq-2',
    moduleRef: 'Subtopik 2.1 · Paris 1765',
    question:
      'Apakah kesan utama kejayaan Monsieur Boulanger menjual sup "restorantes" pada tahun 1765 di Paris?',
    options: [
      'Beliau mengharamkan pembukaan semua hotel penginapan di Perancis.',
      'Beliau memecahkan monopoli persatuan hotel terhadap hidangan daging dan melahirkan konsep restoran awam moden.',
      'Beliau mencipta periuk tekanan komersial untuk menggoreng ayam.',
      'Beliau menulis buku menu dwibahasa pertama di bandar New York.',
    ],
    correctIndex: 1,
    hint: 'Perkataan "restoran" berasal daripada sup pemulih tenaga yang dijual olehnya.',
    explanation:
      'Kemenangan kes mahkamah Monsieur Boulanger menamatkan monopoli hotel/traiteurs dan membuka era restoran di mana pelanggan memesan hidangan individu.',
  },
  {
    id: 't2-mcq-3',
    moduleRef: 'Subtopik 2.1 · Amerika Syarikat',
    question:
      'Apakah sumbangan penting Lorenzo Delmonico apabila mengembangkan restoran Delmonico’s di New York sejak tahun 1832?',
    options: [
      'Memperkenalkan menu bercetak dwibahasa dan membuka la grande cuisine kepada orang awam.',
      'Memperkenalkan sistem pandu-lalu khas untuk penunggang kuda.',
      'Mengharamkan penggunaan mentega dalam semua sos putih.',
      'Mengurangkan saiz dapur hotel kepada satu stesen tunggal.',
    ],
    correctIndex: 0,
    hint: 'Delmonico’s menjadi perintis restoran mewah awam di Amerika Syarikat.',
    explanation:
      'Lorenzo Delmonico mempelopori menu bercetak dwibahasa (Perancis–Inggeris), melatih staf perkhidmatan formal dan membawakan masakan halus Eropah kepada orang awam.',
  },
  {
    id: 't2-mcq-4',
    moduleRef: 'Subtopik 2.2 · Asal Dapur Moden',
    question:
      'Apakah perubahan besar yang dibawa oleh Catherine de’ Medici dari Florence ke istana Perancis pada tahun 1533?',
    options: [
      'Pembinaan rantaian restoran makanan segera bertingkat.',
      'Membawa cef mahir Itali, teknik memasak baharu serta bahan seperti brokoli, bayam dan minyak zaitun.',
      'Penghasilan burger berganda dan sistem francais berjenama.',
      'Pengenalan rancangan masakan televisyen pertama di Eropah.',
    ],
    correctIndex: 1,
    hint: 'Perkahwinan beliau membawa budaya kulinari Renaissance Itali ke Perancis.',
    explanation:
      'Catherine de’ Medici memperkenalkan tukang masak terlatih, garpu serta bahan seperti brokoli, bayam, articok dan minyak zaitun yang menyuburkan Haute Cuisine Perancis.',
  },
  {
    id: 't2-mcq-5',
    moduleRef: 'Subtopik 2.2 · Escoffier (1903)',
    question:
      'Mengapakah Georges Auguste Escoffier digelar sebagai "Bapa Masakan Abad Ke-20"?',
    options: [
      'Kerana beliau hanya memasak untuk golongan istana tanpa membuka restoran awam.',
      'Kerana beliau mencipta sistem Brigade de Cuisine yang teratur, cekap saintifik dan mengarang Le Guide Culinaire (1903).',
      'Kerana beliau menolak sepenuhnya semua sos ibu klasik.',
      'Kerana beliau memulakan gerakan farm-to-table di California pada tahun 1971.',
    ],
    correctIndex: 1,
    hint: 'Fikirkan sumbangan beliau terhadap struktur organisasi dapur moden dan buku tahun 1903.',
    explanation:
      'Escoffier menginstitusikan sistem Brigade de Cuisine mengikut stesen khas serta mendokumentasikan teknik moden dalam Le Guide Culinaire (1903).',
  },
  {
    id: 't2-mcq-6',
    moduleRef: 'Subtopik 2.3 · Tokoh Klasik',
    question:
      'Tokoh manakah menulis buku Le Cuisinier François (1651) dan menolak "masking sauces" tebal demi menonjolkan rasa asli bahan?',
    options: [
      'Antoine Carême',
      'François Pierre de La Varenne',
      'Ray Kroc',
      'Norman Brinker',
    ],
    correctIndex: 1,
    hint: 'Beliau turut memperkenalkan jus daging au jus dan sos cendawan duxelles.',
    explanation:
      'François Pierre de La Varenne (1651) memulakan anjakan daripada rempah tebal zaman pertengahan kepada rasa asli bahan menggunakan au jus, duxelles dan roux.',
  },
  {
    id: 't2-mcq-7',
    moduleRef: 'Subtopik 2.3 · Tokoh Moden',
    question:
      'Apakah falsafah utama Alice Waters apabila menubuhkan restoran Chez Panisse pada tahun 1971?',
    options: [
      'Mewujudkan sistem dapur kilang seragam untuk hidangan burger segera.',
      'Menggunakan bahan mentah segar, organik, bermusim dan diperoleh daripada petani tempatan (farm-to-table).',
      'Menghias makanan seperti bangunan seni bina diraja setinggi tiga kaki.',
      'Menukar semua sayur segar kepada sayur dalam tin bagi menjimatkan masa.',
    ],
    correctIndex: 1,
    hint: 'Beliau digelar perintis gerakan "farm-to-table" di Amerika Syarikat.',
    explanation:
      'Alice Waters menggerakkan revolusi farm-to-table di Chez Panisse dengan memberi keutamaan kepada bahan segar tempatan yang dituai mengikut musim.',
  },
  {
    id: 't2-mcq-8',
    moduleRef: 'Subtopik 2.3 · Makanan Segera',
    question:
      'Apakah inovasi peralatan dapur yang digunakan oleh Harland Sanders (KFC) untuk mempercepatkan masakan ayam goreng komersial?',
    options: [
      'Ketuhar kayu api terbuka gaya Neapolitan.',
      'Periuk tekanan (pressure cooker) bersaiz industri yang mengekalkan jus dan kelembapan ayam.',
      'Dapur wap tradisional daripada tanah liat Rom.',
      'Mesin pengisar halus untuk menghasilkan puri ayam.',
    ],
    correctIndex: 1,
    hint: 'Alat ini memasak dengan wap bertekanan tinggi dalam masa beberapa minit sahaja.',
    explanation:
      'Harland Sanders mengadaptasi periuk tekanan komersial supaya ayam goreng dapat dimasak pantas untuk restoran rantaian sambil kekal berjus.',
  },
  {
    id: 't2-mcq-9',
    moduleRef: 'Subtopik 2.4 · Haute vs Nouvelle',
    question:
      'Dalam pergerakan Nouvelle Cuisine pertengahan abad ke-20, bagaimanakah cef muda menggantikan pemekat tepung roux yang berat?',
    options: [
      'Menggandakan jumlah mentega dan lemak haiwan di dalam kuali.',
      'Menggunakan teknik reneh (reduction) pati stok atau puri bahan semula jadi.',
      'Menambahkan pewarna tiruan dan serbuk kanji industri.',
      'Memasak semua daging selama enam jam di dalam ketuhar.',
    ],
    correctIndex: 1,
    hint: 'Tujuannya ialah menghasilkan hidangan ringan, rendah kalori (cuisine minceur) dan berasa asli.',
    explanation:
      'Nouvelle Cuisine menolak roux dan memekatkan kuah melalui pengurangan stok (reduction) atau puri sayur/buah segar supaya hidangan kekal ringan dan au naturel.',
  },
  {
    id: 't2-mcq-10',
    moduleRef: 'Subtopik 2.3 · Fusion & Casual Dining',
    question:
      'Pasangan tokoh dan sumbangan manakah PALING TEPAT berdasarkan sejarah dapur abad ke-20?',
    options: [
      'Wolfgang Puck — Perintis masakan Fusion (teknik Perancis + perisa Asia) melalui restoran Spago & Chinois.',
      'Bob Wian — Penulis buku Le Guide Culinaire pada tahun 1903.',
      'Norman Brinker — Puteri Florence yang membawa garpu dan brokoli ke istana Perancis.',
      'Antoine Carême — Pengasas restoran makanan segera McDonald’s.',
    ],
    correctIndex: 0,
    hint: 'Ingat chef selebriti di restoran Spago & Chinois serta bapa casual dining (Chili’s).',
    explanation:
      'Wolfgang Puck mempelopori masakan Fusion di Spago & Chinois, Bob Wian mencipta burger Big Boy, Norman Brinker ialah bapa casual dining (Chili’s) dan Carême ialah ikon Haute Cuisine.',
  },
];

export const TOPIK2_MATCHING_CATEGORIES = [
  { id: 'cat-catherine', label: '1. Catherine de’ Medici (1533)' },
  { id: 'cat-boulanger', label: '2. Monsieur Boulanger (1765)' },
  { id: 'cat-careme', label: '3. Antoine Carême (m. 1833)' },
  { id: 'cat-escoffier', label: '4. Georges Auguste Escoffier (1903)' },
  { id: 'cat-alice', label: '5. Alice Waters (1971 · Chez Panisse)' },
  { id: 'cat-raykroc', label: '6. Ray Kroc (McDonald’s)' },
];

export const TOPIK2_MATCHING_ITEMS: MatchingItem[] = [
  {
    id: 't2-match-1',
    prompt: 'Membawa cef Itali, brokoli, bayam & minyak zaitun ke istana Perancis',
    subLabel: 'Pencetus asas evolusi masakan halus Perancis abad ke-16',
    categoryId: 'cat-catherine',
    categoryLabel: '1. Catherine de’ Medici (1533)',
    explanation:
      'Perkahwinan Catherine de’ Medici membawa budaya kulinari Renaissance Florence ke Perancis.',
  },
  {
    id: 't2-match-2',
    prompt: 'Penjual sup "restorantes" yang melahirkan istilah moden Restoran',
    subLabel: 'Memecahkan monopoli hotel / persatuan traiteurs di Paris',
    categoryId: 'cat-boulanger',
    categoryLabel: '2. Monsieur Boulanger (1765)',
    explanation:
      'Kedai sup Monsieur Boulanger di Paris menjadi titik lahir restoran awam moden.',
  },
  {
    id: 't2-match-3',
    prompt: 'Makanan sebagai seni bina diraja & pencipta Charlotte Russe',
    subLabel: 'Ikon Haute Cuisine dengan hidangan megah golongan bangsawan',
    categoryId: 'cat-careme',
    categoryLabel: '3. Antoine Carême (m. 1833)',
    explanation:
      'Carême mengetuai dapur diraja Eropah dan membangunkan asas penyusunan sos klasik.',
  },
  {
    id: 't2-match-4',
    prompt: 'Pengarang Le Guide Culinaire & arkitek sistem Brigade de Cuisine',
    subLabel: 'Bapa Masakan Abad Ke-20 dengan kecekapan saintifik dapur komersial',
    categoryId: 'cat-escoffier',
    categoryLabel: '4. Georges Auguste Escoffier (1903)',
    explanation:
      'Escoffier mencipta pembahagian stesen dapur profesional dan 5 Sos Ibu moden.',
  },
  {
    id: 't2-match-5',
    prompt: 'Pelopor gerakan farm-to-table berasaskan bahan organik & bermusim',
    subLabel: 'Mengutamakan kerjasama terus bersama petani tempatan California',
    categoryId: 'cat-alice',
    categoryLabel: '5. Alice Waters (1971 · Chez Panisse)',
    explanation:
      'Alice Waters menekankan keaslian rasa daripada bahan segar hasil pertanian tempatan.',
  },
  {
    id: 't2-match-6',
    prompt: 'Menggerakkan sistem kilang makanan segera seragam & pantas global',
    subLabel: 'Menyeragamkan SOP operasi francais pasca Perang Dunia Kedua',
    categoryId: 'cat-raykroc',
    categoryLabel: '6. Ray Kroc (McDonald’s)',
    explanation:
      'Ray Kroc menjayakan skala global McDonald’s melalui disiplin operasi dapur pantas dan bersih.',
  },
];
