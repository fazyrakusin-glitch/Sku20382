import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileDown,
  FileText,
  HelpCircle,
  Paperclip,
  RotateCcw,
  Share2,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  ASSIGNMENT_META,
  ASSIGNMENT_TOPICS,
  LECTURER_RECIPIENTS,
  type StudyProgressSnapshot,
  type ValidatedSubmissionResult,
  validateAndFormatAssignment,
} from '../../data/assignmentData';
import {
  type GeneratedAssignmentPdf,
  generateAssignmentPdf,
  triggerPdfDownload,
} from '../../lib/pdfAssignmentReport';
import type { LearningProgress, TopicId } from '../../types/course';

function draftStorageKey(topicId: TopicId): string {
  return topicId === 'topik-1'
    ? 'sku20282_selfstudy_assignment_v1'
    : `sku20282_selfstudy_assignment_${topicId}_v1`;
}

interface AssignmentDraft {
  studentName: string;
  matricId: string;
  classGroup: string;
  customClassGroup: string;
  attendanceStatus: 'kendiri-banjir' | 'kendiri-biasa';
  floodNote: string;
  recipientId: string;
  customRecipientName: string;
  objectiveAnswers: Record<string, number>;
  structuredAnswers: Record<string, string>;
}

interface TopicSummaryShape {
  totalModules: number;
  completedCount: number;
  modulePercent: number;
  total3DParts: number;
  explored3DCount: number;
  totalMindMap: number;
  exploredMindMapCount: number;
  completedActivitiesCount: number;
}

interface AssignmentModuleProps {
  activeTopic: TopicId;
  progressByTopic: Record<TopicId, LearningProgress>;
  summaryByTopic: Record<TopicId, TopicSummaryShape>;
  onBackToNotes: () => void;
}

const DEFAULT_DRAFT: AssignmentDraft = {
  studentName: '',
  matricId: '',
  classGroup: ASSIGNMENT_META.classOptions[0],
  customClassGroup: '',
  attendanceStatus: 'kendiri-banjir',
  floodNote: '',
  recipientId: LECTURER_RECIPIENTS[0].id,
  customRecipientName: '',
  objectiveAnswers: {},
  structuredAnswers: {},
};

function loadDraft(topicId: TopicId, fallbackProfile?: Partial<AssignmentDraft>): AssignmentDraft {
  try {
    const raw = localStorage.getItem(draftStorageKey(topicId));
    if (!raw) {
      return {
        ...DEFAULT_DRAFT,
        studentName: fallbackProfile?.studentName || '',
        matricId: fallbackProfile?.matricId || '',
        classGroup: fallbackProfile?.classGroup || DEFAULT_DRAFT.classGroup,
        customClassGroup: fallbackProfile?.customClassGroup || '',
      };
    }
    const parsed = JSON.parse(raw) as Partial<AssignmentDraft>;
    return {
      ...DEFAULT_DRAFT,
      ...parsed,
      objectiveAnswers:
        parsed.objectiveAnswers && typeof parsed.objectiveAnswers === 'object'
          ? parsed.objectiveAnswers
          : {},
      structuredAnswers:
        parsed.structuredAnswers && typeof parsed.structuredAnswers === 'object'
          ? parsed.structuredAnswers
          : {},
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export const AssignmentModule: React.FC<AssignmentModuleProps> = ({
  activeTopic,
  progressByTopic,
  summaryByTopic,
  onBackToNotes,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<TopicId>(activeTopic);
  const [step, setStep] = useState<'profil' | 'objektif' | 'struktur' | 'hantar'>('profil');
  const [draft, setDraft] = useState<AssignmentDraft>(() => loadDraft(activeTopic));
  const [activeMcqIdx, setActiveMcqIdx] = useState(0);
  const [activeStructIdx, setActiveStructIdx] = useState(0);
  const [showStructHint, setShowStructHint] = useState(false);

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ValidatedSubmissionResult | null>(null);
  const [generatedPdf, setGeneratedPdf] = useState<GeneratedAssignmentPdf | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [nativeShareNotice, setNativeShareNotice] = useState<string | null>(null);

  const topicConfig = ASSIGNMENT_TOPICS[selectedTopic];
  const topicMcqs = topicConfig.mcqs;
  const topicStructured = topicConfig.structured;
  const progress = progressByTopic[selectedTopic];
  const summary = summaryByTopic[selectedTopic];

  useEffect(() => {
    try {
      localStorage.setItem(draftStorageKey(selectedTopic), JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }
  }, [selectedTopic, draft]);

  useEffect(() => {
    if (!generatedPdf) {
      setPdfBlobUrl(null);
      return;
    }
    const url = URL.createObjectURL(generatedPdf.blob);
    setPdfBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [generatedPdf]);

  const handleSwitchTopic = (nextTopic: TopicId) => {
    if (nextTopic === selectedTopic) return;
    const loaded = loadDraft(nextTopic, {
      studentName: draft.studentName,
      matricId: draft.matricId,
      classGroup: draft.classGroup,
      customClassGroup: draft.customClassGroup,
    });
    setSelectedTopic(nextTopic);
    setDraft(loaded);
    setActiveMcqIdx(0);
    setActiveStructIdx(0);
    setShowStructHint(false);
    setSubmitError(null);
    setReceipt(null);
    setGeneratedPdf(null);
    setShowPdfPreview(false);
    setNativeShareNotice(null);
  };

  const resolvedClassGroup =
    draft.classGroup === ASSIGNMENT_META.classOptions[3]
      ? draft.customClassGroup.trim() || 'Lain-lain'
      : draft.classGroup;

  const resolvedRecipientName =
    draft.recipientId === 'lain'
      ? draft.customRecipientName.trim() || 'Pensyarah Kursus SKU20282'
      : LECTURER_RECIPIENTS.find((r) => r.id === draft.recipientId)?.name || 'Pn. Norfazirah Kusin';

  const isProfileValid =
    draft.studentName.trim().length >= 2 &&
    draft.matricId.trim().length >= 2 &&
    resolvedClassGroup.length >= 1;

  const answeredMcqCount = useMemo(
    () => topicMcqs.filter((q) => typeof draft.objectiveAnswers[q.id] === 'number').length,
    [topicMcqs, draft.objectiveAnswers]
  );

  const completedStructCount = useMemo(
    () =>
      topicStructured.filter(
        (p) => (draft.structuredAnswers[p.id] || '').trim().length >= p.minLength
      ).length,
    [topicStructured, draft.structuredAnswers]
  );

  const isAllReady =
    isProfileValid &&
    answeredMcqCount === topicMcqs.length &&
    completedStructCount === topicStructured.length;

  const studyProgressSnapshot: StudyProgressSnapshot = useMemo(
    () => ({
      completedModulesCount: summary.completedCount,
      totalModules: summary.totalModules,
      explored3DCount: summary.explored3DCount,
      total3DParts: summary.total3DParts,
      exploredMindMapCount: summary.exploredMindMapCount,
      totalMindMap: summary.totalMindMap,
      completedActivitiesCount: summary.completedActivitiesCount,
      mcqBestScore: progress.mcqBestScore,
      mcqTotal: progress.mcqTotal,
      matchingBestScore: progress.matchingBestScore,
      matchingTotal: progress.matchingTotal,
    }),
    [progress, summary]
  );

  const isInsideIframe = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  const canNativeSharePdf = useMemo(() => {
    if (!generatedPdf || typeof navigator === 'undefined') return false;
    if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
      return false;
    }
    try {
      return navigator.canShare({ files: [generatedPdf.file] });
    } catch {
      return false;
    }
  }, [generatedPdf]);

  const handleGeneratePdfAndPrepare = () => {
    setSubmitError(null);
    setNativeShareNotice(null);

    if (!isProfileValid) {
      setSubmitError('Sila lengkapkan Nama Penuh dan No. Matrik di Langkah 1 terlebih dahulu.');
      setStep('profil');
      return;
    }
    if (answeredMcqCount < topicMcqs.length) {
      setSubmitError(`Sila jawab kesemua ${topicMcqs.length} soalan objektif di Langkah 2.`);
      setStep('objektif');
      return;
    }
    if (completedStructCount < topicStructured.length) {
      setSubmitError('Sila lengkapkan kedua-dua jawapan soalan struktur di Langkah 3.');
      setStep('struktur');
      return;
    }

    const validation = validateAndFormatAssignment({
      topicId: selectedTopic,
      recipientName: resolvedRecipientName,
      studentName: draft.studentName.trim(),
      matricId: draft.matricId.trim(),
      classGroup: resolvedClassGroup,
      attendanceStatus: draft.attendanceStatus,
      floodNote: draft.floodNote.trim(),
      objectiveAnswers: draft.objectiveAnswers,
      structuredAnswers: draft.structuredAnswers,
      studyProgress: studyProgressSnapshot,
    });

    if (!validation.valid) {
      setSubmitError(validation.error || 'Sila semak semula maklumat dan jawapan anda.');
      return;
    }

    const pdf = generateAssignmentPdf(validation);
    triggerPdfDownload(pdf);
    setReceipt(validation);
    setGeneratedPdf(pdf);
  };

  const handleNativeSharePdf = async () => {
    if (!generatedPdf || !receipt) return;
    setNativeShareNotice(null);

    if (!canNativeSharePdf) {
      triggerPdfDownload(generatedPdf);
      setNativeShareNotice(
        isInsideIframe
          ? `Kongsi fail terus disekat di dalam tetingkap pratonton (iframe). Fail PDF "${generatedPdf.filename}" telah dimuat turun — buka Telegram dan lampirkan fail tersebut, atau buka pautan Shared App terus di Chrome/Safari telefon.`
          : `Pelayar peranti ini tidak menyokong perkongsian fail PDF terus ke aplikasi lain. Fail "${generatedPdf.filename}" telah dimuat turun ke folder Downloads — klik "Buka Aplikasi Telegram", pilih nama ${receipt.recipientName}, tekan ikon klip kertas (📎) dan pilih fail PDF tersebut.`
      );
      return;
    }

    try {
      // Pass ONLY the PDF file (and filename title, NEVER a URL) so Telegram receives a real .pdf document
      await navigator.share({
        title: generatedPdf.filename,
        files: [generatedPdf.file],
      });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      triggerPdfDownload(generatedPdf);
      setNativeShareNotice(
        `Pelayar menyekat perkongsian fail automatik. Fail PDF "${generatedPdf.filename}" telah dimuat turun — buka Telegram, pilih ${receipt.recipientName}, dan tekan ikon klip kertas (📎) untuk melampirkan fail PDF tersebut.`
      );
    }
  };

  const handleCopyReport = async () => {
    if (!receipt?.reportText) return;
    try {
      await navigator.clipboard.writeText(receipt.reportText);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 2500);
    } catch {
      // clipboard blocked
    }
  };

  const handleResetExercise = () => {
    setDraft(DEFAULT_DRAFT);
    setReceipt(null);
    setGeneratedPdf(null);
    setSubmitError(null);
    setNativeShareNotice(null);
    setActiveMcqIdx(0);
    setActiveStructIdx(0);
    setStep('profil');
  };

  const currentMcq = topicMcqs[activeMcqIdx] || topicMcqs[0];
  const currentStruct = topicStructured[activeStructIdx] || topicStructured[0];
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-4">
      {/* Compact Header Banner + Topic Switcher */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/75 px-5 py-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Mod Pembelajaran Kendiri · Kelas Bencana Banjir</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {ASSIGNMENT_META.title} — {topicConfig.topicShortLabel}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 max-w-3xl">
              {topicConfig.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToNotes}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Nota
          </button>
        </div>

        {/* Switch Topik 1 vs Topik 2 for Latihan */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-amber-200/70">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-900 mr-1">
            Pilih Set Latihan:
          </span>
          {(['topik-1', 'topik-2'] as TopicId[]).map((tid) => {
            const active = selectedTopic === tid;
            const label =
              tid === 'topik-1'
                ? 'Topik 1: Katering & Hospitaliti (25 Soalan)'
                : 'Topik 2: Sejarah Dapur Moden (25 Soalan)';
            return (
              <button
                key={tid}
                type="button"
                onClick={() => handleSwitchTopic(tid)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-700 text-white shadow-xs'
                    : 'border border-amber-300 bg-white text-slate-800 hover:bg-amber-100/70'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zero-Scroll 4-Step Tab Navigation */}
      <div className="rounded-2xl border border-slate-200 bg-white p-2 grid grid-cols-2 lg:grid-cols-4 gap-1.5 shadow-xs">
        {[
          {
            id: 'profil' as const,
            label: '1. Maklumat Pelajar',
            badge: isProfileValid ? '✓' : 'Wajib',
            icon: <UserCheck className="h-4 w-4 shrink-0" />,
          },
          {
            id: 'objektif' as const,
            label: '2. Soalan Objektif',
            badge: `${answeredMcqCount}/${topicMcqs.length}`,
            icon: <ClipboardCheck className="h-4 w-4 shrink-0" />,
          },
          {
            id: 'struktur' as const,
            label: '3. Soalan Struktur',
            badge: `${completedStructCount}/${topicStructured.length}`,
            icon: <FileText className="h-4 w-4 shrink-0" />,
          },
          {
            id: 'hantar' as const,
            label: '4. Jana PDF & Telegram',
            badge: generatedPdf ? 'PDF ✓' : isAllReady ? 'Sedia' : 'Semak',
            icon: <FileDown className="h-4 w-4 shrink-0" />,
          },
        ].map((item) => {
          const active = step === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStep(item.id)}
              className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                {item.icon}
                <span className="truncate">{item.label}</span>
              </span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold shrink-0 ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      {submitError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-900 flex items-center gap-2">
          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{submitError}</span>
        </div>
      )}

      {/* ================= LANGKAH 1: PROFIL PELAJAR ================= */}
      {step === 'profil' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Nama Penuh Pelajar *
              </label>
              <input
                id="student-name"
                type="text"
                maxLength={100}
                disabled={Boolean(receipt)}
                value={draft.studentName}
                onChange={(e) => setDraft((d) => ({ ...d, studentName: e.target.value }))}
                placeholder="Contoh: Nurul Aina Binti Ahmad"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="matric-id"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                No. Matrik / ID Pelajar *
              </label>
              <input
                id="matric-id"
                type="text"
                maxLength={40}
                disabled={Boolean(receipt)}
                value={draft.matricId}
                onChange={(e) => setDraft((d) => ({ ...d, matricId: e.target.value }))}
                placeholder="Contoh: SKU2026-0418"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-medium text-slate-900 focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="class-group"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Kelas / Kumpulan *
              </label>
              <select
                id="class-group"
                disabled={Boolean(receipt)}
                value={draft.classGroup}
                onChange={(e) => setDraft((d) => ({ ...d, classGroup: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
              >
                {ASSIGNMENT_META.classOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {draft.classGroup === ASSIGNMENT_META.classOptions[3] && (
                <input
                  type="text"
                  maxLength={40}
                  disabled={Boolean(receipt)}
                  value={draft.customClassGroup}
                  onChange={(e) => setDraft((d) => ({ ...d, customClassGroup: e.target.value }))}
                  placeholder="Nyatakan nama kelas anda"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="attendance-status"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Status Pembelajaran Kendiri
              </label>
              <select
                id="attendance-status"
                disabled={Boolean(receipt)}
                value={draft.attendanceStatus}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    attendanceStatus:
                      e.target.value === 'kendiri-biasa' ? 'kendiri-biasa' : 'kendiri-banjir',
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
              >
                <option value="kendiri-banjir">
                  Hadir Kendiri — Belajar dari Rumah / PPS (Banjir)
                </option>
                <option value="kendiri-biasa">
                  Hadir Kendiri — Ulang Kaji {topicConfig.topicShortLabel}
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="flood-note"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700"
            >
              Catatan Situasi Semasa (Pilihan)
            </label>
            <input
              id="flood-note"
              type="text"
              maxLength={200}
              disabled={Boolean(receipt)}
              value={draft.floodNote}
              onChange={(e) => setDraft((d) => ({ ...d, floodNote: e.target.value }))}
              placeholder="Contoh: Kawasan rumah dinaiki air, belajar menggunakan data telefon."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-600">
              Progres nota interaktif ({summary.completedCount}/{summary.totalModules} modul,{' '}
              {summary.explored3DCount}/{summary.total3DParts} objek 3D) turut dimasukkan ke dalam PDF.
            </p>
            <button
              type="button"
              onClick={() => setStep('objektif')}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 cursor-pointer"
            >
              <span>Teruskan ke Soalan Objektif</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* ================= LANGKAH 2: 25 SOALAN OBJEKTIF ================= */}
      {step === 'objektif' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                {currentMcq.topicTag}
              </span>
              <div className="flex items-center gap-3">
                {answeredMcqCount < topicMcqs.length && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextUnanswered = topicMcqs.findIndex(
                        (q) => typeof draft.objectiveAnswers[q.id] !== 'number'
                      );
                      if (nextUnanswered !== -1) setActiveMcqIdx(nextUnanswered);
                    }}
                    className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                  >
                    Lompat ke Belum Dijawab
                  </button>
                )}
                <span className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                  {answeredMcqCount}/{topicMcqs.length} Dijawab
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {topicMcqs.map((q, idx) => {
                const answered = typeof draft.objectiveAnswers[q.id] === 'number';
                const active = idx === activeMcqIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveMcqIdx(idx)}
                    className={`h-7 min-w-8 px-2 rounded-md font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-indigo-700 text-white'
                        : answered
                        ? 'bg-teal-100 text-teal-900 border border-teal-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {activeMcqIdx + 1}. {currentMcq.question}
          </h3>

          <div className="space-y-2.5">
            {currentMcq.options.map((opt, idx) => {
              const selected = draft.objectiveAnswers[currentMcq.id] === idx;
              const lockedSubmitted = Boolean(receipt);

              const style = selected
                ? 'border-indigo-700 bg-indigo-50 text-indigo-950'
                : lockedSubmitted
                ? 'border-slate-200 bg-slate-50 text-slate-500 opacity-75'
                : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40';

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={lockedSubmitted}
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      objectiveAnswers: { ...d.objectiveAnswers, [currentMcq.id]: idx },
                    }))
                  }
                  className={`w-full flex items-start gap-3 rounded-xl border-2 p-3.5 text-left transition-colors ${
                    lockedSubmitted ? 'cursor-default' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      selected
                        ? 'bg-indigo-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letters[idx]}
                  </span>
                  <span className="flex-1 text-sm sm:text-base font-medium leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() =>
                activeMcqIdx > 0 ? setActiveMcqIdx((i) => i - 1) : setStep('profil')
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{activeMcqIdx > 0 ? `Soalan ${activeMcqIdx}` : 'Maklumat Pelajar'}</span>
            </button>

            {activeMcqIdx < topicMcqs.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveMcqIdx((i) => i + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 cursor-pointer"
              >
                <span>Soalan {activeMcqIdx + 2}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep('struktur')}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                <span>Teruskan ke Soalan Struktur</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* ================= LANGKAH 3: 2 SOALAN STRUKTUR ================= */}
      {step === 'struktur' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {topicStructured.map((item, idx) => {
                const len = (draft.structuredAnswers[item.id] || '').trim().length;
                const ok = len >= item.minLength;
                const active = idx === activeStructIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveStructIdx(idx);
                      setShowStructHint(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-indigo-700 text-white'
                        : ok
                        ? 'bg-teal-100 text-teal-900 border border-teal-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Struktur {idx + 1} {ok ? '✓' : ''}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setShowStructHint((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-950 cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
              <span>{showStructHint ? 'Tutup Panduan Jawapan' : 'Lihat Panduan Jawapan'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              {currentStruct.title}
            </p>
            <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
              {currentStruct.prompt}
            </h3>
            {showStructHint && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
                {currentStruct.hint}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <textarea
              rows={5}
              maxLength={800}
              disabled={Boolean(receipt)}
              value={draft.structuredAnswers[currentStruct.id] || ''}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  structuredAnswers: {
                    ...d.structuredAnswers,
                    [currentStruct.id]: e.target.value,
                  },
                }))
              }
              placeholder="Taip jawapan ringkas dan padat anda di sini..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 leading-relaxed focus:border-indigo-600 focus:outline-none disabled:bg-slate-50"
            />
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>
                Minimum {currentStruct.minLength} aksara ·{' '}
                {(draft.structuredAnswers[currentStruct.id] || '').trim().length >=
                currentStruct.minLength
                  ? 'Memenuhi syarat'
                  : 'Teruskan menulis'}
              </span>
              <span>{(draft.structuredAnswers[currentStruct.id] || '').length}/800</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() =>
                activeStructIdx > 0 ? setActiveStructIdx(0) : setStep('objektif')
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{activeStructIdx > 0 ? 'Struktur 1' : 'Soalan Objektif'}</span>
            </button>

            {activeStructIdx === 0 ? (
              <button
                type="button"
                onClick={() => {
                  setActiveStructIdx(1);
                  setShowStructHint(false);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 cursor-pointer"
              >
                <span>Soalan Struktur 2</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep('hantar')}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                <span>Jana PDF &amp; Hantar Telegram</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* ================= LANGKAH 4: JANA PDF & PILIH NAMA UTK TELEGRAM ================= */}
      {step === 'hantar' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
          {!receipt || !generatedPdf ? (
            <>
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Jana PDF Jawapan &amp; Pilih Nama Pensyarah untuk Telegram
                </h3>
                <p className="text-sm text-slate-600">
                  Pilih nama pensyarah penerima di bawah, kemudian klik butang untuk menjana fail PDF lengkap secara automatik.
                </p>
              </div>

              {/* Lecturer Recipient Selector */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Pilih Nama Pensyarah Penerima Laporan PDF
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {LECTURER_RECIPIENTS.map((rec) => {
                    const selected = draft.recipientId === rec.id;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, recipientId: rec.id }))}
                        className={`rounded-xl border-2 p-3.5 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-indigo-700 bg-indigo-50/70'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                            {rec.name}
                          </span>
                          {selected && (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-700 text-white">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">{rec.role}</p>
                      </button>
                    );
                  })}
                </div>

                {draft.recipientId === 'lain' && (
                  <input
                    type="text"
                    maxLength={100}
                    value={draft.customRecipientName}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, customRecipientName: e.target.value }))
                    }
                    placeholder="Taip nama pensyarah atau kumpulan Telegram penerima"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                )}
              </div>

              {/* Completion Checklist Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div
                  className={`rounded-xl border p-3.5 ${
                    isProfileValid
                      ? 'border-teal-300 bg-teal-50/50'
                      : 'border-amber-300 bg-amber-50/60'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    1. Pelajar
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900 truncate">
                    {draft.studentName.trim() || 'Belum diisi'}
                  </p>
                  <p className="text-xs font-mono text-slate-600 mt-0.5">
                    {draft.matricId.trim() || 'Tiada Matrik'} · {resolvedClassGroup}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3.5 ${
                    answeredMcqCount === topicMcqs.length
                      ? 'border-teal-300 bg-teal-50/50'
                      : 'border-amber-300 bg-amber-50/60'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    2. Soalan Objektif
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-slate-900 tabular-nums">
                    {answeredMcqCount}/{topicMcqs.length} Dijawab
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">Jawapan direkodkan untuk semakan pensyarah</p>
                </div>

                <div
                  className={`rounded-xl border p-3.5 ${
                    completedStructCount === topicStructured.length
                      ? 'border-teal-300 bg-teal-50/50'
                      : 'border-amber-300 bg-amber-50/60'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    3. Struktur &amp; Progres
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-slate-900 tabular-nums">
                    {completedStructCount}/{topicStructured.length} Lengkap
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Nota: {summary.completedCount}/{summary.totalModules} modul · {summary.explored3DCount} 3D
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep('struktur')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Semak Struktur</span>
                </button>

                <button
                  type="button"
                  disabled={!isAllReady}
                  onClick={handleGeneratePdfAndPrepare}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Auto Jana PDF &amp; Sedia Hantar ke {resolvedRecipientName}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Auto-PDF Confirmation Card */}
              <div className="rounded-2xl border border-teal-300 bg-teal-50 p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                        Fail PDF Berjaya Dijana &amp; Dimuat Turun!
                      </p>
                      <h3 className="font-display text-xl font-extrabold text-slate-900">
                        Rekod Latihan Lengkap ({receipt.totalQuestions} Objektif &amp;{' '}
                        {receipt.structuredAnswersList.length} Struktur)
                      </h3>
                      <p className="text-xs font-mono text-slate-700 mt-0.5">
                        Nama Fail: <strong>{generatedPdf.filename}</strong> · Penerima:{' '}
                        <strong>{receipt.recipientName}</strong>
                      </p>
                      <p className="text-xs text-teal-900 mt-1">
                        Jawapan dan markah anda akan disemak oleh pensyarah selepas fail PDF dihantar.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowPdfPreview((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-50 cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      <span>{showPdfPreview ? 'Tutup Pratonton PDF' : 'Pratonton Fail PDF'}</span>
                    </button>

                    {pdfBlobUrl ? (
                      <a
                        href={pdfBlobUrl}
                        download={generatedPdf.filename}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100 cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                        <span>Muat Turun Fail PDF</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => triggerPdfDownload(generatedPdf)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100 cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                        <span>Muat Turun Fail PDF</span>
                      </button>
                    )}
                  </div>
                </div>

                {showPdfPreview && pdfBlobUrl && (
                  <div className="rounded-xl border border-slate-300 bg-white overflow-hidden">
                    <iframe
                      src={pdfBlobUrl}
                      title={`Pratonton ${generatedPdf.filename}`}
                      className="w-full h-[420px]"
                    />
                  </div>
                )}

                {/* Telegram PDF Share Action Bar (NO website link card) */}
                <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                    Hantar Fail PDF Sebenar ke Telegram ({receipt.recipientName})
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleNativeSharePdf}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 cursor-pointer transition-colors"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>Kongsi Fail PDF ke Telegram</span>
                    </button>

                    <a
                      href="https://t.me/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-indigo-700 bg-white px-4 py-2 text-sm font-bold text-indigo-800 hover:bg-indigo-50 transition-colors"
                    >
                      <Paperclip className="h-4 w-4" />
                      <span>Buka Telegram (Lampir Fail PDF)</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyReport}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                    >
                      {copiedReport ? (
                        <>
                          <Check className="h-4 w-4 text-teal-700" />
                          <span>Mesej Disalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Salin Teks Ringkasan</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {canNativeSharePdf ? (
                      <>
                        Klik <strong>Kongsi Fail PDF ke Telegram</strong>, pilih aplikasi Telegram dan pilih nama{' '}
                        <strong>{receipt.recipientName}</strong> untuk menghantar terus dokumen{' '}
                        <code className="font-mono font-semibold">{generatedPdf.filename}</code>.
                      </>
                    ) : (
                      <>
                        Pada pelayar komputer atau mod pratonton iframe, fungsi kongsi fail automatik mungkin disekat. Klik{' '}
                        <strong>Muat Turun Fail PDF</strong>, kemudian tekan{' '}
                        <strong>Buka Telegram (Lampir Fail PDF)</strong>, pilih chat{' '}
                        <strong>{receipt.recipientName}</strong> dan tekan ikon klip kertas (📎) untuk menghantar fail{' '}
                        <code className="font-mono font-semibold">{generatedPdf.filename}</code>.
                      </>
                    )}
                  </p>

                  {nativeShareNotice && (
                    <div className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-950 leading-relaxed">
                      {nativeShareNotice}
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Preview of Summary */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Pratonton Rekod Pilihan Jawapan Anda
                </p>
                <pre className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs font-mono text-slate-800 whitespace-pre-wrap overflow-x-auto max-h-56">
                  {receipt.reportText}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResetExercise}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Buat Latihan Baharu</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToNotes}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
                >
                  <span>Kembali ke Nota Modul</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
