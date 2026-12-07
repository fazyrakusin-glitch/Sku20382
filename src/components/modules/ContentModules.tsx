import React, { useState } from 'react';
import {
  Award,
  Box,
  Building2,
  Factory,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Layers,
  Plane,
  Popcorn,
  RotateCcw,
  School,
  Ship,
  Sparkles,
  Store,
  TrainFront,
  TrendingUp,
  Utensils,
} from 'lucide-react';
import { CAREER_ROLES, COURSE_INFO, MODULES, SLIDE_GALLERY } from '../../data/topik1Data';
import type { LearningProgress, ModuleId } from '../../types/course';
import { ExtractedFigure } from '../common/SlideLightbox';
import { Interactive3DViewer } from '../three/Interactive3DViewer';
import {
  FlipCompareDeck,
  FranchiseSimulatorLab,
  RmtAndRiadahLab,
  SortCateringHospitalityGame,
} from './InteractiveMiniLabs';

interface SharedModuleProps {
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

// ============================================================================
// MODUL 1: ASAS KATERING & INDUSTRI HOSPITALITI
// ============================================================================
export const Module1View: React.FC<SharedModuleProps> = ({
  onOpenSlide,
  explored3DParts,
  onExplore3DPart,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'konsep' | 'visual3d' | 'cabaran'>('konsep');
  const [focusSide, setFocusSide] = useState<'katering' | 'hospitaliti' | 'pengenalan'>('katering');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'konsep' | 'visual3d' | 'cabaran')}
        tabs={[
          { id: 'konsep', label: '1. Konsep & Visual Sebenar', icon: <Utensils className="h-4 w-4" /> },
          {
            id: 'visual3d',
            label: '2. Model 3D Interaktif',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
          {
            id: 'cabaran',
            label: '3. Cabaran Kelaskan',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('act-mod1-sort') ? '✓' : 'Baru',
          },
        ]}
      />

      {tab === 'konsep' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setFocusSide('katering')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  focusSide === 'katering' ? 'bg-indigo-700 text-white' : 'text-slate-700'
                }`}
              >
                Katering (Kenduri &amp; Acara)
              </button>
              <button
                type="button"
                onClick={() => setFocusSide('hospitaliti')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  focusSide === 'hospitaliti' ? 'bg-teal-700 text-white' : 'text-slate-700'
                }`}
              >
                Industri Hospitaliti (Resort)
              </button>
              <button
                type="button"
                onClick={() => setFocusSide('pengenalan')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  focusSide === 'pengenalan' ? 'bg-amber-600 text-white' : 'text-slate-700'
                }`}
              >
                Gambaran Ekosistem
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTab('visual3d')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              <Box className="h-4 w-4" />
              <span>Terokai dalam 3D &rarr;</span>
            </button>
          </div>

          {focusSide === 'katering' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/src/assets/images/malaysian_wedding_kenduri_1796559009433.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_03_asas_industri.jpg"
                  alt="Jamuan kenduri kahwin dan katering di dewan komuniti Malaysia"
                  caption="Katering Malaysia: Jamuan Perkahwinan & Bufet Dewan Komuniti"
                  sourceLabel="Hidangan Nasi Briyani, Ayam Masak Merah & Rendang dengan pramusaji terlatih"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Definisi</p>
                  <p className="mt-1 text-base font-medium text-slate-900">
                    Penyediaan makanan dan minuman terancang untuk acara khas.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Fokus Utama</p>
                  <p className="mt-1 text-sm text-slate-800">
                    Kualiti &amp; kebersihan makanan, kecekapan perkhidmatan, dan kepuasan pelanggan.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Konteks Malaysia
                  </p>
                  <p className="mt-1 text-sm font-semibold text-amber-950">
                    Jamuan makan majlis perkahwinan di dewan komuniti atau kenduri katering.
                  </p>
                </div>
              </div>
            </div>
          )}

          {focusSide === 'hospitaliti' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/src/assets/images/langkawi_luxury_resort_1796559010159.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_03_asas_industri.jpg"
                  alt="Lobi resort mewah Pulau Langkawi Malaysia"
                  caption="Industri Hospitaliti: Penginapan & Layanan Tetamu di Resort Pulau Langkawi"
                  sourceLabel="Sambutan mesra concierge, penginapan resort & rekreasi pelancongan"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Definisi</p>
                  <p className="mt-1 text-base font-medium text-slate-900">
                    Sektor perkhidmatan yang merangkumi penginapan, makanan &amp; minuman, dan rekreasi.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Ciri Utama</p>
                  <p className="mt-1 text-sm text-slate-800">
                    Berorientasikan perkhidmatan dan mengutamakan pengalaman pelanggan.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Konteks Malaysia
                  </p>
                  <p className="mt-1 text-sm font-semibold text-amber-950">
                    Penginapan di <em>resort</em> Pulau Langkawi atau perkhidmatan di lobi hotel 5 bintang di KL.
                  </p>
                </div>
              </div>
            </div>
          )}

          {focusSide === 'pengenalan' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                <ExtractedFigure
                  src="/assets/pdf-images/slide_01_cover.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_02_pengenalan.jpg"
                  alt="Jamuan bankuet SKU20282"
                  caption="SKU20282 · Fundamentals of Kitchen Operation (2026)"
                  sourceLabel={`Pensyarah: ${COURSE_INFO.lecturer}`}
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <ExtractedFigure
                  src="/assets/pdf-images/ex_pengenalan_kolaj.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_02_pengenalan.jpg"
                  alt="Kolaj Kopitiam, MAS dan Hotel 5 Bintang"
                  caption={COURSE_INFO.overviewSubtitle}
                  aspectClass="aspect-[21/9]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="banquet-hotel"
          title="Rajah 3D Interaktif: Katering Jamuan vs. Lobi Hospitaliti"
          subtitle="Klik meja jamuan, kek bertingkat, kutleri, kaunter hotel, loceng atau bagasi untuk memahami setiap elemen"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}

      {tab === 'cabaran' && (
        <SortCateringHospitalityGame onCompleteActivity={onCompleteActivity} />
      )}
    </div>
  );
};

// ============================================================================
// MODUL 2: KATERING KOMERSIAL & INDUSTRI PELANCONGAN
// ============================================================================
export const Module2View: React.FC<SharedModuleProps> = ({
  onOpenSlide,
  explored3DParts,
  onExplore3DPart,
}) => {
  const [tab, setTab] = useState<'komersial' | 'pelancongan' | 'visual3d'>('komersial');
  const [tier, setTier] = useState<'mewah' | 'kasual' | 'bufet'>('bufet');
  const [transport, setTransport] = useState<'udara' | 'darat' | 'laut'>('udara');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'komersial' | 'pelancongan' | 'visual3d')}
        tabs={[
          { id: 'komersial', label: '1. Katering Komersial', icon: <Store className="h-4 w-4" /> },
          { id: 'pelancongan', label: '2. Industri Pelancongan', icon: <Plane className="h-4 w-4" /> },
          {
            id: 'visual3d',
            label: '3. Model 3D Dulang Penerbangan',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
        ]}
      />

      {tab === 'komersial' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-700 max-w-2xl">
              <strong>Definisi:</strong> Berasaskan keuntungan dan terbuka kepada orang awam merangkumi
              premis kasual hingga mewah serta bufet hotel.
            </p>
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setTier('bufet')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  tier === 'bufet' ? 'bg-teal-700 text-white' : 'text-slate-700'
                }`}
              >
                Bufet Ramadan Hotel
              </button>
              <button
                type="button"
                onClick={() => setTier('mewah')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  tier === 'mewah' ? 'bg-indigo-700 text-white' : 'text-slate-700'
                }`}
              >
                Mewah (Atmosphere 360)
              </button>
              <button
                type="button"
                onClick={() => setTier('kasual')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  tier === 'kasual' ? 'bg-amber-600 text-white' : 'text-slate-700'
                }`}
              >
                Kasual (Restoran Mamak)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              {tier === 'bufet' && (
                <ExtractedFigure
                  src="/src/assets/images/ramadan_hotel_buffet_1796559010731.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_04_komersial.jpg"
                  alt="Bufet Ramadan di hotel terkemuka Malaysia"
                  caption="Hospitaliti Komersial: Bufet Ramadan Hotel Terkemuka"
                  sourceLabel="Stesen satay panggang, kuih-muih bertingkat & lauk tradisional bermusim"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {tier === 'mewah' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_atmosphere360.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_04_komersial.jpg"
                  alt="Atmosphere 360 Menara KL"
                  caption="Mewah: Atmosphere 360, Menara KL"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {tier === 'kasual' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_restoran_mamak.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_04_komersial.jpg"
                  alt="Restoran Mamak Pelita atau Hakim"
                  caption="Kasual & Budaya: Restoran Mamak (Pelita / Hakim)"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
            </div>
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Analisis Segmen Dipilih
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {tier === 'mewah'
                    ? 'Atmosphere 360, Menara Kuala Lumpur'
                    : tier === 'kasual'
                    ? 'Restoran Mamak (Pelita / Hakim)'
                    : 'Bufet Ramadan di Hotel Terkemuka'}
                </h3>
                <p className="text-sm text-slate-700">
                  {tier === 'mewah'
                    ? 'Menawarkan hidangan bermeja mewah dengan pemandangan 360 darjah ibu kota pada harga premium.'
                    : tier === 'kasual'
                    ? 'Premis 24 jam mesra komuniti dengan pusing ganti pelanggan tinggi dan harga berpatutan.'
                    : 'Gabungan katering berskala besar bermusim di sektor hospitaliti hotel untuk menarik orang awam dengan ratusan sajian tempatan.'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-200 p-3">
                  <span className="text-slate-500 font-semibold">Motif Utama</span>
                  <p className="mt-0.5 font-bold text-slate-900">Keuntungan (Profit)</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <span className="text-slate-500 font-semibold">Akses Pelanggan</span>
                  <p className="mt-0.5 font-bold text-slate-900">Terbuka kepada Awam</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'pelancongan' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-700 max-w-2xl">
              <strong>Definisi:</strong> Menyediakan makanan untuk pengangkutan udara, darat &amp; laut
              dengan <strong>standard keselamatan tinggi</strong> dan <strong>ruang terhad</strong>.
            </p>
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setTransport('udara')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  transport === 'udara' ? 'bg-indigo-700 text-white' : 'text-slate-700'
                }`}
              >
                <Plane className="h-3.5 w-3.5" />
                Udara (MAS)
              </button>
              <button
                type="button"
                onClick={() => setTransport('darat')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  transport === 'darat' ? 'bg-teal-700 text-white' : 'text-slate-700'
                }`}
              >
                <TrainFront className="h-3.5 w-3.5" />
                Darat (KTM ETS)
              </button>
              <button
                type="button"
                onClick={() => setTransport('laut')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  transport === 'laut' ? 'bg-amber-600 text-white' : 'text-slate-700'
                }`}
              >
                <Ship className="h-3.5 w-3.5" />
                Laut (Kapal Persiaran)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              {transport === 'udara' && (
                <ExtractedFigure
                  src="/src/assets/images/airline_satay_meal_1796559474092.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_05_pelancongan.jpg"
                  alt="Hidangan Sate Malaysia Airlines dalam kabin pesawat oleh Brahim's SATS"
                  caption="Udara: Brahim's SATS Food Services (Sate Malaysia Airlines)"
                  sourceLabel="Sajian ikonik kelas perniagaan dalam dulang kompak berstandard keselamatan tinggi"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {transport === 'darat' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_ktm_ets.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_05_pelancongan.jpg"
                  alt="Kafe bistro tren KTM ETS"
                  caption="Darat: Kafe Bistro di dalam Tren KTM ETS"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {transport === 'laut' && (
                <ExtractedFigure
                  src="/src/assets/images/cruise_ship_galley_1796559011164.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_05_pelancongan.jpg"
                  alt="Dapur galey kapal persiaran moden"
                  caption="Laut: Dapur Galey Kapal Persiaran (Cruise Ship Catering)"
                  sourceLabel="Susun atur keluli tahan karat padat & dulang anti-gelincir ketika pelayaran"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
            </div>
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Cabaran Kejuruteraan Dapur Pengangkutan
                </p>
                <p className="mt-1 text-sm text-slate-800">
                  {transport === 'udara'
                    ? 'Sajian perlu diporsikan rapi dalam dulang kompak agar mudah dipanaskan dalam galey pesawat sambil mengekalkan keselamatan makanan & piawaian Halal.'
                    : transport === 'darat'
                    ? 'Kaunter bistro di gerabak tren perlu ergonomik untuk ruang sempit dan membolehkan penumpang membeli snek atau hidangan panas sepanjang perjalanan.'
                    : 'Galey kapal persiaran mengurus ribuan sajian harian dengan penyimpanan sejuk terhad di laut serta protokol keselamatan maritim & anti-gelincir.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab('visual3d')}
                className="w-full rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 cursor-pointer"
              >
                Uji Dulang Sate Penerbangan dalam 3D &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="airline-tray"
          title="Rajah 3D Interaktif: Dulang Sajian Udara & Pengangkutan Ruang Terhad"
          subtitle="Angkat penutup terma, uji simulasi turbulens dan klik setiap komponen dulang sate penerbangan"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}
    </div>
  );
};

// ============================================================================
// MODUL 3: SEKTOR AWAM & MAKANAN RIADAH
// ============================================================================
export const Module3View: React.FC<{
  onOpenSlide: (src: string, title: string) => void;
  completedActivities: string[];
  onCompleteActivity: (activityId: string) => void;
}> = ({ onOpenSlide, completedActivities, onCompleteActivity }) => {
  const [tab, setTab] = useState<'konsep' | 'makmal'>('konsep');
  const [topicPick, setTopicPick] = useState<'hkl' | 'rmt' | 'taman' | 'pawagam'>('hkl');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'konsep' | 'makmal')}
        tabs={[
          { id: 'konsep', label: '1. Sektor Awam & Riadah', icon: <School className="h-4 w-4" /> },
          {
            id: 'makmal',
            label: '2. Makmal Dulang RMT & Kios Pantas',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge:
              completedActivities.includes('act-mod3-rmt') &&
              completedActivities.includes('act-mod3-riadah')
                ? '✓'
                : 'Interaktif',
          },
        ]}
      />

      {tab === 'konsep' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'hkl', label: 'Kesihatan (HKL)', icon: <HeartHandshake className="h-4 w-4" /> },
              { id: 'rmt', label: 'Pendidikan (RMT)', icon: <School className="h-4 w-4" /> },
              { id: 'taman', label: 'Taman Tema', icon: <Sparkles className="h-4 w-4" /> },
              { id: 'pawagam', label: 'Pawagam (GSC)', icon: <Popcorn className="h-4 w-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTopicPick(item.id as 'hkl' | 'rmt' | 'taman' | 'pawagam')}
                className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-bold cursor-pointer transition-colors ${
                  topicPick === item.id
                    ? 'border-indigo-700 bg-indigo-50 text-indigo-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              {topicPick === 'hkl' && (
                <ExtractedFigure
                  src="/src/assets/images/hospital_diet_kitchen_1796559011103.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_06_sektor_awam.jpg"
                  alt="Dapur diet terapeutik hospital kerajaan Malaysia"
                  caption="Kesihatan: Dapur Diet Terapeutik Hospital Kuala Lumpur (HKL)"
                  sourceLabel="Pegawai dietetik menyemak dulang berkod warna mengikut preskripsi pesakit"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {topicPick === 'rmt' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_rmt_sekolah.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_06_sektor_awam.jpg"
                  alt="Program RMT Sektor Awam"
                  caption="Pendidikan: Program Rancangan Makanan Tambahan (RMT)"
                  aspectClass="aspect-[4/3]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {topicPick === 'taman' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_sunway_kios.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_07_riadah.jpg"
                  alt="Kios makanan Sunway Lagoon"
                  caption="Taman Tema: Sunway Lagoon / Genting SkyWorlds"
                  aspectClass="aspect-square max-h-[290px]"
                  onOpenSlide={onOpenSlide}
                />
              )}
              {topicPick === 'pawagam' && (
                <ExtractedFigure
                  src="/assets/pdf-images/ex_gsc_popcorn.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_07_riadah.jpg"
                  alt="Bertih jagung pawagam GSC"
                  caption="Pawagam: Bertih Jagung di Panggung Wayang Utama"
                  aspectClass="aspect-square max-h-[290px]"
                  onOpenSlide={onOpenSlide}
                />
              )}
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  {topicPick === 'rmt' || topicPick === 'hkl'
                    ? '3. Katering Sektor Awam · Slaid 6'
                    : '4. Makanan dan Riadah · Slaid 7'}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {topicPick === 'rmt'
                    ? 'Pengurusan Kantin Sekolah (Program RMT)'
                    : topicPick === 'hkl'
                    ? 'Penyediaan Diet Khusus Pesakit (HKL)'
                    : topicPick === 'taman'
                    ? 'Kios Makanan Pantas di Taman Tema'
                    : 'Bertih Jagung & Snek Ringkas Pawagam'}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {topicPick === 'rmt'
                    ? 'Disediakan oleh kerajaan tanpa motif keuntungan, mengutamakan kebajikan dan nutrisi seimbang murid sekolah rendah.'
                    : topicPick === 'hkl'
                    ? 'Hospital kerajaan seperti Hospital Kuala Lumpur (HKL) menyediakan sajian diet khusus mengikut keperluan kesihatan pesakit dengan kawalan sanitasi ketat.'
                    : topicPick === 'taman'
                    ? 'Pengunjung di Sunway Lagoon dan Genting SkyWorlds memerlukan menu ringkas dan servis pantas tanpa beratur panjang.'
                    : 'Di pawagam utama seperti GSC, menu ringkas seperti bertih jagung membolehkan jualan pantas sebelum tayangan bermula.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab('makmal')}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                <Gamepad2 className="h-4 w-4" />
                <span>Cuba Bina Dulang RMT &amp; Uji Kios Riadah &rarr;</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'makmal' && <RmtAndRiadahLab onCompleteActivity={onCompleteActivity} />}
    </div>
  );
};

// ============================================================================
// MODUL 4: KONTRAK MAKANAN & FRANCAIS
// ============================================================================
export const Module4View: React.FC<SharedModuleProps> = ({
  onOpenSlide,
  explored3DParts,
  onExplore3DPart,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'konsep' | 'simulator' | 'visual3d'>('konsep');
  const [focus, setFocus] = useState<'kontrak' | 'francais'>('kontrak');
  const [kontrakVisual, setKontrakVisual] = useState<'institusi' | 'korporat'>('institusi');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'konsep' | 'simulator' | 'visual3d')}
        tabs={[
          { id: 'konsep', label: '1. Kontrak & Francais', icon: <Building2 className="h-4 w-4" /> },
          {
            id: 'simulator',
            label: '2. Simulator Francais',
            icon: <Gamepad2 className="h-4 w-4" />,
            badge: completedActivities.includes('act-mod4-francais') ? '✓' : 'Uji',
          },
          {
            id: 'visual3d',
            label: '3. Model 3D Kios Francais',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
        ]}
      />

      {tab === 'konsep' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setFocus('kontrak')}
                className={`rounded-lg px-4 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  focus === 'kontrak' ? 'bg-indigo-700 text-white' : 'text-slate-700'
                }`}
              >
                5. Perkhidmatan Kontrak Makanan
              </button>
              <button
                type="button"
                onClick={() => setFocus('francais')}
                className={`rounded-lg px-4 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                  focus === 'francais' ? 'bg-amber-600 text-white' : 'text-slate-700'
                }`}
              >
                6. Sistem Francais
              </button>
            </div>

            {focus === 'kontrak' && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setKontrakVisual('institusi')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    kontrakVisual === 'institusi'
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Dewan Makan UiTM/MRSM
                </button>
                <button
                  type="button"
                  onClick={() => setKontrakVisual('korporat')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    kontrakVisual === 'korporat'
                      ? 'bg-indigo-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kafeteria Korporat
                </button>
              </div>
            )}
          </div>

          {focus === 'kontrak' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6">
                {kontrakVisual === 'institusi' ? (
                  <ExtractedFigure
                    src="/src/assets/images/boarding_school_dining_1796559011135.jpg"
                    fullSlideSrc="/assets/pdf-images/slide_08_kontrak.jpg"
                    alt="Dewan makan asrama pelajar UiTM atau MRSM"
                    caption="Kontrak Institusi: Dewan Makan Asrama Universiti & MRSM"
                    sourceLabel="Penyediaan makanan harian berjadual untuk ratusan pelajar mengikut kontrak"
                    aspectClass="aspect-[4/3]"
                    onOpenSlide={onOpenSlide}
                  />
                ) : (
                  <ExtractedFigure
                    src="/assets/pdf-images/ex_kafeteria_korporat.jpg"
                    fullSlideSrc="/assets/pdf-images/slide_08_kontrak.jpg"
                    alt="Kafeteria Korporat dan Industri"
                    caption="Kontrak Korporat & Industri · Slaid 8"
                    aspectClass="aspect-[4/3]"
                    onOpenSlide={onOpenSlide}
                  />
                )}
              </div>

              <div className="lg:col-span-6 space-y-3">
                <p className="text-sm text-slate-700">
                  <strong>Definisi:</strong> Katering yang diurus melalui{' '}
                  <strong>kontrak jangka panjang</strong> dengan organisasi seperti pejabat, kilang,
                  dan universiti.
                </p>
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3">
                  <div className="flex items-center gap-2 font-bold text-indigo-900 text-sm">
                    <Building2 className="h-4 w-4" />
                    <span>Korporat: Kafeteria staf Menara Berkembar Petronas</span>
                  </div>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3">
                  <div className="flex items-center gap-2 font-bold text-teal-900 text-sm">
                    <Factory className="h-4 w-4" />
                    <span>Industri: Kantin kilang Zon Perindustrian Bebas (Bayan Lepas / Shah Alam)</span>
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                  <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                    <GraduationCap className="h-4 w-4" />
                    <span>Institusi: Dewan makan asrama UiTM atau MRSM</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-slate-700">
                <strong>Definisi:</strong> Sistem perniagaan yang menggunakan <strong>jenama</strong>{' '}
                dan operasi seragam serta memerlukan bayaran <strong>yuran francais</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ExtractedFigure
                  src="/assets/pdf-images/ex_mcd_malaysia.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_09_francais.jpg"
                  alt="McDonald's Malaysia Nasi Lemak McD"
                  caption="Gergasi Global: McDonald's Malaysia (Menu Adaptasi: Nasi Lemak McD)"
                  aspectClass="aspect-[16/10]"
                  onOpenSlide={onOpenSlide}
                />
                <ExtractedFigure
                  src="/assets/pdf-images/ex_marrybrown_tealive.jpg"
                  fullSlideSrc="/assets/pdf-images/slide_09_francais.jpg"
                  alt="Marrybrown dan Tealive"
                  caption="Kebanggaan Tempatan: Marrybrown / Tealive di Pentas Dunia"
                  aspectClass="aspect-[16/10]"
                  onOpenSlide={onOpenSlide}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'simulator' && <FranchiseSimulatorLab onCompleteActivity={onCompleteActivity} />}

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="franchise-kiosk"
          title="Rajah 3D Interaktif: Kios Francais Seragam & Stesen Operasi"
          subtitle="Tukar paparan menu (Adaptasi Tempatan vs SOP Global) dan cerakin komponen struktur kios"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}
    </div>
  );
};

// ============================================================================
// MODUL 5: PERBEZAAN STRUKTUR AWAM VS. SWASTA
// ============================================================================
export const Module5View: React.FC<SharedModuleProps> = ({
  onOpenSlide,
  explored3DParts,
  onExplore3DPart,
  completedActivities,
  onCompleteActivity,
}) => {
  const [tab, setTab] = useState<'visual3d' | 'kad'>('visual3d');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'visual3d' | 'kad')}
        tabs={[
          {
            id: 'visual3d',
            label: '1. Neraca 3D Interaktif (Welfare vs Profit)',
            icon: <Box className="h-4 w-4" />,
            badge: '3D',
          },
          {
            id: 'kad',
            label: '2. Kad Imbas & Jadual Slaid 10',
            icon: <Layers className="h-4 w-4" />,
            badge: completedActivities.includes('act-mod5-flip') ? '✓' : '5 Kad',
          },
        ]}
      />

      {tab === 'visual3d' && (
        <Interactive3DViewer
          sceneType="welfare-profit-scale"
          title="Rajah 3D Interaktif: Neraca Keseimbangan Kebajikan (Awam) vs. Keuntungan (Swasta)"
          subtitle="Laraskan gelangsar subsidi & tekanan pasaran atau pilih senario untuk melihat neraca 3D bergerak"
          exploredParts={explored3DParts}
          onExplorePart={onExplore3DPart}
        />
      )}

      {tab === 'kad' && (
        <div className="space-y-4">
          <FlipCompareDeck onCompleteActivity={onCompleteActivity} />
          <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/pdf-images/ex_neraca_awam_swasta.jpg"
                alt="Rajah neraca Welfare vs Profit"
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-lg object-cover border border-slate-200"
              />
              <div>
                <p className="font-display text-sm font-bold text-slate-900">
                  Rujukan Asal Slaid 10: Perbezaan Struktur Sektor Awam vs. Swasta
                </p>
                <p className="text-xs text-slate-600">
                  Lihat gambar rajah penuh daripada slaid kuliah untuk semakan pantas.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenSlide(
                  '/assets/pdf-images/slide_10_perbandingan.jpg',
                  'Slaid 10: Perbezaan Struktur Awam vs Swasta'
                )
              }
              className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer"
            >
              Lihat Slaid 10 Penuh
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODUL 8: RUMUSAN EKOSISTEM, KERJAYA & PROGRES
// ============================================================================
interface Module8Props {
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
  onOpenSlide: (src: string, title: string) => void;
  onOpenAssignment?: () => void;
}

export const Module8View: React.FC<Module8Props> = ({
  progress,
  summary,
  onJumpToModule,
  onToggleCompleted,
  onResetProgress,
  onOpenSlide,
  onOpenAssignment,
}) => {
  const [tab, setTab] = useState<'progres' | 'kerjaya' | 'galeri'>('progres');

  return (
    <div className="space-y-4">
      <DeckTabBar
        activeTab={tab}
        onChange={(id) => setTab(id as 'progres' | 'kerjaya' | 'galeri')}
        tabs={[
          {
            id: 'progres',
            label: '1. Papan Pemuka Progres',
            icon: <TrendingUp className="h-4 w-4" />,
            badge: `${summary.modulePercent}%`,
          },
          { id: 'kerjaya', label: '2. Rumusan & 4 Kerjaya', icon: <Award className="h-4 w-4" /> },
          { id: 'galeri', label: '3. Galeri 11 Slaid PDF', icon: <Layers className="h-4 w-4" /> },
        ]}
      />

      {tab === 'progres' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Jejak Kemajuan Pembelajaran Anda
              </h3>
              <p className="text-xs text-slate-600">
                Semua interaksi 3D, aktiviti mini, peta minda dan markah kuiz direkodkan secara automatik.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenAssignment && (
                <button
                  type="button"
                  onClick={onOpenAssignment}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer"
                >
                  <span>Latihan Kendiri &amp; Hantar Telegram →</span>
                </button>
              )}
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Set Semula Progres
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                Modul Selesai
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {summary.completedCount}/{summary.totalModules}{' '}
                <span className="text-sm text-indigo-700">({summary.modulePercent}%)</span>
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Objek 3D</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {summary.explored3DCount}/{summary.total3DParts}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Peta Minda &amp; Mini-Lab
              </p>
              <p className="mt-1 font-display text-xl font-extrabold text-slate-900 tabular-nums">
                {summary.exploredMindMapCount}/{summary.totalMindMap} · {summary.completedActivitiesCount}/5 Lab
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Skor Kuiz</p>
              <p className="mt-1 font-display text-base font-extrabold text-slate-900 tabular-nums">
                MCQ: {progress.mcqBestScore ?? 0}/{progress.mcqTotal} · Padanan:{' '}
                {progress.matchingBestScore ?? 0}/{progress.matchingTotal}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {MODULES.map((m) => {
              const isDone = progress.completedModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 ${
                    isDone ? 'border-teal-300 bg-teal-50/50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onJumpToModule(m.id)}
                    className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer group"
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                        isDone ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {m.number}
                    </span>
                    <span className="font-display text-sm font-bold text-slate-900 group-hover:text-indigo-700 truncate">
                      {m.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompleted(m.id)}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      isDone
                        ? 'bg-teal-700 text-white'
                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isDone ? 'Selesai ✓' : 'Tanda'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {tab === 'kerjaya' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <ExtractedFigure
            src="/assets/pdf-images/ex_kerjaya_ekosistem.jpg"
            fullSlideSrc="/assets/pdf-images/slide_11_rumusan.jpg"
            alt="Empat kerjaya utama katering dan hospitaliti Malaysia"
            caption="Rumusan Ekosistem: Gabungan Tanggungjawab Sosial (Awam) & Inovasi Komersial (Swasta)"
            aspectClass="aspect-[24/5]"
            onOpenSlide={onOpenSlide}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CAREER_ROLES.map((role) => (
              <div key={role.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  {role.sector}
                </p>
                <h4 className="font-display text-base font-bold text-slate-900">{role.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{role.focus}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'galeri' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
          <p className="text-xs font-semibold text-slate-600">
            Klik mana-mana slaid daripada fail PDF asal untuk paparan penuh:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {SLIDE_GALLERY.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => onOpenSlide(slide.src, slide.label)}
                className="group rounded-xl border border-slate-200 bg-slate-50 overflow-hidden text-left hover:border-indigo-500 cursor-pointer"
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    src={slide.src}
                    alt={slide.label}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="px-2.5 py-1.5 text-xs font-semibold text-slate-800 truncate">
                  {slide.label}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
