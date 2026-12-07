import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  ChefHat,
  Clock,
  Flame,
  Gamepad2,
  History,
  Layers,
  RotateCcw,
  Send,
  Sparkles,
  TrendingUp,
  Utensils,
  XCircle,
} from 'lucide-react';
import {
  TOPIK2_CARE_VS_ESC,
  TOPIK2_CHEF_FIGURES,
  TOPIK2_HAUTE_VS_NOUVELLE,
  TOPIK2_INFO,
  TOPIK2_MODULES,
  TOPIK2_TIMELINE_ERAS,
} from '../../data/topik2Data';
import type { ChefFigureCard, LearningProgress, ModuleId } from '../../types/course';
import { ExtractedFigure } from '../common/SlideLightbox';
import { Interactive3DViewer } from '../three/Interactive3DViewer';

interface SharedT2ModuleProps {
  onOpenSlide: (src: string, title: string) => void;
  explored3DParts: string[];
  onExplore3DPart: (partId: string) => void;
  completedActivities: string[];
  onCompleteActivity: (activityId: string) => void;
}

interface DeckTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

const DeckTabBar: React.FC<{
  tabs: DeckTab[];
  activeTab: string;
  onChange: (id: string) => void;
}> = ({ tabs, activeTab, onChange }) => (
  <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
    {tabs.map((t) => {
      const isActive = t.id === activeTab;
      return (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            isActive
              ? 'border-indigo-700 bg-indigo-700 text-white shadow-xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40'
          }`}
        >
          {t.icon}
          <span>{t.label}</span>
          {t.badge && (
            <span
              className={`font-mono text-[11px] font-bold ${
                isActive ? 'text-amber-200' : 'text-teal-700'
              }`}
            >
              {t.badge}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

// Reusable Interactive Flip Card Deck for Tokoh (2.3)
const ChefFlipDeck: React.FC<{
  figures: ChefFigureCard[];
}> = ({ figures }) => {
  const [selectedId, setSelectedId] = useState<string>(figures[0]?.id || '');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const activeChef = figures.find((f) => f.id === selectedId) || figures[0];
  const isFlipped = Boolean(flippedIds[activeChef.id]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Compact Selector Bar (Zero Vertical Scroll) */}
      <div className="flex flex-wrap items-center gap-1.5">
        {figures.map((chef) => {
          const active = chef.id === activeChef.id;
          const seen = Boolean(flippedIds[chef.id]);
          return (
            <button
              key={chef.id}
              type="button"
              onClick={() => setSelectedId(chef.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'border-indigo-700 bg-indigo-700 text-white shadow-xs'
                  : seen
                  ? 'border-teal-300 bg-teal-50/70 text-teal-900 hover:bg-teal-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{chef.name.split('(')[0].trim()}</span>
              <span className={`ml-1.5 font-mono text-[10px] ${active ? 'text-amber-200' : 'text-slate-500'}`}>
                {chef.eraBadge.split('·')[0].trim()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Flip Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7">
          <div
            className={`h-full rounded-2xl border-2 p-6 transition-all flex flex-col justify-between space-y-5 ${
              isFlipped
                ? 'border-teal-600 bg-teal-50/60'
                : 'border-indigo-300 bg-indigo-50/40'
            }`}
          >
            {!isFlipped ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-700">
                    {activeChef.eraBadge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Muka Depan Kad · Klik Selak
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {activeChef.name}
                  </h3>
                  <p className="text-base font-bold text-indigo-800">{activeChef.roleTitle}</p>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sumbangan Teras
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-800 leading-relaxed">
                    {activeChef.keyContribution}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-teal-800">
                    {activeChef.name} · Rekod Karya &amp; Impak
                  </span>
                  <span className="text-xs font-semibold text-teal-700">Muka Belakang</span>
                </div>
                <div className="rounded-xl border border-teal-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                    Karya / Inovasi Ikonik
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    {activeChef.signatureWork}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Impak Pada Dapur Moden
                  </p>
                  <p className="mt-1 text-sm text-amber-950 leading-relaxed">
                    {activeChef.modernImpact}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70">
              <button
                type="button"
                onClick={() => toggleFlip(activeChef.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-white cursor-pointer transition-colors ${
                  isFlipped ? 'bg-indigo-700 hover:bg-indigo-800' : 'bg-teal-700 hover:bg-teal-800'
                }`}
              >
                <RotateCcw className="h-4 w-4" />
                <span>{isFlipped ? 'Lihat Muka Depan' : 'Selak Kad: Karya & Impak'}</span>
              </button>

              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                {Object.values(flippedIds).filter(Boolean).length}/{figures.length} diselak
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ExtractedFigure
            src={
              activeChef.group === 'classic-us'
                ? '/src/assets/images/french_haute_cuisine_brigade_1796623430692.jpg'
                : '/src/assets/images/modern_nouvelle_cuisine_plating_1796623431687.jpg'
            }
            alt={activeChef.name}
            caption={
              activeChef.group === 'classic-us'
                ? 'Tradisi Dapur Klasik Eropah & Awal AS'
                : 'Gelombang Masakan Moden, Fusion & Sistem Francais'
            }
            sourceLabel={`Tokoh Dipilih: ${activeChef.name} (${activeChef.eraBadge})`}
            aspectClass="aspect-[4/3]"
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MODUL 1 (2.1): SEJARAH RINGKAS INDUSTRI PERKHIDMATAN MAKANAN
// ============================================================================
export const T2Module1View: React.FC<SharedT2ModuleProps> = ({
  onOpenSlide,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'garis-masa' | 'mini-lab'>('garis-masa');
  const [eraIndex, setEraIndex] = useState(0);

  // Mini-Lab: Teka Era Perkhidmatan Makanan
  const prompts = [
    {
      id: 'tl-1',
      clue: 'Kaunter batu berlubang dengan tempayan panas yang menjual roti, keju & wain berempah (70 Masihi).',
      answer: 'Rom Purba (Herculaneum)',
      options: ['Mesir Purba (512 S.M.)', 'Rom Purba (Herculaneum)', 'Coles Ordinary (Boston)'],
    },
    {
      id: 'tl-2',
      clue: 'Kedai sup "restorantes" di Paris tahun 1765 yang memecahkan monopoli persatuan hotel.',
      answer: 'Monsieur Boulanger (Paris)',
      options: ['Monsieur Boulanger (Paris)', 'Taverns Purba (1700 S.M.)', 'Era Makanan Segera'],
    },
    {
      id: 'tl-3',
      clue: 'Menu dwibahasa Perancis-Inggeris dan perkhidmatan la grande cuisine kepada orang awam di New York.',
      answer: 'Delmonico’s (1827 / 1832)',
      options: ['Delmonico’s (1827 / 1832)', 'Mesir Purba (512 S.M.)', 'Thermopolium'],
    },
    {
      id: 'tl-4',
      clue: 'Selepas Perang Dunia Kedua, lebuh raya dan kenderaan mencipta permintaan makan pantas & berpatutan.',
      answer: 'Era Makanan Segera (Abad ke-20)',
      options: ['Taverns Purba (1700 S.M.)', 'Monsieur Boulanger (Paris)', 'Era Makanan Segera (Abad ke-20)'],
    },
  ];
  const [labAnswers, setLabAnswers] = useState<Record<string, string>>({});
  const [labChecked, setLabChecked] = useState(false);

  const activeEra = TOPIK2_TIMELINE_ERAS[eraIndex];
  const labCorrectCount = prompts.filter((p) => labAnswers[p.id] === p.answer).length;

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'garis-masa' | 'mini-lab')}
        tabs={[
          {
            id: 'garis-masa',
            label: '1. Garis Masa Interaktif (1700 S.M. – Abad 20)',
            icon: <Clock className="h-4 w-4" />,
          },
          {
            id: 'mini-lab',
            label: '2. Mini-Lab: Kuiz Garis Masa 2.1',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('t2-lab-timeline') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'garis-masa' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          {/* Interactive Year Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {TOPIK2_TIMELINE_ERAS.map((era, idx) => {
              const active = idx === eraIndex;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setEraIndex(idx)}
                  className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50/50'
                  }`}
                >
                  <span className="font-mono">{era.yearLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              <ExtractedFigure
                src={activeEra.imageSrc}
                alt={activeEra.imageAlt}
                caption={`${activeEra.yearLabel} · ${activeEra.title}`}
                sourceLabel={activeEra.location}
                aspectClass="aspect-[4/3]"
                onOpenSlide={onOpenSlide}
              />
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  {activeEra.yearLabel} · {activeEra.location}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  {activeEra.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">{activeEra.summary}</p>
              </div>

              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Penemuan / Pencetus Utama
                </p>
                <p className="mt-1 text-sm text-slate-800">{activeEra.keyBreakthrough}</p>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Bukti Hidangan &amp; Menu
                </p>
                <p className="mt-1 text-sm font-medium text-amber-950">{activeEra.culinaryEvidence}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'mini-lab' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Mini-Lab 2.1: Padankan Petunjuk Sejarah dengan Era Tepat
              </h3>
              <p className="text-xs text-slate-600">
                Pilih jawapan bagi setiap petunjuk kronologi perkhidmatan makanan di bawah.
              </p>
            </div>
            {labChecked && (
              <span className="font-mono text-xs font-bold text-teal-800">
                Skor: {labCorrectCount}/{prompts.length}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {prompts.map((p, idx) => (
              <div key={p.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <p className="text-xs font-bold text-indigo-800">Petunjuk #{idx + 1}</p>
                <p className="text-sm font-semibold text-slate-900">{p.clue}</p>
                <div className="space-y-1.5">
                  {p.options.map((opt) => {
                    const picked = labAnswers[p.id] === opt;
                    const right = labChecked && opt === p.answer;
                    const wrong = labChecked && picked && opt !== p.answer;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={labChecked}
                        onClick={() => setLabAnswers((prev) => ({ ...prev, [p.id]: opt }))}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                          right
                            ? 'border-teal-600 bg-teal-50 text-teal-950'
                            : wrong
                            ? 'border-rose-500 bg-rose-50 text-rose-950'
                            : picked
                            ? 'border-indigo-700 bg-indigo-700 text-white'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setLabAnswers({});
                setLabChecked(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Set Semula
            </button>
            <button
              type="button"
              disabled={Object.keys(labAnswers).length < prompts.length || labChecked}
              onClick={() => {
                setLabChecked(true);
                onCompleteActivity('t2-lab-timeline');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak &amp; Rekod Mini-Lab
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 2 (2.2): TERJADIANYA DAPUR MODEN & SISTEM BRIGADE 3D
// ============================================================================
export const T2Module2View: React.FC<SharedT2ModuleProps> = ({
  onOpenSlide,
  explored3DParts,
  onExplore3DPart,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'era-moden' | 'visual3d' | 'mini-lab'>('era-moden');
  const [eraFocus, setEraFocus] = useState<'1533' | '1903' | 'nouvelle'>('1903');

  const stations = [
    {
      id: 'st-1',
      station: 'Saucier',
      clue: 'Menyediakan 5 Sos Ibu panas dan daging tumis di barisan dapur panas.',
    },
    {
      id: 'st-2',
      station: 'Garde Manger',
      clue: 'Menguruskan pembuka selera sejuk, salad segar, dressing dan ukiran hiasan sejuk.',
    },
    {
      id: 'st-3',
      station: 'Pâtissier',
      clue: 'Menyediakan roti, pastri, coklat dan pencuci mulut seperti Charlotte Russe.',
    },
    {
      id: 'st-4',
      station: 'Aboyeur / Meja Passe',
      clue: 'Memanggil pesanan dan membuat semakan akhir suhu serta persembahan pinggan.',
    },
  ];
  const [pickedStation, setPickedStation] = useState<Record<string, string>>({});
  const [checkedBrigade, setCheckedBrigade] = useState(false);

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'era-moden' | 'visual3d' | 'mini-lab')}
        tabs={[
          { id: 'era-moden', label: '1. 3 Fasa Dapur Moden', icon: <Flame className="h-4 w-4" /> },
          {
            id: 'visual3d',
            label: '2. Model 3D Brigade Escoffier',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
          {
            id: 'mini-lab',
            label: '3. Mini-Lab: Tugas Stesen Brigade',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('t2-lab-brigade') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'era-moden' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-100 p-1">
              {[
                { id: '1533' as const, label: 'Era 1 (1533): Medici & Haute Cuisine' },
                { id: '1903' as const, label: 'Era 2 (1903): Revolusi Escoffier' },
                { id: 'nouvelle' as const, label: 'Anjakan: Nouvelle Cuisine' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setEraFocus(btn.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                    eraFocus === btn.id ? 'bg-indigo-700 text-white' : 'text-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTab('visual3d')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              <Box className="h-4 w-4" />
              <span>Terokai Brigade dalam 3D &rarr;</span>
            </button>
          </div>

          {eraFocus === '1533' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/src/assets/images/french_haute_cuisine_brigade_1796623430692.jpg"
                  alt="Dapur mewah Haute Cuisine Perancis"
                  caption="Era 1 (1533): Pengaruh Florence & Puncak Haute Cuisine"
                  sourceLabel="Catherine de’ Medici -> Antoine Carême"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                    Pemangkin 1533
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-slate-800 leading-relaxed">
                    Catherine de’ Medici (Puteri Florence) berkahwin dengan bakal Raja Perancis lalu
                    membawa cef mahir, teknik memasak baharu serta bahan seperti{' '}
                    <strong>brokoli, bayam, articok &amp; minyak zaitun</strong>.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Ciri Haute Cuisine Klasik
                  </p>
                  <p className="mt-1 text-sm text-amber-950">
                    Hidangan mewah dan kompleks untuk golongan diraja serta sangat bergantung pada
                    sos pekat berasaskan <strong>roux</strong> (campuran lemak &amp; tepung).
                  </p>
                </div>
              </div>
            </div>
          )}

          {eraFocus === '1903' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/src/assets/images/french_haute_cuisine_brigade_1796623430692.jpg"
                  alt="Sistem Brigade Dapur Escoffier 1903"
                  caption="Era 2 (1903): Escoffier & Sistem Organisasi Dapur Moden"
                  sourceLabel="Le Guide Culinaire (1903)"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                    Bapa Masakan Abad Ke-20
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-slate-800 leading-relaxed">
                    <strong>Georges Auguste Escoffier</strong> menerbitkan <em>Le Guide Culinaire</em>{' '}
                    (1903) yang membawa <strong>keteraturan, kelancaran operasi</strong> dan{' '}
                    <strong>kecekapan saintifik</strong> ke dapur hotel besar.
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                    Sistem Brigade de Cuisine
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    Dapur dibahagikan kepada stesen pakar (<em>Saucier, Rôtisseur, Garde Manger, Pâtissier</em>)
                    di bawah seliaan <em>Executive Chef</em> di Meja Passe.
                  </p>
                </div>
              </div>
            </div>
          )}

          {eraFocus === 'nouvelle' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/src/assets/images/modern_nouvelle_cuisine_plating_1796623431687.jpg"
                  alt="Hidangan Nouvelle Cuisine segar dan minimalis"
                  caption="Pertengahan Abad Ke-20: Kebangkitan Nouvelle Cuisine"
                  sourceLabel="Cuisine Minceur · Masa Singkat · Au Naturel"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Bantahan Cef Muda
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-slate-800 leading-relaxed">
                    Cef generasi baharu menolak hidangan klasik yang terlalu berat serta memperkenalkan{' '}
                    <strong>Cuisine minceur</strong> (masakan lebih ringan dan rendah kalori).
                  </p>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                    Inovasi Teknik Memasak
                  </p>
                  <p className="mt-1 text-sm text-slate-800">
                    Tempoh memasak dipendekkan untuk menjaga kesegaran dan warna bahan, manakala pemekat{' '}
                    <strong>roux</strong> digantikan dengan teknik <strong>reneh (reduction)</strong>{' '}
                    atau puri sayur/buah semula jadi.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="kitchen-brigade"
          title="Susun Atur 3D Sistem Brigade Escoffier (1903)"
          subtitle="Klik setiap stesen dapur untuk zoom dekat fungsi Saucier, Garde Manger, Pâtissier & Passe"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}

      {tab === 'mini-lab' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Mini-Lab 2.2: Uji Pengetahuan Stesen Brigade Escoffier
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {stations.map((st) => {
              const allNames = ['Saucier', 'Garde Manger', 'Pâtissier', 'Aboyeur / Meja Passe'];
              const picked = pickedStation[st.id];
              return (
                <div key={st.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <p className="text-sm font-semibold text-slate-900">{st.clue}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {allNames.map((name) => {
                      const isSel = picked === name;
                      const isRight = checkedBrigade && name === st.station;
                      const isWrong = checkedBrigade && isSel && name !== st.station;
                      return (
                        <button
                          key={name}
                          type="button"
                          disabled={checkedBrigade}
                          onClick={() => setPickedStation((prev) => ({ ...prev, [st.id]: name }))}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                            isRight
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : isWrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : isSel
                              ? 'border-indigo-700 bg-indigo-700 text-white'
                              : 'border-slate-300 bg-white text-slate-700'
                          }`}
                        >
                          {name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setPickedStation({});
                setCheckedBrigade(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Set Semula
            </button>
            <button
              type="button"
              disabled={Object.keys(pickedStation).length < stations.length || checkedBrigade}
              onClick={() => {
                setCheckedBrigade(true);
                onCompleteActivity('t2-lab-brigade');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak Stesen Brigade
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 3 (2.3A): TOKOH KLASIK EROPAH & PERINTIS AS (6 FLIP CARDS)
// ============================================================================
export const T2Module3View: React.FC<SharedT2ModuleProps> = ({
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'kad-selak' | 'mini-lab'>('kad-selak');
  const classicFigures = TOPIK2_CHEF_FIGURES.filter((c) => c.group === 'classic-us');

  const quizItems = [
    {
      id: 'cl-1',
      prompt: 'Pengarang Le Cuisinier François (1651) yang memperkenalkan jus daging au jus & sos duxelles.',
      answer: 'François Pierre de La Varenne',
    },
    {
      id: 'cl-2',
      prompt: 'Ikon Haute Cuisine diraja yang mencipta manisan Charlotte Russe.',
      answer: 'Marie-Antoine Carême',
    },
    {
      id: 'cl-3',
      prompt: 'Memperkenalkan menu dwibahasa & la grande cuisine kepada rakyat awam di New York (1832).',
      answer: 'Lorenzo Delmonico',
    },
  ];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'kad-selak' | 'mini-lab')}
        tabs={[
          {
            id: 'kad-selak',
            label: '1. Kad Selak 6 Tokoh Klasik & AS',
            icon: <ChefHat className="h-4 w-4" />,
          },
          {
            id: 'mini-lab',
            label: '2. Mini-Lab: Kenali Tokoh Klasik',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('t2-lab-classic') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'kad-selak' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <ChefFlipDeck figures={classicFigures} />
        </div>
      )}

      {tab === 'mini-lab' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Mini-Lab 2.3A: Siapakah Tokoh Klasik Ini?
          </h3>
          <div className="space-y-3">
            {quizItems.map((q) => {
              const opts = [
                'François Pierre de La Varenne',
                'Marie-Antoine Carême',
                'Lorenzo Delmonico',
              ];
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                  <div className="flex flex-wrap gap-2">
                    {opts.map((opt) => {
                      const sel = answers[q.id] === opt;
                      const right = checked && opt === q.answer;
                      const wrong = checked && sel && opt !== q.answer;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                            right
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : wrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : sel
                              ? 'border-indigo-700 bg-indigo-700 text-white'
                              : 'border-slate-300 bg-white text-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Set Semula
            </button>
            <button
              type="button"
              disabled={Object.keys(answers).length < quizItems.length || checked}
              onClick={() => {
                setChecked(true);
                onCompleteActivity('t2-lab-classic');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak &amp; Rekod
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 4 (2.3B): TOKOH MODEN, FUSION & MAKANAN SEGERA (7 FLIP CARDS)
// ============================================================================
export const T2Module4View: React.FC<SharedT2ModuleProps> = ({
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'kad-selak' | 'mini-lab'>('kad-selak');
  const modernFigures = TOPIK2_CHEF_FIGURES.filter((c) => c.group === 'modern-fastfood');

  const quizItems = [
    {
      id: 'md-1',
      prompt: 'Mengasaskan Chez Panisse (1971) & mempelopori gerakan farm-to-table organik bermusim.',
      answer: 'Alice Waters',
    },
    {
      id: 'md-2',
      prompt: 'Menggunakan periuk tekanan komersial untuk menggoreng ayam KFC dengan pantas & berjus.',
      answer: 'Harland Sanders',
    },
    {
      id: 'md-3',
      prompt: 'Digelar Bapa Casual Dining (Chili’s) serta pencipta double-pattied hamburger (Big Boy, 1937) masing-masing ialah:',
      answer: 'Norman Brinker & Bob Wian',
    },
  ];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'kad-selak' | 'mini-lab')}
        tabs={[
          {
            id: 'kad-selak',
            label: '1. Kad Selak 7 Tokoh Moden & Segera',
            icon: <Sparkles className="h-4 w-4" />,
          },
          {
            id: 'mini-lab',
            label: '2. Mini-Lab: Inovasi Abad Ke-20',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('t2-lab-modern') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'kad-selak' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <ChefFlipDeck figures={modernFigures} />
        </div>
      )}

      {tab === 'mini-lab' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Mini-Lab 2.3B: Padankan Inovasi Abad Ke-20 dengan Tokohnya
          </h3>
          <div className="space-y-3">
            {quizItems.map((q) => {
              const opts = [
                'Alice Waters',
                'Harland Sanders',
                'Norman Brinker & Bob Wian',
                'Julia Child',
              ];
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                  <div className="flex flex-wrap gap-2">
                    {opts.map((opt) => {
                      const sel = answers[q.id] === opt;
                      const right = checked && opt === q.answer;
                      const wrong = checked && sel && opt !== q.answer;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                            right
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : wrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : sel
                              ? 'border-indigo-700 bg-indigo-700 text-white'
                              : 'border-slate-300 bg-white text-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Set Semula
            </button>
            <button
              type="button"
              disabled={Object.keys(answers).length < quizItems.length || checked}
              onClick={() => {
                setChecked(true);
                onCompleteActivity('t2-lab-modern');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak &amp; Rekod
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 5 (2.4): PERBANDINGAN ERA & GAYA MASAKAN + 3D EVOLUSI
// ============================================================================
export const T2Module5View: React.FC<SharedT2ModuleProps> = ({
  explored3DParts,
  onExplore3DPart,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'banding' | 'visual3d' | 'mini-lab'>('banding');
  const [compareSet, setCompareSet] = useState<'careme-escoffier' | 'haute-nouvelle'>(
    'haute-nouvelle'
  );

  // Mini-Lab: Kelaskan ciri Haute Cuisine vs Nouvelle Cuisine
  const traits = [
    { id: 'tr-1', text: 'Menggunakan roux (mentega + tepung) untuk memekatkan sos', era: 'haute' },
    { id: 'tr-2', text: 'Cuisine minceur: lebih ringan, sihat & rendah kalori', era: 'nouvelle' },
    { id: 'tr-3', text: 'Ukiran sayuran rumit & forcemeats berat di dulang perak', era: 'haute' },
    { id: 'tr-4', text: 'Masa memasak singkat & reneh/puri asli (au naturel)', era: 'nouvelle' },
  ];
  const [traitPick, setTraitPick] = useState<Record<string, 'haute' | 'nouvelle'>>({});
  const [traitChecked, setTraitChecked] = useState(false);

  const activeRows =
    compareSet === 'careme-escoffier' ? TOPIK2_CARE_VS_ESC : TOPIK2_HAUTE_VS_NOUVELLE;

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'banding' | 'visual3d' | 'mini-lab')}
        tabs={[
          { id: 'banding', label: '1. Jadual Banding 2.4', icon: <Layers className="h-4 w-4" /> },
          {
            id: 'visual3d',
            label: '2. Model 3D Haute vs Nouvelle',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
          {
            id: 'mini-lab',
            label: '3. Mini-Lab: Kelaskan Gaya Masakan',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('t2-lab-compare') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'banding' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setCompareSet('haute-nouvelle')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  compareSet === 'haute-nouvelle'
                    ? 'bg-indigo-700 text-white'
                    : 'text-slate-700'
                }`}
              >
                Haute Cuisine vs Nouvelle Cuisine
              </button>
              <button
                type="button"
                onClick={() => setCompareSet('careme-escoffier')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  compareSet === 'careme-escoffier'
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-700'
                }`}
              >
                Klasik (Carême) vs Abad Ke-20 (Escoffier)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTab('visual3d')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              <Box className="h-4 w-4" />
              <span>Banding Pinggan dalam 3D &rarr;</span>
            </button>
          </div>

          <div className="space-y-3">
            {activeRows.map((row) => (
              <div
                key={row.aspect}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 grid grid-cols-1 lg:grid-cols-11 gap-3 items-start"
              >
                <div className="lg:col-span-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                    Dimensi Perbandingan
                  </span>
                  <h4 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                    {row.aspect}
                  </h4>
                </div>
                <div className="lg:col-span-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    {compareSet === 'careme-escoffier' ? 'Carême (Klasik)' : 'Haute / Grande Cuisine'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{row.leftTitle}</p>
                  <p className="mt-1 text-xs text-slate-700 leading-relaxed">{row.leftDetail}</p>
                </div>
                <div className="lg:col-span-4 rounded-xl border border-teal-200 bg-teal-50/70 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                    {compareSet === 'careme-escoffier' ? 'Escoffier (Abad Ke-20)' : 'Nouvelle Cuisine'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{row.rightTitle}</p>
                  <p className="mt-1 text-xs text-slate-700 leading-relaxed">{row.rightDetail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="cuisine-evolution"
          title="Perbandingan 3D: Haute Cuisine (1830) vs Nouvelle Cuisine (1970)"
          subtitle="Klik dulang perak Carême, bot sos roux, pinggan au naturel & sos reduction/puri"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}

      {tab === 'mini-lab' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Mini-Lab 2.4: Kelaskan Ciri Haute Cuisine vs Nouvelle Cuisine
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {traits.map((t) => {
              const sel = traitPick[t.id];
              const isCorrect = traitChecked && sel === t.era;
              const isWrong = traitChecked && sel !== t.era;
              return (
                <div
                  key={t.id}
                  className={`rounded-xl border-2 p-4 space-y-3 ${
                    isCorrect
                      ? 'border-teal-500 bg-teal-50/60'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50/60'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-900">{t.text}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={traitChecked}
                      onClick={() => setTraitPick((p) => ({ ...p, [t.id]: 'haute' }))}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold cursor-pointer ${
                        sel === 'haute'
                          ? 'border-amber-600 bg-amber-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      Haute Cuisine
                    </button>
                    <button
                      type="button"
                      disabled={traitChecked}
                      onClick={() => setTraitPick((p) => ({ ...p, [t.id]: 'nouvelle' }))}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold cursor-pointer ${
                        sel === 'nouvelle'
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      Nouvelle Cuisine
                    </button>
                  </div>
                  {traitChecked && (
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-600" />
                      )}
                      <span>
                        Jawapan tepat:{' '}
                        {t.era === 'haute' ? 'Haute Cuisine (Klasik)' : 'Nouvelle Cuisine (Moden)'}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setTraitPick({});
                setTraitChecked(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Set Semula
            </button>
            <button
              type="button"
              disabled={Object.keys(traitPick).length < traits.length || traitChecked}
              onClick={() => {
                setTraitChecked(true);
                onCompleteActivity('t2-lab-compare');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak &amp; Rekod
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 8: RUMUSAN & PROGRES TOPIK 2
// ============================================================================
export const T2Module8View: React.FC<{
  progress: LearningProgress;
  summary: {
    totalModules: number;
    completedCount: number;
    modulePercent: number;
    total3DParts: number;
    explored3DCount: number;
    totalMindMap: number;
    exploredMindMapCount: number;
    completedActivitiesCount: number;
  };
  onJumpToModule: (id: ModuleId) => void;
  onToggleCompleted: (id: ModuleId) => void;
  onResetProgress: () => void;
  onOpenAssignment: () => void;
}> = ({
  progress,
  summary,
  onJumpToModule,
  onToggleCompleted,
  onResetProgress,
  onOpenAssignment,
}) => {
  const [tab, setTab] = useState<'progres' | 'rumusan'>('progres');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'progres' | 'rumusan')}
        tabs={[
          { id: 'progres', label: '1. Dashboard Progres Topik 2', icon: <TrendingUp className="h-4 w-4" /> },
          { id: 'rumusan', label: '2. Peta Laluan Sejarah Dapur', icon: <History className="h-4 w-4" /> },
        ]}
      />

      {tab === 'progres' && (
        <div className="space-y-4">
          {/* Top Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Modul Selesai</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {summary.completedCount}/{summary.totalModules}
              </p>
              <p className="text-xs text-slate-600 font-mono">{summary.modulePercent}% dicapai</p>
            </div>
            <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Objek 3D Brigade</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {summary.explored3DCount}/{summary.total3DParts}
              </p>
              <p className="text-xs text-slate-600">Komponen diteroka</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Peta Minda &amp; Lab</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {summary.exploredMindMapCount}/{summary.totalMindMap} · {summary.completedActivitiesCount}/5
              </p>
              <p className="text-xs text-slate-600">Nod · Mini-Lab</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Kuiz Nota</p>
              <p className="mt-1 font-display text-xl font-extrabold text-slate-900 tabular-nums">
                MCQ {progress.mcqBestScore ?? '-'}/10 · Padan {progress.matchingBestScore ?? '-'}/6
              </p>
              <p className="text-xs text-slate-600">Skor terbaik</p>
            </div>
          </div>

          {/* Checklist of Topik 2 Modules */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Senarai Semak 8 Modul {TOPIK2_INFO.shortTopic}
              </h3>
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Set Semula Progres Topik 2
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {TOPIK2_MODULES.map((m) => {
                const done = progress.completedModules.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-3 flex items-center justify-between gap-2 ${
                      done ? 'border-teal-300 bg-teal-50/50' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onJumpToModule(m.id)}
                      className="text-left min-w-0 flex-1 cursor-pointer"
                    >
                      <p className="text-xs font-mono font-bold text-indigo-700">
                        Modul {m.number} · {m.slideRefs}
                      </p>
                      <p className="font-display text-sm font-bold text-slate-900 truncate">
                        {m.shortTitle}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleCompleted(m.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        done ? 'bg-teal-700 text-white' : 'border border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {done ? 'Selesai ✓' : 'Tanda'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-600">
                Sudah bersedia menguji kefahaman Topik 2 tanpa melihat jawapan awal?
              </p>
              <button
                type="button"
                onClick={onOpenAssignment}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Buka Latihan Kendiri Topik 2 &amp; Jana PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'rumusan' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-indigo-700" />
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              Intipati Utama Sejarah Dapur Moden (2.1 – 2.4)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {[
              {
                title: '2.1 Evolusi Makan Di Luar',
                text: 'Bermula di taverns purba (1700 S.M.), bar snek thermopolium di Herculaneum (70 M), kedai sup restorantes Monsieur Boulanger (1765), Delmonico’s AS (1827/1832) hingga makanan segera pasca Perang Dunia Kedua.',
              },
              {
                title: '2.2 Kelahiran Dapur Moden',
                text: 'Catherine de’ Medici (1533) mencetuskan Haute Cuisine; Escoffier (1903) mencipta keteraturan saintifik & Brigade de Cuisine; pertengahan abad ke-20 melahirkan Nouvelle Cuisine yang lebih sihat.',
              },
              {
                title: '2.3 13 Tokoh Berpengaruh',
                text: 'Merangkumi perintis Perancis (La Varenne, Carême, Escoffier), pendidikan masakan AS (Delmonico, Julia Child, Alice Waters, Wolfgang Puck) hingga arkitek makanan segera (Ray Kroc, Sanders, Bob Wian, Brinker).',
              },
              {
                title: '2.4 Anjakan Falsafah Masakan',
                text: 'Daripada sos pekat roux, masakan berat dan hiasan seni bina Carême kepada sos reneh (reduction), puri semula jadi, tempoh memasak singkat dan persembahan au naturel.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="font-display text-sm font-extrabold text-indigo-800">{item.title}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
