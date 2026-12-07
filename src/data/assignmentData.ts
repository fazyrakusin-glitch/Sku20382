import type { TopicId } from '../types/course';

export interface AssignmentMcq {
  id: string;
  topicTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AssignmentStructuredPrompt {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  minLength: number;
}

export const LECTURER_RECIPIENTS = [
  {
    id: 'norfazirah',
    name: 'Pn. Norfazirah Kusin',
    role: 'Pensyarah Kursus SKU20282',
  },
  {
    id: 'lain',
    name: 'Pensyarah / Kumpulan Lain',
    role: 'Nyatakan nama penerima sendiri',
  },
];

export const ASSIGNMENT_META = {
  courseCode: 'SKU20282',
  topicLabel: 'Topik 1: Pengenalan Kepada Katering dan Industri Hospitaliti',
  title: 'Latihan Pembelajaran Kendiri (Mod Kecemasan / Banjir)',
  subtitle:
    'Lengkapkan maklumat diri, 25 soalan objektif aplikasi dan 2 soalan struktur pendek. Sistem akan menjana fail PDF jawapan anda secara automatik untuk dihantar terus kepada Pn. Norfazirah Kusin di Telegram.',
  classOptions: ['SKU20282-A', 'SKU20282-B', 'SKU20282-C', 'Pelajar Mengulang / Lain-lain'],
};

export const ASSIGNMENT_MCQS: AssignmentMcq[] = [
  {
    id: 'lat-1',
    topicTag: 'Asas Sektor & Bencana',
    question:
      'Semasa musim banjir, dapur Pusat Pemindahan Sementara (PPS) menyediakan 600 pek makanan panas setiap hari secara percuma kepada mangsa menggunakan peruntukan kerajaan. Kategori manakah paling tepat bagi operasi ini?',
    options: [
      'Katering Komersial kerana melibatkan pengeluaran makanan secara besar-besaran.',
      'Katering Sektor Awam (Kebajikan) kerana bermotifkan tanggungjawab sosial tanpa mengejar keuntungan.',
      'Katering Francais kerana menunya seragam untuk semua mangsa banjir.',
      'Makanan dan Riadah kerana makanan diedarkan di dewan serbaguna.',
    ],
    correctIndex: 1,
    explanation:
      'Operasi dapur PPS dan hospital kerajaan berada di bawah Katering Sektor Awam yang berfokus kepada kebajikan dan dibiayai dana kerajaan atau sumbangan, bukan keuntungan.',
  },
  {
    id: 'lat-2',
    topicTag: 'Asas Katering & Hospitaliti',
    question:
      'Apakah perbezaan fokus utama antara konsep Katering dengan Industri Hospitaliti yang lebih luas?',
    options: [
      'Katering hanya menyasarkan pelancong asing manakala hospitaliti hanya untuk penduduk tempatan.',
      'Katering berfokus kepada penyediaan makanan dan minuman, manakala hospitaliti merangkumi penginapan, pengangkutan dan pengalaman menyeluruh pelanggan.',
      'Katering bersifat percuma manakala hospitaliti sentiasa berbayar.',
      'Tiada perbezaan kerana kedua-duanya hanya beroperasi di hotel mewah sahaja.',
    ],
    correctIndex: 1,
    explanation:
      'Katering ialah subsektor penyediaan makanan dan minuman (seperti majlis perkahwinan), sedangkan hospitaliti ialah ekosistem luas merangkumi penginapan, layanan dan pengalaman tetamu.',
  },
  {
    id: 'lat-3',
    topicTag: 'Peranan Utama Hospitaliti',
    question:
      'Antara berikut, yang manakah merupakan tujuan utama perkhidmatan katering dan hospitaliti selain daripada menghidangkan makanan yang lazat?',
    options: [
      'Mengurangkan interaksi kakitangan dengan pelanggan.',
      'Mewujudkan pengalaman pelanggan yang memuaskan, selesa dan mendorong kunjungan semula.',
      'Menghadkan pilihan menu kepada satu jenis hidangan sahaja.',
      'Mengelakkan penggunaan standard kebersihan dalam dapur.',
    ],
    correctIndex: 1,
    explanation:
      'Industri hospitaliti menekankan pengalaman menyeluruh pelanggan merangkumi rasa makanan, layanan mesra, kebersihan dan keselesaan suasana.',
  },
  {
    id: 'lat-4',
    topicTag: 'Konteks Malaysia: Jamuan & Resort',
    question:
      'Seorang pengusaha menguruskan hidangan nasi minyak, lauk kenduri dan kuih tradisional untuk 1,200 tetamu majlis perkahwinan di dewan komuniti. Aktiviti ini dikelaskan sebagai:',
    options: [
      'Katering Sektor Awam kerana diadakan di dewan komuniti.',
      'Katering Kontrak Makanan kerana diadakan pada hujung minggu.',
      'Perkhidmatan katering acara (bankuet/majlis) di bawah sektor swasta.',
      'Makanan dan Riadah kerana melibatkan muzik kompang.',
    ],
    correctIndex: 2,
    explanation:
      'Penyediaan sajian untuk majlis perkahwinan, jamuan rasmi atau acara khas merupakan contoh klasik perkhidmatan katering acara komersial.',
  },
  {
    id: 'lat-5',
    topicTag: 'Penginapan & Hospitaliti',
    question:
      'Mengapakah hotel dan resort di Langkawi menggabungkan bilik penginapan, sarapan pagi dan makan malam tepi pantai dalam satu pakej percutian?',
    options: [
      'Untuk memenuhi keperluan asas penginapan serta meningkatkan kepuasan dan nilai pengalaman tetamu.',
      'Kerana undang-undang melarang tetamu makan di luar hotel.',
      'Supaya resort dikategorikan sebagai katering sektor awam.',
      'Untuk mengelakkan bayaran cukai pelancongan.',
    ],
    correctIndex: 0,
    explanation:
      'Dalam industri hospitaliti, makanan, minuman dan penginapan saling melengkapi bagi membina pengalaman bercuti yang lengkap dan memuaskan.',
  },
  {
    id: 'lat-6',
    topicTag: 'Katering Komersial',
    question:
      'Manakah antara premis berikut BUKAN contoh Katering Komersial yang terbuka kepada orang awam untuk tujuan keuntungan?',
    options: [
      'Restoran mewah di hotel bertaraf 5 bintang.',
      'Restoran mamak 24 jam di bandar utama.',
      'Dapur sajian pesakit di Hospital Kerajaan.',
      'Kafe hipster dan gerai warung tepi jalan.',
    ],
    correctIndex: 2,
    explanation:
      'Dapur hospital kerajaan ialah Katering Sektor Awam (kebajikan tanpa motif untung), manakala restoran mewah, mamak, kafe dan warung ialah Katering Komersial.',
  },
  {
    id: 'lat-7',
    topicTag: 'Katering Komersial: Segmen Pasaran',
    question:
      'Mengapakah Katering Komersial di Malaysia merangkumi spektrum harga daripada warung ekonomi hingga restoran fine dining di hotel 5 bintang?',
    options: [
      'Kerana semua peniaga komersial wajib menetapkan harga sama rata.',
      'Kerana sektor swasta menyasarkan kepelbagaian segmen pelanggan dengan tahap kuasa beli berbeza bagi memaksimumkan keuntungan.',
      'Kerana warung mendapat subsidi bahan mentah daripada Kementerian Kesihatan.',
      'Kerana hotel mewah tidak dibenarkan menjual makanan tempatan.',
    ],
    correctIndex: 1,
    explanation:
      'Katering komersial bersifat fleksibel mengikut segmen sasaran dan kemampuan pelanggan — daripada bajet harian hingga pengalaman mewah.',
  },
  {
    id: 'lat-8',
    topicTag: 'Katering Industri Pelancongan',
    question:
      'Mengapakah operasi sajian penerbangan seperti Brahim’s Food Services memerlukan kawalan suhu dan keselamatan makanan yang jauh lebih ketat berbanding gerai biasa?',
    options: [
      'Kerana penumpang kapal terbang hanya makan makanan sejuk beku.',
      'Kerana makanan dimasak lebih awal, disimpan sejuk, diangkut ke pesawat dan dipanaskan semula dalam ruang kabin bertekanan tinggi.',
      'Kerana syarikat penerbangan tidak mempunyai tukang masak profesional.',
      'Kerana makanan di udara dijual pada harga bersubsidi kerajaan.',
    ],
    correctIndex: 1,
    explanation:
      'Katering udara melalui proses masak-sejuk-angkut-panas semula (cook-chill & retherm) dalam persekitaran bertekanan, menjadikan pematuhan HACCP & keselamatan makanan amat kritikal.',
  },
  {
    id: 'lat-9',
    topicTag: 'Katering Pengangkutan Darat',
    question:
      'Apakah contoh perkhidmatan katering dalam segmen pengangkutan darat jarak jauh di Malaysia?',
    options: [
      'Kantin sekolah rendah kerajaan.',
      'Kafe di dalam koc tren Keretapi Tanah Melayu (KTM ETS) dan hentian Rehat & Rawat (R&R) lebuh raya.',
      'Dewan makan asrama pelajar kolej.',
      'Kiosk popcorn di dalam panggung wayang.',
    ],
    correctIndex: 1,
    explanation:
      'Koc kafe KTM ETS serta gerai/restoran di R&R lebuh raya melayani keperluan pengembara dan pelancong di laluan darat.',
  },
  {
    id: 'lat-10',
    topicTag: 'Katering Pelancongan Maritim',
    question:
      'Apakah cabaran utama dapur (galley) di atas kapal persiaran mewah berbanding restoran di darat?',
    options: [
      'Tiada cabaran kerana kapal tidak bergerak jauh.',
      'Ruang dapur terhad, bekalan bahan mentah perlu dirancang lebih awal sebelum belayar dan perlu menampung ribuan hidangan pelbagai waktu.',
      'Semua makanan hanya dimasak selepas kapal berlabuh.',
      'Penumpang tidak dibenarkan memesan menu sarapan.',
    ],
    correctIndex: 1,
    explanation:
      'Dapur kapal persiaran memerlukan pengurusan inventori, ruang penyimpanan dan keselamatan makanan yang amat cekap kerana beroperasi berhari-hari di laut.',
  },
  {
    id: 'lat-11',
    topicTag: 'Katering Sektor Awam: Hospital',
    question:
      'Dalam pengurusan makanan pesakit di hospital kerajaan, apakah faktor paling utama selain rasa makanan?',
    options: [
      'Keperluan diet klinikal pesakit (seperti rendah garam atau rendah gula) serta tahap kebersihan yang ketat.',
      'Margin keuntungan bersih setiap hidangan.',
      'Pengiklanan jenama di media sosial.',
      'Saiz hidangan buffet terbuka untuk orang luar.',
    ],
    correctIndex: 0,
    explanation:
      'Sajian hospital kerajaan mesti mematuhi preskripsi diet pemakanan klinikal bagi membantu pemulihan pesakit di bawah piawaian keselamatan makanan tertinggi.',
  },
  {
    id: 'lat-12',
    topicTag: 'Katering Sektor Awam: RMT',
    question:
      'Rancangan Makanan Tambahan (RMT) di sekolah rendah kerajaan bertujuan untuk:',
    options: [
      'Menjana pendapatan tambahan kepada syarikat francais antarabangsa.',
      'Membekalkan makanan berkhasiat secara percuma kepada murid daripada keluarga berpendapatan rendah bagi menyokong tumbesaran dan tumpuan belajar.',
      'Menjual makanan ringan kepada murid pada waktu rehat.',
      'Menggantikan peranan kafeteria hotel semasa cuti sekolah.',
    ],
    correctIndex: 1,
    explanation:
      'RMT ialah program kebajikan sektor awam yang dibiayai kerajaan bagi memastikan murid berkeperluan mendapat nutrisi seimbang di sekolah.',
  },
  {
    id: 'lat-13',
    topicTag: 'Sektor Awam: Keselamatan & Kebajikan',
    question:
      'Antara institusi berikut, manakah yang turut menggunakan sistem Katering Sektor Awam untuk kebajikan penghuni atau anggotanya?',
    options: [
      'Kem tentera, pusat pemulihan/penjara dan rumah kebajikan warga emas kerajaan.',
      'Restoran makanan segera di pusat beli-belah.',
      'Kafeteria taman tema air komersial.',
      'Gerai jualan makanan di konsert hiburan.',
    ],
    correctIndex: 0,
    explanation:
      'Institusi kerajaan seperti kem tentera, penjara dan rumah kebajikan bergantung kepada peruntukan awam untuk menyediakan sajian harian berkhasiat.',
  },
  {
    id: 'lat-14',
    topicTag: 'Makanan dan Riadah',
    question:
      'Mengapakah kiosk makanan di taman tema seperti Sunway Lagoon atau panggung wayang GSC mengutamakan menu ringkas seperti popcorn, nachos dan minuman sejuk?',
    options: [
      'Kerana pengunjung hanya berada di premis secara singkat dan memerlukan servis pantas serta mudah dimakan sambil berhibur.',
      'Kerana mereka tidak mempunyai bekalan elektrik untuk memasak.',
      'Kerana menu tersebut ditetapkan oleh pekeliling perbendaharaan kerajaan.',
      'Kerana pelanggan tidak dibenarkan duduk di kawasan taman tema.',
    ],
    correctIndex: 0,
    explanation:
      'Kategori Makanan dan Riadah menekankan kepantasan penyediaan, mudah dibawa dan menyokong suasana hiburan pengunjung tanpa mengganggu masa aktiviti.',
  },
  {
    id: 'lat-15',
    topicTag: 'Makanan dan Riadah: Lokasi',
    question:
      'Berikut merupakan lokasi utama operasi bagi kategori Makanan dan Riadah KECUALI:',
    options: [
      'Stadium sukan semasa perlawanan bola sepak.',
      'Taman tema keluarga dan kompleks pawagam.',
      'Wad rawatan rapi (ICU) hospital kerajaan.',
      'Pusat boling dan taman rekreasi berbayar.',
    ],
    correctIndex: 2,
    explanation:
      'Wad hospital kerajaan berada di bawah Katering Sektor Awam (kebajikan & diet klinikal), bukannya Makanan dan Riadah.',
  },
  {
    id: 'lat-16',
    topicTag: 'Kontrak Makanan: Industri',
    question:
      'Sebuah syarikat katering menandatangani perjanjian selama 3 tahun untuk menguruskan kafeteria kakitangan di kilang elektronik Bayan Lepas dengan menu harian bergilir. Ini ialah contoh:',
    options: [
      'Perkhidmatan Kontrak Makanan (Industri)',
      'Makanan dan Riadah',
      'Katering Komersial Hotel Mewah',
      'Katering Pengangkutan Darat',
    ],
    correctIndex: 0,
    explanation:
      'Pengurusan kantin kilang secara berterusan mengikut perjanjian organisasi ialah ciri utama Perkhidmatan Kontrak Makanan sektor industri.',
  },
  {
    id: 'lat-17',
    topicTag: 'Kontrak Makanan: Korporat & Institusi',
    question:
      'Apakah kelebihan utama organisasi seperti Menara Berkembar Petronas atau universiti awam melantik kontraktor makanan berbanding menguruskan dapur sendiri?',
    options: [
      'Organisasi dapat menumpukan operasi teras masing-masing sementara pakar katering menguruskan kos, bekalan dan kualiti sajian.',
      'Kontraktor makanan tidak perlu mematuhi piawaian kebersihan tempatan.',
      'Makanan tidak perlu disediakan setiap hari.',
      'Pekerja tidak dibenarkan membawa bekalan dari rumah.',
    ],
    correctIndex: 0,
    explanation:
      'Penyumberan luar (outsourcing) kepada syarikat kontrak makanan membolehkan organisasi menikmati pengurusan dapur profesional, kawalan kos dan menu terancang.',
  },
  {
    id: 'lat-18',
    topicTag: 'Kontrak Makanan: Dewan Makan Asrama',
    question:
      'Dalam kontrak dewan makan asrama penuh seperti MRSM atau universiti, apakah aspek yang paling dipantau oleh pihak pentadbir institusi?',
    options: [
      'Pematuhan jadual menu harian, saiz hidangan mencukupi, status Halal dan kebersihan dapur secara konsisten.',
      'Jumlah keuntungan peribadi pemilik restoran mewah.',
      'Hiasan lampu neon untuk tarik pelancong luar negara.',
      'Jualan minuman berkarbonat secara eksklusif.',
    ],
    correctIndex: 0,
    explanation:
      'Kontrak makanan institusi pendidikan mengikat kontraktor kepada menu seimbang bergilir, kuantiti tepat mengikut bilangan pelajar serta piawaian kebersihan dan Halal.',
  },
  {
    id: 'lat-19',
    topicTag: 'Francais & Penyesuaian Menu',
    question:
      'McDonald’s Malaysia memperkenalkan Nasi Lemak McD manakala KFC mempunyai ayam goreng pelbagai perisa tempatan. Strategi ini membuktikan bahawa dalam sistem francais:',
    options: [
      'Pemegang francais bebas menukar logo dan warna jenama sesuka hati.',
      'Yuran francais dikecualikan jika menu tempatan dijual lebih mahal.',
      'SOP teras dan identiti jenama kekal seragam, tetapi menu boleh diadaptasi mengikut selera tempatan.',
      'Francais tergolong dalam Katering Sektor Awam kerana menepati cita rasa rakyat.',
    ],
    correctIndex: 2,
    explanation:
      'Francais mengekalkan piawaian operasi, kualiti dan jenama global yang seragam sambil melakukan adaptasi menu mengikut budaya dan selera pelanggan tempatan.',
  },
  {
    id: 'lat-20',
    topicTag: 'Francais Tempatan Malaysia',
    question:
      'Manakah antara pasangan berikut merupakan jenama francais makanan atau minuman asal Malaysia yang berjaya berkembang ke peringkat antarabangsa?',
    options: [
      'Marrybrown dan Tealive',
      'Kantin Kilang Bayan Lepas dan RMT',
      'Dewan Makan MRSM dan KTM ETS',
      'Dapur Hospital Putrajaya dan PPS',
    ],
    correctIndex: 0,
    explanation:
      'Marrybrown dan Tealive ialah contoh kebanggaan francais tempatan Malaysia yang menggunakan sistem jenama seragam dan berjaya menembusi pasaran luar negara.',
  },
  {
    id: 'lat-21',
    topicTag: 'Struktur: Matlamat Utama',
    question:
      'Jika dibandingkan pada neraca struktur industri, apakah matlamat teras yang membezakan Sektor Awam dengan Sektor Swasta?',
    options: [
      'Sektor Awam mengejar keuntungan maksimum, Sektor Swasta mengejar kebajikan sosial.',
      'Sektor Awam mengutamakan kebajikan (welfare) dan tanggungjawab sosial, manakala Sektor Swasta memfokuskan keuntungan (profit) dan kelangsungan perniagaan.',
      'Kedua-dua sektor mempunyai matlamat keuntungan yang sama.',
      'Kedua-dua sektor bergantung kepada geran kerajaan sepenuhnya.',
    ],
    correctIndex: 1,
    explanation:
      'Perbezaan teras paling ketara ialah Welfare (Kebajikan) bagi Sektor Awam berbanding Profit (Keuntungan) bagi Sektor Swasta.',
  },
  {
    id: 'lat-22',
    topicTag: 'Struktur: Sumber Pembiayaan',
    question:
      'Dari manakah sumber pembiayaan utama operasi Katering Sektor Awam berbanding Katering Sektor Swasta?',
    options: [
      'Sektor Awam menggunakan modal persendirian dan pinjaman bank; Sektor Swasta menggunakan cukai rakyat.',
      'Sektor Awam dibiayai dana kerajaan, bajet kementerian atau sumbangan; Sektor Swasta dibiayai modal pelabur dan hasil jualan pelanggan.',
      'Kedua-duanya dibiayai oleh yuran francais semata-mata.',
      'Sektor Awam tidak memerlukan peruntukan kewangan langsung.',
    ],
    correctIndex: 1,
    explanation:
      'Sektor awam beroperasi menggunakan dana awam/subsidi kerajaan manakala sektor swasta menjana modal daripada jualan produk dan pelaburan perniagaan.',
  },
  {
    id: 'lat-23',
    topicTag: 'Struktur: Penentuan Harga',
    question:
      'Pernyataan manakah BENAR mengenai perbezaan penentuan harga antara Katering Sektor Awam dengan Katering Sektor Swasta?',
    options: [
      'Sektor awam menentukan harga mengikut permintaan pasaran mewah manakala swasta ditetapkan melalui pekeliling.',
      'Sektor awam menumpukan harga rendah/percuma melalui subsidi manakala sektor swasta menentukan harga mengikut kos, margin untung dan pasaran.',
      'Kedua-dua sektor tidak perlu mengawal kos bahan mentah.',
      'Sektor swasta dilarang mengumpul keuntungan melebihi 5 peratus.',
    ],
    correctIndex: 1,
    explanation:
      'Sektor awam menumpukan kebajikan dengan harga rendah atau percuma hasil subsidi; sektor swasta menentukan harga mengikut kos pengeluaran, strategi pasaran dan sasaran keuntungan.',
  },
  {
    id: 'lat-24',
    topicTag: 'Struktur: Pengurusan & Pasaran',
    question:
      'Mengapakah operasi Sektor Swasta biasanya lebih pantas mengubah menu dan promosi berbanding Sektor Awam?',
    options: [
      'Kerana Sektor Swasta bersaing secara terbuka untuk menarik pelanggan dan mengikut trend pasaran semasa.',
      'Kerana Sektor Swasta tidak perlu melatih pekerja dapur.',
      'Kerana Sektor Awam hanya beroperasi satu hari dalam seminggu.',
      'Kerana Sektor Swasta tidak perlu menjaga keselamatan makanan.',
    ],
    correctIndex: 0,
    explanation:
      'Tekanan persaingan pasaran bebas mendorong sektor swasta berinovasi cepat dalam menu, pemasaran dan pengalaman pelanggan, manakala sektor awam terikat kepada bajet dan garis panduan tetap.',
  },
  {
    id: 'lat-25',
    topicTag: 'Rumusan Ekosistem & Kerjaya',
    question:
      'Sebagai graduan atau petugas operasi dapur (SKU20282), bagaimanakah gabungan pengetahuan sektor Awam dan Swasta membantu kerjaya anda?',
    options: [
      'Hanya berguna jika bekerja di gerai tepi jalan sahaja.',
      'Membuka peluang kerjaya merentasi hotel/restoran komersial, katering penerbangan/acara, pengurus kontrak kilang serta pegawai dietetik/sajian institusi awam.',
      'Menghalang pekerja daripada bertukar ke bidang pengurusan francais.',
      'Mengurangkan keperluan memahami kawalan kos dan keselamatan makanan.',
    ],
    correctIndex: 1,
    explanation:
      'Penguasaan ekosistem katering memberi fleksibiliti kerjaya luas meliputi hotel, penerbangan, francais, kontrak organisasi serta sektor kebajikan awam.',
  },
];

export const ASSIGNMENT_STRUCTURED: AssignmentStructuredPrompt[] = [
  {
    id: 'str-1',
    title: 'Soalan Struktur 1: Peranan Sektor Awam vs. Swasta',
    prompt:
      'Semasa berlaku bencana banjir, bezakan SATU operasi katering Sektor Swasta (contoh: restoran/hotel) dengan SATU operasi Sektor Awam (contoh: dapur hospital/PPS) dari segi matlamat utama dan sumber pembiayaan.',
    hint: 'Contoh kerangka jawapan: Sektor swasta mengejar keuntungan hasil jualan pelanggan, manakala sektor awam mengutamakan kebajikan mangsa/pesakit melalui bajet kerajaan atau sumbangan.',
    minLength: 15,
  },
  {
    id: 'str-2',
    title: 'Soalan Struktur 2: Strategi Operasi Francais',
    prompt:
      'Pilih SATU jenama francais makanan yang anda kenali di Malaysia (contoh: Marrybrown, Tealive atau McDonald’s) dan jelaskan mengapa penyeragaman SOP serta adaptasi menu tempatan penting untuk mengekalkan pelanggan.',
    hint: 'Terangkan kualiti makanan sentiasa konsisten di setiap cawangan (SOP) + menu sesuai dengan cita rasa & halal rakyat Malaysia.',
    minLength: 15,
  },
];

export const TOPIK2_ASSIGNMENT_MCQS: AssignmentMcq[] = [
  {
    id: 't2-lat-1',
    topicTag: '2.1 Awal Makan Di Luar (1700 S.M.)',
    question:
      'Berdasarkan sejarah perkhidmatan makanan, kewujudan "Taverns Purba" sekitar tahun 1700 S.M. menandakan:',
    options: [
      'Permulaan sistem restoran makanan segera pandu-lalu.',
      'Titik permulaan budaya makan di luar rumah untuk pengembara dan pedagang.',
      'Penubuhan sekolah masakan tinggi Perancis pertama.',
      'Pengenalan sistem Brigade de Cuisine di istana Rom.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-2',
    topicTag: '2.1 Mesir Purba (512 S.M.)',
    question:
      'Apakah ciri utama hidangan makanan di luar rumah yang direkodkan pada zaman Mesir Purba sekitar 512 S.M.?',
    options: [
      'Menu terhad yang berfokus kepada bijirin dan burung liar.',
      'Menu dwibahasa Perancis-Inggeris yang dicetak di atas kertas.',
      'Sajian lima jenis sos ibu yang dihidang di atas dulang perak.',
      'Penggunaan periuk tekanan industri untuk menggoreng ayam.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-3',
    topicTag: '2.1 Rom Purba (Herculaneum, 70 M)',
    question:
      'Penemuan arkeologi di Herculaneum (70 Masihi) membuktikan penduduk Rom membeli makanan panas segera di bar snek yang dikenali sebagai:',
    options: [
      'Haute Cuisine',
      'Thermopolium',
      'Charlotte Russe',
      'Chez Panisse',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-4',
    topicTag: '2.1 Herculaneum: Item Jualan',
    question:
      'Antara sajian yang dijual di kaunter batu bar snek Rom Purba (thermopolium) termasuklah:',
    options: [
      'Roti, keju dan wain berempah.',
      'Burger dua lapis daging dan kentang goreng.',
      'Piza kayu api gabungan perisa Asia.',
      'Sup krim berkrim yang dipekatkan dengan tepung jagung.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-5',
    topicTag: '2.1 Paris 1765: Boulanger',
    question:
      'Mengapakah kedai Monsieur Boulanger di Paris pada tahun 1765 dianggap penting dalam sejarah perkhidmatan makanan moden?',
    options: [
      'Beliau mengharamkan jualan semua jenis roti di Paris.',
      'Beliau menjual sup pemulih tenaga ("restorantes") dan memenangi kes memecahkan monopoli persatuan hotel, lalu melahirkan istilah "restoran".',
      'Beliau membina hotel pencakar langit pertama di Amerika Syarikat.',
      'Beliau mencipta sistem francais restoran santai keluarga.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-6',
    topicTag: '2.1 Awal Industri AS (1634)',
    question:
      'Premis manakah yang menandakan titik permulaan rasmi industri perkhidmatan makanan di Amerika Syarikat pada tahun 1634?',
    options: [
      'Coles Ordinary di Boston.',
      'Spago di California.',
      'Restoran Big Boy di Glendale.',
      'Steak & Ale di Texas.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-7',
    topicTag: '2.1 Delmonico’s (New York, 1827/1832)',
    question:
      'Apakah pembaharuan yang dipelopori oleh Lorenzo Delmonico di restoran Delmonico’s, New York?',
    options: [
      'Menghidangkan makanan hanya melalui tingkap pandu-lalu.',
      'Memperkenalkan menu bercetak dwibahasa serta membawa la grande cuisine kepada orang awam.',
      'Menolak semua pekerja terlatih dan menggunakan layan diri sepenuhnya.',
      'Hanya menjual sup herba tanpa hidangan utama.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-8',
    topicTag: '2.1 Era Makanan Segera (Abad ke-20)',
    question:
      'Apakah faktor sosial dan ekonomi selepas Perang Dunia Kedua yang melonjakkan industri makanan segera di abad ke-20?',
    options: [
      'Larangan penggunaan kereta persendirian di bandar utama.',
      'Kebergantungan masyarakat pada lebuh raya moden dan kenderaan yang mencipta permintaan servis pantas dan berpatutan.',
      'Penutupan semua pasar tani tempatan di Eropah.',
      'Peningkatan minat terhadap jamuan istana bangsawan berbilang jam.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-9',
    topicTag: '2.2 Catherine de’ Medici (1533)',
    question:
      'Apakah sumbangan bahan dan budaya oleh Catherine de’ Medici apabila berpindah dari Florence ke Perancis pada tahun 1533?',
    options: [
      'Membawa cef Itali, teknik baharu serta bahan seperti brokoli, bayam, articok dan minyak zaitun.',
      'Memperkenalkan resipi ayam goreng periuk tekanan berempah.',
      'Menubuhkan rancangan televisyen masakan mingguan.',
      'Mengharamkan penggunaan garpu di meja makan diraja.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-10',
    topicTag: '2.2 Haute Cuisine Klasik',
    question:
      'Apakah ciri utama gaya masakan Haute Cuisine yang berkembang di Perancis pada abad ke-18 dan awal ke-19?',
    options: [
      'Masakan ringkas berharga murah untuk pekerja lebuh raya.',
      'Hidangan mewah, kompleks, menggunakan masa panjang dan bergantung kepada sos pekat berasaskan roux.',
      'Sajian mentah tanpa sos dan tanpa proses memasak.',
      'Makanan rendah kalori yang dimasak dalam masa kurang daripada tiga minit.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-11',
    topicTag: '2.2 Escoffier & Dapur Komersial',
    question:
      'Karya apakah yang diterbitkan oleh Georges Auguste Escoffier pada tahun 1903 sebagai rujukan asas dapur profesional moden?',
    options: [
      'Le Cuisinier François',
      'Mastering the Art of French Cooking',
      'Le Guide Culinaire',
      'The Joy of Thermopolium',
    ],
    correctIndex: 2,
    explanation: '',
  },
  {
    id: 't2-lat-12',
    topicTag: '2.2 Sistem Brigade de Cuisine',
    question:
      'Dalam sistem Brigade Escoffier, stesen manakah yang bertanggungjawab menyediakan hidangan sejuk, salad dan pembuka selera?',
    options: [
      'Saucier',
      'Pâtissier',
      'Garde Manger',
      'Rôtisseur',
    ],
    correctIndex: 2,
    explanation: '',
  },
  {
    id: 't2-lat-13',
    topicTag: '2.2 Meja Passe & Aboyeur',
    question:
      'Mengapakah Meja Passe dan peranan Aboyeur (Executive/Sous Chef) amat kritikal dalam dapur Brigade Escoffier?',
    options: [
      'Untuk memastikan pesanan dipanggil teratur serta kualiti, suhu dan persembahan pinggan disemak sebelum ke meja tetamu.',
      'Untuk mencuci periuk dan kuali selepas restoran ditutup.',
      'Untuk mencetak risalah iklan di tepi jalan raya.',
      'Untuk menggantikan peranan pelayan di kaunter bayaran.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-14',
    topicTag: '2.2 Kebangkitan Nouvelle Cuisine',
    question:
      'Apakah sebab utama sekumpulan cef muda memulakan gerakan Nouvelle Cuisine pada pertengahan abad ke-20?',
    options: [
      'Mereka mahu mengembalikan ukiran sayuran berat dan sos roux yang lebih pekat.',
      'Mereka membantah hidangan klasik yang terlalu berat dan mahukan masakan lebih ringan, segar serta rendah kalori.',
      'Mereka mahu menutup semua restoran awam dan kembali memasak untuk istana sahaja.',
      'Mereka menentang penggunaan bahan mentah tempatan yang segar.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-15',
    topicTag: '2.3 François Pierre de La Varenne',
    question:
      'Bagaimanakah François Pierre de La Varenne (1651) mengubah falsafah sos dalam bukunya Le Cuisinier François?',
    options: [
      'Menambah lebih banyak rempah tebal bagi menutup bau daging.',
      'Menolak "masking sauces" dan menonjolkan rasa asli bahan melalui jus daging (au jus) serta sos duxelles.',
      'Menggantikan semua dapur gas dengan ketuhar gelombang mikro.',
      'Memperkenalkan burger tiga lapis roti dengan dua keping daging.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-16',
    topicTag: '2.3 Antoine Carême',
    question:
      'Antara sumbangan terkenal Marie-Antoine Carême dalam sejarah kulinari ialah:',
    options: [
      'Menganggap makanan sebagai seni bina jamuan diraja serta mencipta manisan klasik Charlotte Russe.',
      'Mengasaskan restoran farm-to-table Chez Panisse pada tahun 1971.',
      'Menguruskan peluasan francais McDonald’s ke seluruh dunia.',
      'Memperkenalkan program Rancangan Makanan Tambahan di sekolah.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-17',
    topicTag: '2.3 Julia Child',
    question:
      'Apakah impak terbesar Julia Child dalam sejarah masakan abad ke-20 pada era 1960-an?',
    options: [
      'Mencipta periuk tekanan komersial untuk menggoreng ayam.',
      'Mempopularkan teknik masakan Perancis di Amerika Syarikat melalui rancangan TV dan buku masakan.',
      'Memecahkan monopoli persatuan hotel di Paris pada tahun 1765.',
      'Membina rangkaian bar snek thermopolium di Rom.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-18',
    topicTag: '2.3 Alice Waters (1971)',
    question:
      'Konsep "farm-to-table" yang dipelopori oleh Alice Waters di restoran Chez Panisse menekankan penggunaan bahan mentah yang:',
    options: [
      'Sejuk beku dari luar negara dan tahan selama dua tahun.',
      'Segar, organik, bermusim dan dibekalkan oleh petani tempatan.',
      'Diproses di kilang dengan bahan pengawet sintetik.',
      'Dimasak selama lapan jam di dalam sos mentega dan tepung.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-19',
    topicTag: '2.3 Wolfgang Puck',
    question:
      'Cef selebriti manakah yang terkenal sebagai perintis masakan Fusion (gabungan teknik Perancis dan perisa Asia) melalui restoran Spago dan Chinois?',
    options: [
      'Lorenzo Delmonico',
      'Wolfgang Puck',
      'Antoine Carême',
      'Bob Wian',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-20',
    topicTag: '2.3 Ray Kroc & Sistem Kilang',
    question:
      'Bagaimanakah Ray Kroc merevolusikan operasi dapur restoran McDonald’s di peringkat global?',
    options: [
      'Menggunakan sistem kilang berdisiplin dengan SOP pantas, bersih dan kualiti seragam di setiap cawangan.',
      'Mengupah pelukis seni bina untuk mengukir buah tembikai di setiap meja.',
      'Mengharuskan setiap pelanggan menunggu dua jam untuk sup restorantes.',
      'Mengubah menu setiap hari mengikut hasil buruan liar.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-21',
    topicTag: '2.3 Harland Sanders & Bob Wian',
    question:
      'Apakah inovasi masing-masing yang diperkenalkan oleh Harland Sanders (KFC) dan Bob Wian (Big Boy, 1937)?',
    options: [
      'Sanders: ayam goreng periuk tekanan komersial; Bob Wian: double-pattied hamburger.',
      'Sanders: menu dwibahasa New York; Bob Wian: sup pemulih tenaga Paris.',
      'Sanders: sos mother sauce Perancis; Bob Wian: farm-to-table organik.',
      'Sanders: makanan fusion Asia; Bob Wian: manisan Charlotte Russe.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-22',
    topicTag: '2.3 Norman Brinker (Chili’s)',
    question:
      'Mengapakah Norman Brinker digelar sebagai "Bapa Casual Dining" dalam sejarah restoran moden?',
    options: [
      'Kerana beliau membangunkan konsep makan santai berharga sederhana (seperti Chili’s) antara restoran segera dan fine dining serta membimbing pengasas rantaian lain.',
      'Kerana beliau mencipta topi toque tinggi untuk tukang masak istana Perancis.',
      'Kerana beliau menggali tapak arkeologi Herculaneum di Itali.',
      'Kerana beliau menulis Le Guide Culinaire bersama Escoffier.',
    ],
    correctIndex: 0,
    explanation: '',
  },
  {
    id: 't2-lat-23',
    topicTag: '2.4 Carême vs Escoffier',
    question:
      'Perbezaan paling tepat antara Masakan Klasik (Carême) dengan Masakan Abad Ke-20 (Escoffier) ialah:',
    options: [
      'Carême menumpukan kecekapan saintifik restoran awam; Escoffier menumpukan ukiran istana.',
      'Carême memfokuskan kemewahan visual diraja sebagai seni bina, manakala Escoffier memfokuskan keteraturan operasi komersial dan 5 Sos Ibu standard.',
      'Kedua-duanya menolak penulisan buku masakan untuk cef.',
      'Escoffier hanya bekerja untuk bar snek jalanan di Rom.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-24',
    topicTag: '2.4 Haute vs Nouvelle: Teknik Sos & Masa',
    question:
      'Dalam perbandingan Haute Cuisine dengan Nouvelle Cuisine, apakah perbezaan teknik memasak dan pemekatan sosnya?',
    options: [
      'Haute Cuisine menggunakan masa masak singkat dan puri; Nouvelle Cuisine menggunakan roux dan masa panjang.',
      'Haute Cuisine menggunakan masa masak panjang dan sos roux, manakala Nouvelle Cuisine memendekkan masa memasak dan menggantikan roux dengan reneh (reduction) atau puri semula jadi.',
      'Kedua-dua gaya mewajibkan penggunaan tepung mentega dalam setiap hidangan.',
      'Nouvelle Cuisine menolak sayur-sayuran segar dalam persembahan pinggan.',
    ],
    correctIndex: 1,
    explanation: '',
  },
  {
    id: 't2-lat-25',
    topicTag: '2.4 Aplikasi Pelajar Dapur Moden',
    question:
      'Sebagai pelajar operasi dapur (SKU20282), bagaimanakah warisan sejarah dapur dari Escoffier hingga Nouvelle Cuisine diaplikasikan di dapur komersial hari ini?',
    options: [
      'Struktur organisasi stesen Brigade (Escoffier) digabungkan dengan teknik memasak singkat, bersih dan sos ringan segar (Nouvelle Cuisine) serta SOP konsisten.',
      'Pelajar hanya perlu menghafal tahun tanpa memahami pembahagian tugas stesen.',
      'Dapur moden hari ini tidak lagi memerlukan Executive Chef atau Garde Manger.',
      'Semua restoran hotel moden dilarang menggunakan bahan tempatan yang bermusim.',
    ],
    correctIndex: 0,
    explanation: '',
  },
];

export const TOPIK2_ASSIGNMENT_STRUCTURED: AssignmentStructuredPrompt[] = [
  {
    id: 't2-str-1',
    title: 'Soalan Struktur 1: Perbezaan Masakan Klasik (Carême) vs. Abad Ke-20 (Escoffier)',
    prompt:
      'Bandingkan falsafah dan cara pengurusan dapur antara era Antoine Carême dengan era Georges Auguste Escoffier daripada aspek sasaran pelanggan, pembahagian kerja dapur (Brigade) dan penyeragaman resipi/sos.',
    hint: 'Terangkan peralihan daripada jamuan bangsawan/seni bina makanan (Carême) kepada restoran awam/hotel, sistem stesen Brigade de Cuisine dan Le Guide Culinaire 1903 (Escoffier).',
    minLength: 15,
  },
  {
    id: 't2-str-2',
    title: 'Soalan Struktur 2: Anjakan Nouvelle Cuisine & Pengaruh Tokoh Moden',
    prompt:
      'Jelaskan DUA perubahan teknik memasak dalam gerakan Nouvelle Cuisine berbanding Haute Cuisine (contoh: masa memasak dan pengganti sos roux), serta nyatakan sumbangan SATU tokoh moden (seperti Alice Waters, Wolfgang Puck atau Ray Kroc).',
    hint: 'Nyatakan masa memasak dipendekkan bagi mengekalkan kesegaran & teknik reneh/puri menggantikan roux, diikuti contoh sumbangan farm-to-table, fusion atau sistem SOP francais.',
    minLength: 15,
  },
];

export interface TopicAssignmentConfig {
  topicId: TopicId;
  topicShortLabel: string;
  topicLabel: string;
  subtitle: string;
  mcqs: AssignmentMcq[];
  structured: AssignmentStructuredPrompt[];
}

export const ASSIGNMENT_TOPICS: Record<TopicId, TopicAssignmentConfig> = {
  'topik-1': {
    topicId: 'topik-1',
    topicShortLabel: 'Topik 1: Katering & Hospitaliti',
    topicLabel: ASSIGNMENT_META.topicLabel,
    subtitle: ASSIGNMENT_META.subtitle,
    mcqs: ASSIGNMENT_MCQS,
    structured: ASSIGNMENT_STRUCTURED,
  },
  'topik-2': {
    topicId: 'topik-2',
    topicShortLabel: 'Topik 2: Sejarah Dapur Moden',
    topicLabel: 'Topik 2: Sejarah Dapur Moden',
    subtitle:
      'Lengkapkan maklumat diri, 25 soalan objektif Sejarah Dapur Moden (2.1–2.4 & 13 tokoh) serta 2 soalan struktur pendek. Sistem akan menjana PDF jawapan anda secara automatik untuk dihantar terus kepada Pn. Norfazirah Kusin di Telegram.',
    mcqs: TOPIK2_ASSIGNMENT_MCQS,
    structured: TOPIK2_ASSIGNMENT_STRUCTURED,
  },
};

export interface StudyProgressSnapshot {
  completedModulesCount: number;
  totalModules: number;
  explored3DCount: number;
  total3DParts: number;
  exploredMindMapCount: number;
  totalMindMap: number;
  completedActivitiesCount: number;
  mcqBestScore: number | null;
  mcqTotal: number;
  matchingBestScore: number | null;
  matchingTotal: number;
}

export interface AssignmentSubmissionPayload {
  topicId?: TopicId;
  studentName: string;
  matricId: string;
  classGroup: string;
  attendanceStatus: 'kendiri-banjir' | 'kendiri-biasa';
  floodNote?: string;
  objectiveAnswers: Record<string, number>;
  structuredAnswers: Record<string, string>;
  studyProgress: StudyProgressSnapshot;
}

export interface ValidatedSubmissionResult {
  valid: boolean;
  error?: string;
  topicId: TopicId;
  topicLabel: string;
  recipientName: string;
  studentName: string;
  matricId: string;
  classGroup: string;
  statusLabel: string;
  floodNote: string;
  totalQuestions: number;
  submittedAt: string;
  reportText: string;
  telegramSummaryText: string;
  chosenAnswers: { id: string; pickedIndex: number }[];
  structuredAnswersList: { title: string; answer: string }[];
  studyProgress: StudyProgressSnapshot;
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r/g, '').trim().slice(0, maxLen);
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function makeEmptyValidation(error: string, topicId: TopicId = 'topik-1'): ValidatedSubmissionResult {
  const cfg = ASSIGNMENT_TOPICS[topicId];
  return {
    valid: false,
    error,
    topicId,
    topicLabel: cfg.topicLabel,
    recipientName: 'Pn. Norfazirah Kusin',
    studentName: '',
    matricId: '',
    classGroup: '',
    statusLabel: '',
    floodNote: '',
    totalQuestions: cfg.mcqs.length,
    submittedAt: '',
    reportText: '',
    telegramSummaryText: '',
    chosenAnswers: [],
    structuredAnswersList: [],
    studyProgress: {
      completedModulesCount: 0,
      totalModules: 8,
      explored3DCount: 0,
      total3DParts: topicId === 'topik-2' ? 8 : 12,
      exploredMindMapCount: 0,
      totalMindMap: 9,
      completedActivitiesCount: 0,
      mcqBestScore: null,
      mcqTotal: 10,
      matchingBestScore: null,
      matchingTotal: 6,
    },
  };
}

export function validateAndFormatAssignment(body: unknown): ValidatedSubmissionResult {
  if (!body || typeof body !== 'object') {
    return makeEmptyValidation('Format data penghantaran tidak sah.');
  }

  const raw = body as Record<string, unknown>;
  const topicId: TopicId = raw.topicId === 'topik-2' ? 'topik-2' : 'topik-1';
  const topicCfg = ASSIGNMENT_TOPICS[topicId];

  const recipientName = cleanSingleLine(raw.recipientName, 100) || 'Pn. Norfazirah Kusin';
  const studentName = cleanSingleLine(raw.studentName, 100);
  const matricId = cleanSingleLine(raw.matricId, 40);
  const classGroup = cleanSingleLine(raw.classGroup, 40);
  const attendanceStatus =
    raw.attendanceStatus === 'kendiri-biasa' ? 'kendiri-biasa' : 'kendiri-banjir';
  const floodNote = cleanSingleLine(raw.floodNote, 200);

  if (studentName.length < 2) {
    return makeEmptyValidation('Sila masukkan nama penuh pelajar (minimum 2 aksara).', topicId);
  }

  if (matricId.length < 2) {
    return makeEmptyValidation('Sila masukkan nombor matrik / ID pelajar.', topicId);
  }

  if (classGroup.length < 1) {
    return makeEmptyValidation('Sila pilih atau masukkan kelas / kumpulan anda.', topicId);
  }

  const objAnswersRaw =
    raw.objectiveAnswers && typeof raw.objectiveAnswers === 'object'
      ? (raw.objectiveAnswers as Record<string, unknown>)
      : {};

  const chosenAnswers: { id: string; pickedIndex: number }[] = [];

  for (const q of topicCfg.mcqs) {
    const picked = objAnswersRaw[q.id];
    if (typeof picked !== 'number' || !Number.isInteger(picked) || picked < 0 || picked >= q.options.length) {
      return makeEmptyValidation(
        `Sila jawab kesemua ${topicCfg.mcqs.length} soalan objektif sebelum menjana PDF.`,
        topicId
      );
    }
    chosenAnswers.push({
      id: q.id,
      pickedIndex: picked,
    });
  }

  const structRaw =
    raw.structuredAnswers && typeof raw.structuredAnswers === 'object'
      ? (raw.structuredAnswers as Record<string, unknown>)
      : {};

  const structuredClean: { title: string; answer: string }[] = [];
  for (const prompt of topicCfg.structured) {
    const ans = cleanMultiLine(structRaw[prompt.id], 800);
    if (ans.length < prompt.minLength) {
      return makeEmptyValidation(
        `Sila lengkapkan ${prompt.title} (minimum ${prompt.minLength} aksara).`,
        topicId
      );
    }
    structuredClean.push({ title: prompt.title, answer: ans });
  }

  const progRaw =
    raw.studyProgress && typeof raw.studyProgress === 'object'
      ? (raw.studyProgress as Record<string, unknown>)
      : {};

  const default3D = topicId === 'topik-2' ? 8 : 12;
  const completedModulesCount = clampInt(progRaw.completedModulesCount, 0, 8, 0);
  const totalModules = clampInt(progRaw.totalModules, 1, 8, 8);
  const explored3DCount = clampInt(progRaw.explored3DCount, 0, 20, 0);
  const total3DParts = clampInt(progRaw.total3DParts, 1, 20, default3D);
  const exploredMindMapCount = clampInt(progRaw.exploredMindMapCount, 0, 9, 0);
  const totalMindMap = clampInt(progRaw.totalMindMap, 1, 9, 9);
  const completedActivitiesCount = clampInt(progRaw.completedActivitiesCount, 0, 5, 0);
  const mcqBest =
    progRaw.mcqBestScore === null || progRaw.mcqBestScore === undefined
      ? null
      : clampInt(progRaw.mcqBestScore, 0, 10, 0);
  const matchingBest =
    progRaw.matchingBestScore === null || progRaw.matchingBestScore === undefined
      ? null
      : clampInt(progRaw.matchingBestScore, 0, 6, 0);

  const submittedAt = new Date().toLocaleString('ms-MY', {
    timeZone: 'Asia/Kuala_Lumpur',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const totalQuestions = topicCfg.mcqs.length;
  const letters = ['A', 'B', 'C', 'D'];
  const statusLabel =
    attendanceStatus === 'kendiri-banjir'
      ? 'Pembelajaran Kendiri (Kecemasan Banjir)'
      : 'Pembelajaran Kendiri';

  const compactAnswers = chosenAnswers
    .map((r, idx) => `${idx + 1}:${letters[r.pickedIndex]}`)
    .join(' ');

  const topicShortCode = topicId === 'topik-2' ? 'TOPIK 2' : 'TOPIK 1';

  const lines = [
    `LAPORAN LATIHAN KENDIRI - ${ASSIGNMENT_META.courseCode}`,
    `${topicCfg.topicLabel}`,
    `Kepada: ${recipientName}`,
    `----------------------------------------`,
    `Nama Pelajar : ${studentName}`,
    `No. Matrik   : ${matricId}`,
    `Kelas        : ${classGroup}`,
    `Mod Belajar  : ${statusLabel}`,
    ...(floodNote ? [`Catatan      : ${floodNote}`] : []),
    `Masa Dijana  : ${submittedAt}`,
    ``,
    `STATUS LATIHAN: Lengkap (${totalQuestions}/${totalQuestions} Objektif + ${structuredClean.length}/${structuredClean.length} Struktur)`,
    `Pilihan Jawapan (${totalQuestions} Soalan): ${compactAnswers}`,
    ``,
    `REKOD PEMBACAAN NOTA INTERAKTIF (${topicShortCode}):`,
    `- Modul Dibaca  : ${completedModulesCount}/${totalModules}`,
    `- Objek 3D      : ${explored3DCount}/${total3DParts}`,
    `- Peta Minda    : ${exploredMindMapCount}/${totalMindMap} nod · Mini-Lab: ${completedActivitiesCount}/5`,
    `- Kuiz Nota     : MCQ ${mcqBest !== null ? `${mcqBest}/10` : 'Belum cuba'} · Padanan ${
      matchingBest !== null ? `${matchingBest}/6` : 'Belum cuba'
    }`,
    ``,
    `JAWAPAN SOALAN STRUKTUR:`,
    ...structuredClean.flatMap((item, i) => [`${i + 1}) ${item.title}`, `Jawapan: ${item.answer}`, ``]),
    `----------------------------------------`,
    `Fail PDF jawapan dilampirkan untuk semakan pensyarah.`,
  ];

  const telegramSummaryLines = [
    `LATIHAN KENDIRI ${ASSIGNMENT_META.courseCode} (${topicShortCode})`,
    `Kepada: ${recipientName}`,
    `Nama: ${studentName} (${matricId})`,
    `Kelas: ${classGroup} | ${statusLabel}`,
    `Status: ${totalQuestions} Objektif & ${structuredClean.length} Struktur Lengkap`,
    `Rekod Pembacaan Nota: ${completedModulesCount}/${totalModules} Modul | ${explored3DCount}/${total3DParts} 3D`,
    `Fail PDF jawapan pelajar dilampirkan untuk semakan pensyarah.`,
  ];

  return {
    valid: true,
    topicId,
    topicLabel: topicCfg.topicLabel,
    recipientName,
    studentName,
    matricId,
    classGroup,
    statusLabel,
    floodNote,
    totalQuestions,
    submittedAt,
    reportText: lines.join('\n').trim(),
    telegramSummaryText: telegramSummaryLines.join('\n').trim(),
    chosenAnswers,
    structuredAnswersList: structuredClean,
    studyProgress: {
      completedModulesCount,
      totalModules,
      explored3DCount,
      total3DParts,
      exploredMindMapCount,
      totalMindMap,
      completedActivitiesCount,
      mcqBestScore: mcqBest,
      mcqTotal: 10,
      matchingBestScore: matchingBest,
      matchingTotal: 6,
    },
  };
}
