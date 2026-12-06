import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Flame,
  Hotel,
  Layers,
  RotateCcw,
  Sparkles,
  Store,
  Timer,
  Utensils,
  XCircle,
} from 'lucide-react';

// ============================================================================
// 1. MODUL 1 MINI-GAME: KELASKAN SENARIO (KATERING VS HOSPITALITI)
// ============================================================================
interface SortScenario {
  id: string;
  text: string;
  target: 'katering' | 'hospitaliti';
  reason: string;
}

const SORT_SCENARIOS: SortScenario[] = [
  {
    id: 's1',
    text: 'Jamuan makan majlis perkahwinan di dewan komuniti',
    target: 'katering',
    reason: 'Penyediaan makanan dan minuman terancang khusus untuk acara majlis.',
  },
  {
    id: 's2',
    text: 'Penginapan lengkap & rekreasi di resort Pulau Langkawi',
    target: 'hospitaliti',
    reason: 'Hospitaliti merangkumi penginapan, rekreasi dan pengalaman tetamu.',
  },
  {
    id: 's3',
    text: 'Kawalan kebersihan & kecekapan hidangan kenduri 500 tetamu',
    target: 'katering',
    reason: 'Fokus teras katering ialah kualiti, kebersihan makanan & kepuasan pelanggan.',
  },
  {
    id: 's4',
    text: 'Layanan concierge & daftar masuk lobi hotel 5 bintang KL',
    target: 'hospitaliti',
    reason: 'Berorientasikan perkhidmatan menyeluruh dan pengalaman penginapan tetamu.',
  },
];

export const SortCateringHospitalityGame: React.FC<{
  onCompleteActivity: (id: string) => void;
}> = ({ onCompleteActivity }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<'katering' | 'hospitaliti' | null>(null);
  const [done, setDone] = useState(false);

  const current = SORT_SCENARIOS[idx];

  const handlePick = (choice: 'katering' | 'hospitaliti') => {
    if (picked) return;
    setPicked(choice);
    if (choice === current.target) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx < SORT_SCENARIOS.length - 1) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setDone(true);
      onCompleteActivity('act-mod1-sort');
    }
  };

  const handleReset = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6 text-center space-y-4">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h4 className="font-display text-xl font-bold text-slate-900">
            Tahniah! Skor Klasifikasi: {score} / {SORT_SCENARIOS.length}
          </h4>
          <p className="text-sm text-slate-700 mt-1">
            Anda dapat membezakan fokus acara Katering berbanding skop luas Industri Hospitaliti.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Main Semula
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Cabaran Pantas · Asas Industri
          </p>
          <h4 className="font-display text-lg font-bold text-slate-900">
            Kelaskan Situasi: Katering atau Hospitaliti?
          </h4>
        </div>
        <span className="font-mono text-xs font-bold text-slate-600 tabular-nums">
          Kad {idx + 1} / {SORT_SCENARIOS.length}
        </span>
      </div>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-slate-900">
          &ldquo;{current.text}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          disabled={Boolean(picked)}
          onClick={() => handlePick('katering')}
          className={`flex items-center justify-center gap-2.5 rounded-xl border-2 p-4 font-display text-base font-bold transition-colors cursor-pointer ${
            picked
              ? current.target === 'katering'
                ? 'border-teal-600 bg-teal-50 text-teal-950'
                : picked === 'katering'
                ? 'border-rose-500 bg-rose-50 text-rose-950'
                : 'border-slate-200 bg-slate-50 text-slate-400'
              : 'border-indigo-200 bg-white text-indigo-900 hover:border-indigo-700 hover:bg-indigo-50'
          }`}
        >
          <Utensils className="h-5 w-5" />
          <span>Katering (Acara &amp; Sajian)</span>
        </button>

        <button
          type="button"
          disabled={Boolean(picked)}
          onClick={() => handlePick('hospitaliti')}
          className={`flex items-center justify-center gap-2.5 rounded-xl border-2 p-4 font-display text-base font-bold transition-colors cursor-pointer ${
            picked
              ? current.target === 'hospitaliti'
                ? 'border-teal-600 bg-teal-50 text-teal-950'
                : picked === 'hospitaliti'
                ? 'border-rose-500 bg-rose-50 text-rose-950'
                : 'border-slate-200 bg-slate-50 text-slate-400'
              : 'border-teal-200 bg-white text-teal-900 hover:border-teal-700 hover:bg-teal-50'
          }`}
        >
          <Hotel className="h-5 w-5" />
          <span>Industri Hospitaliti (Penginapan &amp; Servis)</span>
        </button>
      </div>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start gap-2.5 text-sm text-slate-800">
            {picked === current.target ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
            )}
            <span>
              <strong>{picked === current.target ? 'Tepat!' : 'Kurang tepat.'}</strong>{' '}
              {current.reason}
            </span>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-800 cursor-pointer shrink-0"
          >
            {idx < SORT_SCENARIOS.length - 1 ? 'Situasi Seterusnya' : 'Tamat Cabaran'}
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. MODUL 3 MINI-GAME: PEMBINA DULANG RMT + CABARAN KIOS RIADAH
// ============================================================================
interface FoodToken {
  id: string;
  label: string;
  group: 'karbo' | 'protein' | 'sayur' | 'buah' | 'junk';
}

const RMT_ITEMS: FoodToken[] = [
  { id: 'nasi', label: 'Nasi Putih', group: 'karbo' },
  { id: 'ayam', label: 'Ayam Masak Kicap', group: 'protein' },
  { id: 'sayur', label: 'Sayur Sawi Tumis', group: 'sayur' },
  { id: 'pisang', label: 'Pisang / Epal', group: 'buah' },
  { id: 'karbonat', label: 'Air Berkarbonat', group: 'junk' },
  { id: 'keropok', label: 'Snek Berperisa MSG', group: 'junk' },
];

export const RmtAndRiadahLab: React.FC<{
  onCompleteActivity: (id: string) => void;
}> = ({ onCompleteActivity }) => {
  const [tray, setTray] = useState<string[]>([]);
  const [checkedRmt, setCheckedRmt] = useState(false);

  // Riadah Speed Challenge
  const [speedOrderIdx, setSpeedOrderIdx] = useState(0);
  const [speedFeedback, setSpeedFeedback] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setCheckedRmt(false);
    setTray((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const rmtEvaluation = useMemo(() => {
    const selectedObjs = RMT_ITEMS.filter((i) => tray.includes(i.id));
    const hasJunk = selectedObjs.some((i) => i.group === 'junk');
    const hasBalanced =
      selectedObjs.some((i) => i.group === 'karbo') &&
      selectedObjs.some((i) => i.group === 'protein') &&
      selectedObjs.some((i) => i.group === 'sayur') &&
      selectedObjs.some((i) => i.group === 'buah');
    return { hasJunk, hasBalanced };
  }, [tray]);

  const handleVerifyRmt = () => {
    setCheckedRmt(true);
    if (rmtEvaluation.hasBalanced && !rmtEvaluation.hasJunk) {
      onCompleteActivity('act-mod3-rmt');
    }
  };

  const SPEED_SCENARIOS = [
    {
      guest: 'Pelanggan Pawagam GSC (Filem bermula dalam 3 minit)',
      options: [
        { label: 'Bertih Jagung Karamel + Air Mineral (Siap < 30 saat)', ok: true },
        { label: 'Set Stik Daging Panggang 4 Hidangan (25 minit)', ok: false },
      ],
    },
    {
      guest: 'Keluarga di Taman Tema Sunway Lagoon',
      options: [
        { label: 'Kios Snek Ringkas: Hotdog/Nugget & Jus Sejuk', ok: true },
        { label: 'Bufet Jamuan Perkahwinan 8 Lauk Rasmi', ok: false },
      ],
    },
  ];

  const currentSpeed = SPEED_SCENARIOS[speedOrderIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Left: Pembina Dulang Nutrisi RMT */}
      <div className="rounded-2xl border border-teal-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Aktiviti 1 · Sektor Awam (RMT)
            </p>
            <h4 className="font-display text-lg font-bold text-slate-900">
              Bina Dulang Nutrisi Murid RMT
            </h4>
          </div>
          <span className="font-mono text-xs font-bold text-teal-800 tabular-nums">
            {tray.length} dipilih
          </span>
        </div>

        <p className="text-xs text-slate-600">
          Klik makanan untuk meletakkan sajian seimbang (Karbohidrat + Protein + Sayur + Buah) tanpa makanan ringan!
        </p>

        <div className="grid grid-cols-2 gap-2">
          {RMT_ITEMS.map((item) => {
            const active = tray.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`rounded-xl border-2 px-3 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-700 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setTray([]);
              setCheckedRmt(false);
            }}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            Kosongkan Dulang
          </button>
          <button
            type="button"
            onClick={handleVerifyRmt}
            className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer"
          >
            Semak Pematuhan RMT
          </button>
        </div>

        {checkedRmt && (
          <div
            className={`rounded-xl border p-3 text-xs font-medium ${
              rmtEvaluation.hasBalanced && !rmtEvaluation.hasJunk
                ? 'border-teal-300 bg-teal-50 text-teal-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            {rmtEvaluation.hasJunk
              ? 'Amaran Nutrisi: Elakkan air berkarbonat atau snek MSG dalam kantin sekolah RMT.'
              : rmtEvaluation.hasBalanced
              ? 'Cemerlang! Dulang ini menepati piawaian nutrisi seimbang Program RMT.'
              : 'Lengkapkan keempat-empat kumpulan: Nasi, Ayam, Sayur Sawi dan Buah.'}
          </div>
        )}
      </div>

      {/* Right: Simulasi Servis Pantas Riadah */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Aktiviti 2 · Makanan &amp; Riadah
            </p>
            <h4 className="font-display text-lg font-bold text-slate-900">
              Pilih Menu Servis Pantas Tepat
            </h4>
          </div>
          <Timer className="h-5 w-5 text-amber-600" />
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
          <p className="text-xs font-bold text-amber-900">Situasi Pelanggan:</p>
          <p className="mt-0.5 font-display text-base font-bold text-slate-900">
            {currentSpeed.guest}
          </p>
        </div>

        <div className="space-y-2.5">
          {currentSpeed.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                if (opt.ok) {
                  setSpeedFeedback('Tepat! Menu ringkas membolehkan perkhidmatan pantas di sektor hiburan.');
                  onCompleteActivity('act-mod3-riadah');
                } else {
                  setSpeedFeedback('Terlalu lambat! Pengunjung hiburan akan terlepas tayangan atau permainan.');
                }
              }}
              className="w-full rounded-xl border-2 border-slate-200 bg-white p-3 text-left text-xs font-bold text-slate-800 hover:border-amber-600 hover:bg-amber-50/40 cursor-pointer transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>

        {speedFeedback && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
            <span>{speedFeedback}</span>
            <button
              type="button"
              onClick={() => {
                setSpeedOrderIdx((i) => (i + 1) % SPEED_SCENARIOS.length);
                setSpeedFeedback(null);
              }}
              className="shrink-0 font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              Senario Lain &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. MODUL 4 MINI-LAB: SIMULATOR FRANCAIS INTERAKTIF
// ============================================================================
export const FranchiseSimulatorLab: React.FC<{
  onCompleteActivity: (id: string) => void;
}> = ({ onCompleteActivity }) => {
  const [hasFee, setHasFee] = useState(true);
  const [uniformSop, setUniformSop] = useState(true);
  const [localMenu, setLocalMenu] = useState(true);

  const statusText = useMemo(() => {
    if (!hasFee) {
      return {
        ok: false,
        title: 'Bukan Sistem Francais Sah',
        desc: 'Sistem perniagaan francais memerlukan bayaran yuran francais untuk menggunakan hak jenama.',
      };
    }
    if (!uniformSop) {
      return {
        ok: false,
        title: 'Kualiti Cawangan Tidak Konsisten',
        desc: 'Tanpa operasi dan SOP seragam, pelanggan di cawangan berbeza tidak akan mendapat rasa dan layanan yang sama.',
      };
    }
    if (localMenu) {
      return {
        ok: true,
        title: 'Model Francais Berjaya di Malaysia!',
        desc: "Gabungan yuran francais + SOP seragam + menu adaptasi tempatan (seperti Nasi Lemak McD atau Marrybrown/Tealive) memacu penerimaan tinggi!",
      };
    }
    return {
      ok: true,
      title: 'Model Francais Standard Asas',
      desc: 'Operasi seragam berjalan lancar, namun menambah adaptasi cita rasa Malaysia boleh meningkatkan daya tarikan pelanggan tempatan.',
    };
  }, [hasFee, uniformSop, localMenu]);

  const toggle = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter((v) => !v);
    onCompleteActivity('act-mod4-francais');
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Simulator Perniagaan · Slaid 9
          </p>
          <h4 className="font-display text-lg font-bold text-slate-900">
            Uji Komponen Sistem Francais Malaysia
          </h4>
        </div>
        <Store className="h-5 w-5 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => toggle(setHasFee)}
          className={`rounded-xl border-2 p-3.5 text-left transition-colors cursor-pointer ${
            hasFee
              ? 'border-indigo-700 bg-indigo-50/70 text-indigo-950'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider">1. Yuran Francais</p>
          <p className="mt-1 font-display text-base font-bold">
            {hasFee ? 'Aktif (Berlesen)' : 'Dimatikan'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => toggle(setUniformSop)}
          className={`rounded-xl border-2 p-3.5 text-left transition-colors cursor-pointer ${
            uniformSop
              ? 'border-teal-700 bg-teal-50/70 text-teal-950'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider">2. Operasi &amp; Jenama Seragam</p>
          <p className="mt-1 font-display text-base font-bold">
            {uniformSop ? 'Aktif (SOP Seragam)' : 'Dimatikan'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => toggle(setLocalMenu)}
          className={`rounded-xl border-2 p-3.5 text-left transition-colors cursor-pointer ${
            localMenu
              ? 'border-amber-600 bg-amber-50/70 text-amber-950'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider">3. Adaptasi Menu Tempatan</p>
          <p className="mt-1 font-display text-base font-bold">
            {localMenu ? 'Nasi Lemak McD / Tealive' : 'Menu Asal Sahaja'}
          </p>
        </button>
      </div>

      <div
        className={`rounded-xl border p-4 space-y-1 ${
          statusText.ok
            ? 'border-teal-300 bg-teal-50/70 text-teal-950'
            : 'border-rose-300 bg-rose-50/70 text-rose-950'
        }`}
      >
        <div className="flex items-center gap-2 font-display text-base font-bold">
          {statusText.ok ? (
            <Sparkles className="h-4.5 w-4.5 text-teal-700" />
          ) : (
            <Flame className="h-4.5 w-4.5 text-rose-600" />
          )}
          <span>{statusText.title}</span>
        </div>
        <p className="text-sm">{statusText.desc}</p>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MODUL 5 MINI-LAB: KAD IMBAS INTERAKTIF AWAM VS SWASTA
// ============================================================================
const COMPARE_CARDS = [
  { dim: 'Matlamat', awam: 'Kebajikan masyarakat', swasta: 'Keuntungan' },
  { dim: 'Status', awam: 'Non-profit', swasta: 'Profit' },
  { dim: 'Sumber Dana', awam: 'Kerajaan', swasta: 'Pelabur / Pemilik' },
  { dim: 'Harga', awam: 'Berpatutan / Subsidi', swasta: 'Berdasarkan pasaran' },
  { dim: 'Contoh', awam: 'Hospital kerajaan, sekolah', swasta: 'Restoran, hotel komersial' },
];

export const FlipCompareDeck: React.FC<{
  onCompleteActivity: (id: string) => void;
}> = ({ onCompleteActivity }) => {
  const [revealed, setRevealed] = useState<string[]>(['Matlamat']);

  const toggleReveal = (dim: string) => {
    setRevealed((prev) => {
      const next = prev.includes(dim) ? prev : [...prev, dim];
      if (next.length >= COMPARE_CARDS.length) {
        onCompleteActivity('act-mod5-flip');
      }
      return next;
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Kad Imbas Interaktif · Slaid 10
          </p>
          <h4 className="font-display text-lg font-bold text-slate-900">
            Klik Setiap Dimensi untuk Dedahkan Perbandingan Awam vs. Swasta
          </h4>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-teal-800 tabular-nums">
            {revealed.length}/{COMPARE_CARDS.length} dibuka
          </span>
          <button
            type="button"
            onClick={() => {
              setRevealed(COMPARE_CARDS.map((c) => c.dim));
              onCompleteActivity('act-mod5-flip');
            }}
            className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
          >
            Buka Semua
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {COMPARE_CARDS.map((c) => {
          const isOpen = revealed.includes(c.dim);
          return (
            <button
              key={c.dim}
              type="button"
              onClick={() => toggleReveal(c.dim)}
              className={`rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[155px] ${
                isOpen
                  ? 'border-teal-600 bg-white shadow-xs'
                  : 'border-indigo-200 bg-indigo-50/70 hover:border-indigo-500'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-display text-sm font-extrabold text-slate-900">{c.dim}</span>
                {!isOpen && <Eye className="h-4 w-4 text-indigo-700" />}
              </div>

              {isOpen ? (
                <div className="mt-2.5 space-y-2 text-xs">
                  <div className="rounded-lg bg-teal-50 px-2.5 py-1.5 border border-teal-200">
                    <span className="block font-bold text-teal-900">Awam:</span>
                    <span className="text-teal-950">{c.awam}</span>
                  </div>
                  <div className="rounded-lg bg-amber-50 px-2.5 py-1.5 border border-amber-200">
                    <span className="block font-bold text-amber-900">Swasta:</span>
                    <span className="text-amber-950">{c.swasta}</span>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-xs font-semibold text-indigo-800">
                  Klik untuk uji ingatan &amp; lihat jawapan
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
