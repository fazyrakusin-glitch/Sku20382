import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  Link2,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MATCHING_ITEMS, MCQ_QUESTIONS } from '../../data/topik1Data';
import type { MatchingItem, McqQuestion } from '../../types/course';

interface QuizModuleProps {
  mcqBestScore: number | null;
  matchingBestScore: number | null;
  onSaveMcqScore: (score: number, total: number) => void;
  onSaveMatchingScore: (score: number, total: number) => void;
  onOpenAssignment?: () => void;
  mcqQuestions?: McqQuestion[];
  matchingItems?: MatchingItem[];
  matchingCategories?: { id: string; label: string }[];
  matchingTitle?: string;
  matchingColumnTitle?: string;
}

const DEFAULT_MATCHING_CATEGORIES = [
  { id: 'komersial', label: '1. Katering Komersial' },
  { id: 'pelancongan', label: '2. Katering Industri Pelancongan' },
  { id: 'awam', label: '3. Katering Sektor Awam' },
  { id: 'riadah', label: '4. Makanan dan Riadah' },
  { id: 'kontrak', label: '5. Perkhidmatan Kontrak Makanan' },
  { id: 'francais', label: '6. Francais' },
];

export const QuizModule: React.FC<QuizModuleProps> = ({
  mcqBestScore,
  matchingBestScore,
  onSaveMcqScore,
  onSaveMatchingScore,
  onOpenAssignment,
  mcqQuestions = MCQ_QUESTIONS,
  matchingItems = MATCHING_ITEMS,
  matchingCategories = DEFAULT_MATCHING_CATEGORIES,
  matchingTitle = 'Padankan Contoh Konteks Malaysia dengan Kategori Tepat',
  matchingColumnTitle = 'Lajur B: 6 Kategori Katering Topik 1',
}) => {
  const [activeTab, setActiveTab] = useState<'mcq' | 'matching'>('mcq');

  // --- Bahagian A: MCQ State ---
  const [qIndex, setQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [mcqFinished, setMcqFinished] = useState(false);

  const currentQ = mcqQuestions[qIndex] || mcqQuestions[0];
  const currentSelected = selectedAnswers[currentQ.id];
  const hasAnsweredCurrent = currentSelected !== undefined;

  const currentMcqScore = useMemo(
    () =>
      mcqQuestions.reduce(
        (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [mcqQuestions, selectedAnswers]
  );

  const handleSelectOption = (optIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleNextQuestion = () => {
    setShowHint(false);
    if (qIndex < mcqQuestions.length - 1) {
      setQIndex((i) => i + 1);
    } else {
      setMcqFinished(true);
      onSaveMcqScore(currentMcqScore, mcqQuestions.length);
    }
  };

  const handleResetMcq = () => {
    setSelectedAnswers({});
    setQIndex(0);
    setShowHint(false);
    setMcqFinished(false);
  };

  // --- Bahagian B: Matching State ---
  const [activePromptId, setActivePromptId] = useState<string | null>(matchingItems[0]?.id || null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [matchingChecked, setMatchingChecked] = useState(false);

  const matchingScore = useMemo(
    () =>
      matchingItems.reduce(
        (acc, item) => (pairs[item.id] === item.categoryId ? acc + 1 : acc),
        0
      ),
    [matchingItems, pairs]
  );

  const handleAssignCategory = (categoryId: string) => {
    if (matchingChecked || !activePromptId) return;
    setPairs((prev) => {
      // Remove categoryId if previously assigned to another item so matching stays 1-to-1
      const cleaned: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (v !== categoryId) cleaned[k] = v;
      }
      cleaned[activePromptId] = categoryId;
      return cleaned;
    });

    // Auto advance to next unpaired prompt
    const nextUnpaired = matchingItems.find(
      (item) => item.id !== activePromptId && !pairs[item.id]
    );
    if (nextUnpaired) setActivePromptId(nextUnpaired.id);
  };

  const handleCheckMatching = () => {
    setMatchingChecked(true);
    onSaveMatchingScore(matchingScore, matchingItems.length);
  };

  const handleResetMatching = () => {
    setPairs({});
    setMatchingChecked(false);
    setActivePromptId(matchingItems[0]?.id || null);
  };

  const allPaired = Object.keys(pairs).length === matchingItems.length;

  return (
    <div className="space-y-6">
      {/* Sub-navigation Tabs + Saved Best Scores */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('mcq')}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'mcq'
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            Bahagian A: Kuiz MCQ ({mcqQuestions.length} Soalan)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('matching')}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'matching'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            Bahagian B: Kuiz Padanan ({matchingItems.length} Pasangan)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
          <span className="font-mono tabular-nums">
            Skor Terbaik MCQ:{' '}
            <strong className="text-indigo-800">
              {mcqBestScore !== null ? `${mcqBestScore}/${mcqQuestions.length}` : 'Belum cuba'}
            </strong>
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-mono tabular-nums">
            Skor Terbaik Padanan:{' '}
            <strong className="text-teal-800">
              {matchingBestScore !== null
                ? `${matchingBestScore}/${matchingItems.length}`
                : 'Belum cuba'}
            </strong>
          </span>
        </div>
      </div>

      {/* ================= BAHAGIAN A: MCQ ================= */}
      {activeTab === 'mcq' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
          {!mcqFinished ? (
            <div className="space-y-6">
              {/* Stepper Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  {currentQ.moduleRef}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  Soalan {qIndex + 1} / {mcqQuestions.length}
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-700 transition-all duration-300"
                  style={{ width: `${((qIndex + 1) / mcqQuestions.length) * 100}%` }}
                />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = currentSelected === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  const letters = ['A', 'B', 'C', 'D'];

                  let style =
                    'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40';
                  if (hasAnsweredCurrent) {
                    if (isCorrect) {
                      style = 'border-teal-600 bg-teal-50 text-teal-950';
                    } else if (isPicked) {
                      style = 'border-rose-500 bg-rose-50 text-rose-950';
                    } else {
                      style = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full flex items-start gap-3.5 rounded-xl border-2 p-4 text-left transition-colors ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          hasAnsweredCurrent && isCorrect
                            ? 'bg-teal-700 text-white'
                            : hasAnsweredCurrent && isPicked
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {letters[idx]}
                      </span>
                      <span className="flex-1 text-base font-medium leading-relaxed">{opt}</span>
                      {hasAnsweredCurrent && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" />
                      )}
                      {hasAnsweredCurrent && isPicked && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hint or Explanation */}
              {!hasAnsweredCurrent ? (
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-950 cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4" />
                    <span>{showHint ? 'Tutup Petunjuk' : 'Perlukan Petunjuk?'}</span>
                  </button>
                  {showHint && (
                    <p className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-sm text-amber-900">
                      {currentQ.hint}
                    </p>
                  )}
                </div>
              ) : (
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    currentSelected === currentQ.correctIndex
                      ? 'border-teal-200 bg-teal-50/70 text-teal-950'
                      : 'border-amber-200 bg-amber-50/70 text-amber-950'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {currentSelected === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4.5 w-4.5 text-teal-700" />
                        <span>Jawapan Tepat!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4.5 w-4.5 text-rose-600" />
                        <span>Kurang Tepat — Jawapan Sebenar: {['A', 'B', 'C', 'D'][currentQ.correctIndex]}</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed">{currentQ.explanation}</p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResetMcq}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Mula Semula
                </button>
                <button
                  type="button"
                  disabled={!hasAnsweredCurrent}
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  {qIndex < mcqQuestions.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan MCQ'}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-5">
              <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Keputusan Kuiz Aneka Pilihan
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  {currentMcqScore} / {mcqQuestions.length} Betul
                </h3>
                <p className="mt-2 text-base text-slate-600 max-w-lg mx-auto">
                  {currentMcqScore >= 8
                    ? 'Cemerlang! Kefahaman anda terhadap nota dan konsep topik ini amat kukuh.'
                    : currentMcqScore >= 6
                    ? 'Bagus! Teruskan ke Bahagian B (Padanan) untuk pengukuhan lanjut.'
                    : 'Anda disarankan menyemak semula nota modul atau Peta Minda sebelum mencuba semula.'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetMcq}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Ulang Kuiz MCQ
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('matching')}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Teruskan ke Kuiz Padanan
                </button>
                {onOpenAssignment && (
                  <button
                    type="button"
                    onClick={onOpenAssignment}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Hantar Latihan Kendiri ke Telegram
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= BAHAGIAN B: PADANAN ================= */}
      {activeTab === 'matching' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                {matchingTitle}
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Langkah 1: Pilih satu kad di sebelah kiri. Langkah 2: Klik padanannya di sebelah kanan.
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-teal-800 tabular-nums">
              {Object.keys(pairs).length}/{matchingItems.length} dipadankan
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Real-world Prompts */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Lajur A: Fakta &amp; Ciri
              </p>
              {matchingItems.map((item, idx) => {
                const assignedCatId = pairs[item.id];
                const assignedCat = matchingCategories.find((c) => c.id === assignedCatId);
                const isSelected = activePromptId === item.id && !matchingChecked;
                const isCorrect = matchingChecked && assignedCatId === item.categoryId;
                const isWrong = matchingChecked && assignedCatId !== item.categoryId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => !matchingChecked && setActivePromptId(item.id)}
                    className={`w-full rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                      isCorrect
                        ? 'border-teal-600 bg-teal-50/70'
                        : isWrong
                        ? 'border-rose-500 bg-rose-50/70'
                        : isSelected
                        ? 'border-indigo-700 bg-indigo-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-500">
                        #{idx + 1}
                      </span>
                      {assignedCat && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                            isCorrect
                              ? 'bg-teal-700 text-white'
                              : isWrong
                              ? 'bg-rose-600 text-white'
                              : 'bg-indigo-700 text-white'
                          }`}
                        >
                          <Link2 className="h-3 w-3" />
                          {assignedCat.label}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-slate-900">
                      {item.prompt}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.subLabel}</p>

                    {matchingChecked && (
                      <p className="mt-2 pt-2 border-t border-slate-200/80 text-xs font-medium text-slate-700">
                        {isCorrect ? 'Betul: ' : `Jawapan tepat: ${item.categoryLabel} — `}
                        {item.explanation}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Categories */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {matchingColumnTitle}
              </p>
              {matchingCategories.map((cat) => {
                const usedByEntry = Object.entries(pairs).find(([, v]) => v === cat.id);
                const usedIdx = usedByEntry
                  ? matchingItems.findIndex((m) => m.id === usedByEntry[0]) + 1
                  : null;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    disabled={matchingChecked}
                    onClick={() => handleAssignCategory(cat.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-4 text-left transition-colors ${
                      matchingChecked ? 'cursor-default' : 'cursor-pointer'
                    } ${
                      usedIdx !== null
                        ? 'border-teal-600 bg-teal-50/50 text-teal-950'
                        : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/40'
                    }`}
                  >
                    <span className="font-display text-base font-bold">{cat.label}</span>
                    <span className="font-mono text-xs font-semibold shrink-0">
                      {usedIdx !== null ? (
                        <span className="rounded-md bg-teal-700 px-2 py-1 text-white">
                          Dipadankan #{usedIdx}
                        </span>
                      ) : (
                        <span className="text-slate-400">Klik untuk padan</span>
                      )}
                    </span>
                  </button>
                );
              })}

              {matchingChecked && (
                <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                      Keputusan Kuiz Padanan
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-teal-950 tabular-nums">
                      {matchingScore} / {matchingItems.length} Padanan Tepat
                    </p>
                  </div>
                  {onOpenAssignment && (
                    <button
                      type="button"
                      onClick={onOpenAssignment}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Terus ke Latihan Telegram
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleResetMatching}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Kosongkan Padanan
            </button>
            <button
              type="button"
              disabled={!allPaired || matchingChecked}
              onClick={handleCheckMatching}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Semak Jawapan Padanan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
