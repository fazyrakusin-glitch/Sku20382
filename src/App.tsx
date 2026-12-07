import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  GraduationCap,
  Layers,
  Menu,
  Send,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { AssignmentModule } from './components/modules/AssignmentModule';
import { SlideLightbox } from './components/common/SlideLightbox';
import {
  Module1View,
  Module2View,
  Module3View,
  Module4View,
  Module5View,
  Module8View,
} from './components/modules/ContentModules';
import { MindMapModule } from './components/modules/MindMapModule';
import { QuizModule } from './components/modules/QuizModule';
import {
  T2Module1View,
  T2Module2View,
  T2Module3View,
  T2Module4View,
  T2Module5View,
  T2Module8View,
} from './components/modules/Topik2Modules';
import { COURSE_INFO, MODULES } from './data/topik1Data';
import {
  TOPIK2_INFO,
  TOPIK2_MATCHING_CATEGORIES,
  TOPIK2_MATCHING_ITEMS,
  TOPIK2_MCQ_QUESTIONS,
  TOPIK2_MIND_MAP_NODES,
  TOPIK2_MINDMAP_TO_MODULE,
  TOPIK2_MODULES,
} from './data/topik2Data';
import { useLearningProgress } from './hooks/useLearningProgress';
import type { FontScale, ModuleId, TopicId } from './types/course';

const FONT_OPTIONS: { id: FontScale; label: string; title: string }[] = [
  { id: 'normal', label: 'A', title: 'Saiz Fon Biasa (16px)' },
  { id: 'large', label: 'A+', title: 'Saiz Fon Besar (18px)' },
  { id: 'xlarge', label: 'A++', title: 'Saiz Fon Sangat Besar (20.5px)' },
];

export default function App() {
  const {
    activeTopic,
    setActiveTopic,
    progress,
    progressMap,
    summary,
    summaryByTopic,
    fontScale,
    setFontScale,
    visitModule,
    toggleModuleCompleted,
    record3DPartExplored,
    recordActivity,
    recordMindMapNode,
    recordMcqScore,
    recordMatchingScore,
    resetProgress,
  } = useLearningProgress();

  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(progress.lastVisitedModule);
  const [showAssignment, setShowAssignment] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const modulesList = activeTopic === 'topik-1' ? MODULES : TOPIK2_MODULES;
  const activeTopicInfo = activeTopic === 'topik-1' ? COURSE_INFO : TOPIK2_INFO;

  const activeIndex = useMemo(
    () => modulesList.findIndex((m) => m.id === activeModuleId),
    [modulesList, activeModuleId]
  );
  const activeModule = modulesList[activeIndex] || modulesList[0];

  const handleSelectTopic = (nextTopic: TopicId) => {
    setActiveTopic(nextTopic);
    setShowAssignment(false);
    setActiveModuleId(progressMap[nextTopic].lastVisitedModule || 'modul-1');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (id: ModuleId) => {
    setShowAssignment(false);
    setActiveModuleId(id);
    visitModule(id);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAssignment = () => {
    setShowAssignment(true);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (activeIndex > 0) handleSelectModule(modulesList[activeIndex - 1].id);
  };

  const handleNext = () => {
    if (activeIndex < modulesList.length - 1) handleSelectModule(modulesList[activeIndex + 1].id);
  };

  const isCompleted = progress.completedModules.includes(activeModule.id);

  const openSlide = (src: string, title: string) => {
    setLightbox({ src, title });
  };

  const moduleIcon = (id: ModuleId) => {
    if (id === 'modul-6') return <GitBranch className="h-4 w-4 shrink-0" />;
    if (id === 'modul-7') return <ClipboardCheck className="h-4 w-4 shrink-0" />;
    if (id === 'modul-8') return <TrendingUp className="h-4 w-4 shrink-0" />;
    return <BookOpen className="h-4 w-4 shrink-0" />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top 3-Zone Header Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
          {/* Left: Brand Wordmark */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Buka menu modul"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-extrabold text-slate-900 truncate whitespace-nowrap">
                  {COURSE_INFO.code} · Studio Interaktif
                </p>
                <p className="hidden sm:block text-xs text-slate-500 truncate whitespace-nowrap">
                  {activeTopicInfo.topic}
                </p>
              </div>
            </div>
          </div>

          {/* Center: Quick View Shortcuts (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => handleSelectModule('modul-1')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                !showAssignment && activeIndex <= 4
                  ? 'text-indigo-800 bg-indigo-50'
                  : 'hover:text-slate-950 hover:bg-slate-100'
              }`}
            >
              Dek &amp; Visual 3D
            </button>
            <button
              type="button"
              onClick={() => handleSelectModule('modul-6')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                !showAssignment && activeModuleId === 'modul-6'
                  ? 'text-amber-800 bg-amber-50'
                  : 'hover:text-slate-950 hover:bg-slate-100'
              }`}
            >
              Peta Minda
            </button>
            <button
              type="button"
              onClick={() => handleSelectModule('modul-7')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                !showAssignment && activeModuleId === 'modul-7'
                  ? 'text-indigo-800 bg-indigo-50'
                  : 'hover:text-slate-950 hover:bg-slate-100'
              }`}
            >
              Kuiz MCQ &amp; Padanan
            </button>
            <button
              type="button"
              onClick={handleOpenAssignment}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                showAssignment
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-amber-900 bg-amber-50 hover:bg-amber-100'
              }`}
            >
              <Send className="h-3.5 w-3.5" />
              <span>Latihan &amp; Telegram</span>
            </button>
          </nav>

          {/* Right: Font Scale Selector (A / A+ / A++) + Progress Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
              role="group"
              aria-label="Pilih saiz fon"
            >
              {FONT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.title}
                  onClick={() => setFontScale(opt.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                    fontScale === opt.id
                      ? 'bg-indigo-700 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleSelectModule('modul-8')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900 hover:bg-teal-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-mono tabular-nums">
                {summary.completedCount}/{summary.totalModules} Modul
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="mx-auto max-w-7xl w-full flex-1 px-4 sm:px-6 py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sidebar Navigation (Topic Switcher + 8 Modules + Compact Progress) */}
        <aside
          className={`${
            mobileNavOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-3 lg:sticky lg:top-19 space-y-4`}
        >
          {/* Topic Selector Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 space-y-1.5 shadow-xs">
            <div className="px-2 pt-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Layers className="h-3.5 w-3.5 text-indigo-700" />
              <span>Pilih Topik Kursus</span>
            </div>
            {(
              [
                {
                  id: 'topik-1' as TopicId,
                  badge: 'Topik 1',
                  title: 'Katering & Hospitaliti',
                },
                {
                  id: 'topik-2' as TopicId,
                  badge: 'Topik 2 · Baharu',
                  title: 'Sejarah Dapur Moden',
                },
              ] as const
            ).map((item) => {
              const selected = activeTopic === item.id;
              const sum = summaryByTopic[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTopic(item.id)}
                  className={`w-full rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-indigo-700 bg-indigo-700 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        selected ? 'text-amber-200' : 'text-indigo-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        selected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {sum.completedCount}/{sum.totalModules}
                    </span>
                  </div>
                  <p className="mt-0.5 font-display text-sm font-extrabold leading-snug">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Compact Progress Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="uppercase tracking-wider text-slate-500">
                Progres {activeTopic === 'topik-1' ? 'Topik 1' : 'Topik 2'}
              </span>
              <span className="font-mono text-teal-800 tabular-nums">{summary.modulePercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-700 transition-all duration-300"
                style={{ width: `${summary.modulePercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
              <span>
                {summary.explored3DCount}/{summary.total3DParts} 3D
              </span>
              <span>·</span>
              <span>{summary.completedActivitiesCount}/5 Lab</span>
              <span>·</span>
              <span>
                {summary.exploredMindMapCount}/{summary.totalMindMap} Nod
              </span>
            </div>
          </div>

          {/* Self-Study Flood Assignment CTA Card */}
          <button
            type="button"
            onClick={handleOpenAssignment}
            className={`w-full rounded-2xl border p-3.5 text-left transition-colors cursor-pointer shadow-xs ${
              showAssignment
                ? 'border-amber-500 bg-amber-600 text-white'
                : 'border-amber-300 bg-amber-50/85 text-slate-900 hover:bg-amber-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  showAssignment ? 'text-amber-100' : 'text-amber-800'
                }`}
              >
                Mod Belajar Sendiri · Banjir
              </span>
              <Send className="h-4 w-4 shrink-0" />
            </div>
            <p className="mt-1 font-display text-sm font-extrabold leading-snug">
              Latihan Kendiri &amp; Hantar Telegram
            </p>
            <p
              className={`mt-0.5 text-xs ${
                showAssignment ? 'text-amber-50' : 'text-slate-700'
              }`}
            >
              Pilih Topik 1 atau Topik 2 · Jawab 25 objektif + 2 struktur &amp; auto jana PDF.
            </p>
          </button>

          {/* 8 Modules List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 space-y-1 shadow-xs">
            <p className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-500">
              8 Modul {activeTopic === 'topik-1' ? 'Topik 1' : 'Topik 2'}
            </p>
            {modulesList.map((m) => {
              const active = !showAssignment && m.id === activeModuleId;
              const done = progress.completedModules.includes(m.id);

              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectModule(m.id)}
                  className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-700 text-white'
                      : done
                      ? 'bg-teal-50/60 text-slate-900 hover:bg-teal-100/70'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : done
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {done && !active ? <CheckCircle2 className="h-3.5 w-3.5" /> : m.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-display text-sm font-bold leading-snug truncate">
                        {m.shortTitle}
                      </span>
                      {m.has3D && (
                        <Box
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-amber-300' : 'text-amber-600'
                          }`}
                          aria-label="Mengandungi Visual 3D"
                        />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Module Main Stage (Compact & Tabbed, Zero Vertical Story Walls) */}
        <main className="lg:col-span-9 space-y-4 min-w-0">
          {showAssignment ? (
            <AssignmentModule
              activeTopic={activeTopic}
              progressByTopic={progressMap}
              summaryByTopic={summaryByTopic}
              onBackToNotes={() => setShowAssignment(false)}
            />
          ) : (
            <>
              {/* Quick Topic Switcher Strip for Mobile + Stage Clarity */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectTopic('topik-1')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeTopic === 'topik-1'
                        ? 'bg-indigo-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Topik 1: Katering &amp; Hospitaliti
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTopic('topik-2')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                      activeTopic === 'topik-2'
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Topik 2: Sejarah Dapur Moden
                  </button>
                </div>
                <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                  Pensyarah: {COURSE_INFO.lecturer}
                </span>
              </div>

              {/* Compact Module Header Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                    {moduleIcon(activeModule.id)}
                    <span>
                      {activeTopic === 'topik-1' ? 'Topik 1' : 'Topik 2'} · Modul {activeModule.number}/
                      {modulesList.length} · {activeModule.slideRefs}
                    </span>
                    {activeModule.has3D && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="text-amber-700">3D Interaktif</span>
                      </>
                    )}
                  </div>
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                    {activeModule.title}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => toggleModuleCompleted(activeModule.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isCompleted
                      ? 'bg-teal-700 text-white hover:bg-teal-800'
                      : 'border-2 border-indigo-700 bg-white text-indigo-800 hover:bg-indigo-50'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isCompleted ? 'Modul Selesai' : 'Tandai Selesai'}</span>
                </button>
              </div>

              {/* Active Interactive Deck: TOPIK 1 */}
              {activeTopic === 'topik-1' && (
                <>
                  {activeModuleId === 'modul-1' && (
                    <Module1View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-2' && (
                    <Module2View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-3' && (
                    <Module3View
                      onOpenSlide={openSlide}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-4' && (
                    <Module4View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-5' && (
                    <Module5View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-6' && (
                    <MindMapModule
                      key="mindmap-topik-1"
                      exploredNodes={progress.exploredMindMapNodes}
                      onExploreNode={recordMindMapNode}
                      onJumpToModule={handleSelectModule}
                    />
                  )}
                  {activeModuleId === 'modul-7' && (
                    <QuizModule
                      key="quiz-topik-1"
                      mcqBestScore={progress.mcqBestScore}
                      matchingBestScore={progress.matchingBestScore}
                      onSaveMcqScore={recordMcqScore}
                      onSaveMatchingScore={recordMatchingScore}
                      onOpenAssignment={handleOpenAssignment}
                    />
                  )}
                  {activeModuleId === 'modul-8' && (
                    <Module8View
                      progress={progress}
                      summary={summary}
                      onJumpToModule={handleSelectModule}
                      onToggleCompleted={toggleModuleCompleted}
                      onResetProgress={resetProgress}
                      onOpenSlide={openSlide}
                      onOpenAssignment={handleOpenAssignment}
                    />
                  )}
                </>
              )}

              {/* Active Interactive Deck: TOPIK 2 */}
              {activeTopic === 'topik-2' && (
                <>
                  {activeModuleId === 'modul-1' && (
                    <T2Module1View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-2' && (
                    <T2Module2View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-3' && (
                    <T2Module3View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-4' && (
                    <T2Module4View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-5' && (
                    <T2Module5View
                      onOpenSlide={openSlide}
                      explored3DParts={progress.explored3DParts}
                      onExplore3DPart={record3DPartExplored}
                      completedActivities={progress.completedActivities}
                      onCompleteActivity={recordActivity}
                    />
                  )}
                  {activeModuleId === 'modul-6' && (
                    <MindMapModule
                      key="mindmap-topik-2"
                      exploredNodes={progress.exploredMindMapNodes}
                      onExploreNode={recordMindMapNode}
                      onJumpToModule={handleSelectModule}
                      nodes={TOPIK2_MIND_MAP_NODES}
                      nodeToModule={TOPIK2_MINDMAP_TO_MODULE}
                      searchPlaceholder="Cari nod sejarah (cth: Escoffier, Boulanger, Nouvelle, Kroc)..."
                    />
                  )}
                  {activeModuleId === 'modul-7' && (
                    <QuizModule
                      key="quiz-topik-2"
                      mcqBestScore={progress.mcqBestScore}
                      matchingBestScore={progress.matchingBestScore}
                      onSaveMcqScore={recordMcqScore}
                      onSaveMatchingScore={recordMatchingScore}
                      onOpenAssignment={handleOpenAssignment}
                      mcqQuestions={TOPIK2_MCQ_QUESTIONS}
                      matchingItems={TOPIK2_MATCHING_ITEMS}
                      matchingCategories={TOPIK2_MATCHING_CATEGORIES}
                      matchingTitle="Padankan Sumbangan Sejarah Dapur Moden dengan Tokoh Tepat"
                      matchingColumnTitle="Lajur B: 6 Tokoh Utama Dapur Moden"
                    />
                  )}
                  {activeModuleId === 'modul-8' && (
                    <T2Module8View
                      progress={progress}
                      summary={summary}
                      onJumpToModule={handleSelectModule}
                      onToggleCompleted={toggleModuleCompleted}
                      onResetProgress={resetProgress}
                      onOpenAssignment={handleOpenAssignment}
                    />
                  )}
                </>
              )}

              {/* Compact Bottom Navigation Footer */}
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Modul Sebelumnya</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleModuleCompleted(activeModule.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{isCompleted ? 'Ditanda selesai' : 'Tanda modul selesai'}</span>
                </button>

                <button
                  type="button"
                  disabled={activeIndex === modulesList.length - 1}
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Modul Seterusnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Lightbox for Full Slide Diagrams */}
      <SlideLightbox
        imageSrc={lightbox?.src || null}
        title={lightbox?.title || ''}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
