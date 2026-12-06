import { useCallback, useEffect, useMemo, useState } from 'react';
import { MATCHING_ITEMS, MCQ_QUESTIONS, MIND_MAP_NODES, MODULES, THREE_D_PARTS } from '../data/topik1Data';
import type { FontScale, LearningProgress, ModuleId } from '../types/course';

const PROGRESS_KEY = 'sku20282_topik1_progress_v1';
const FONT_KEY = 'sku20282_font_scale_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  completedModules: [],
  visitedModules: ['modul-1'],
  explored3DParts: [],
  exploredMindMapNodes: ['root'],
  completedActivities: [],
  mcqBestScore: null,
  mcqTotal: MCQ_QUESTIONS.length,
  matchingBestScore: null,
  matchingTotal: MATCHING_ITEMS.length,
  lastVisitedModule: 'modul-1',
};

function loadProgress(): LearningProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      visitedModules: Array.isArray(parsed.visitedModules) ? parsed.visitedModules : ['modul-1'],
      explored3DParts: Array.isArray(parsed.explored3DParts) ? parsed.explored3DParts : [],
      exploredMindMapNodes: Array.isArray(parsed.exploredMindMapNodes)
        ? parsed.exploredMindMapNodes
        : ['root'],
      completedActivities: Array.isArray(parsed.completedActivities)
        ? parsed.completedActivities
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadFontScale(): FontScale {
  try {
    const raw = localStorage.getItem(FONT_KEY);
    if (raw === 'normal' || raw === 'large' || raw === 'xlarge') return raw;
    return 'large';
  } catch {
    return 'large';
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(loadProgress);
  const [fontScale, setFontScale] = useState<FontScale>(loadFontScale);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    try {
      localStorage.setItem(FONT_KEY, fontScale);
    } catch {
      // ignore storage quota
    }
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota
    }
  }, [progress]);

  const visitModule = useCallback((id: ModuleId) => {
    setProgress((prev) => {
      const visited = prev.visitedModules.includes(id)
        ? prev.visitedModules
        : [...prev.visitedModules, id];
      return {
        ...prev,
        visitedModules: visited,
        lastVisitedModule: id,
      };
    });
  }, []);

  const toggleModuleCompleted = useCallback((id: ModuleId) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(id);
      const completedModules = exists
        ? prev.completedModules.filter((m) => m !== id)
        : [...prev.completedModules, id];
      return { ...prev, completedModules };
    });
  }, []);

  const markModuleCompleted = useCallback((id: ModuleId) => {
    setProgress((prev) => {
      if (prev.completedModules.includes(id)) return prev;
      return { ...prev, completedModules: [...prev.completedModules, id] };
    });
  }, []);

  const record3DPartExplored = useCallback((partId: string) => {
    setProgress((prev) => {
      if (prev.explored3DParts.includes(partId)) return prev;
      return { ...prev, explored3DParts: [...prev.explored3DParts, partId] };
    });
  }, []);

  const recordActivity = useCallback((activityId: string) => {
    setProgress((prev) => {
      if (prev.completedActivities.includes(activityId)) return prev;
      return { ...prev, completedActivities: [...prev.completedActivities, activityId] };
    });
  }, []);

  const recordMindMapNode = useCallback((nodeId: string) => {
    setProgress((prev) => {
      if (prev.exploredMindMapNodes.includes(nodeId)) return prev;
      const nextNodes = [...prev.exploredMindMapNodes, nodeId];
      const shouldCompleteMod6 =
        nextNodes.length >= MIND_MAP_NODES.length && !prev.completedModules.includes('modul-6');
      const completedModules: ModuleId[] =
        shouldCompleteMod6
          ? [...prev.completedModules, 'modul-6' as ModuleId]
          : prev.completedModules;
      return {
        ...prev,
        exploredMindMapNodes: nextNodes,
        completedModules,
      };
    });
  }, []);

  const recordMcqScore = useCallback((score: number, total: number) => {
    setProgress((prev) => {
      const best = prev.mcqBestScore === null ? score : Math.max(prev.mcqBestScore, score);
      const passedBoth =
        best >= Math.ceil(total * 0.6) &&
        (prev.matchingBestScore ?? 0) >= Math.ceil(MATCHING_ITEMS.length * 0.6);
      const completedModules: ModuleId[] =
        passedBoth && !prev.completedModules.includes('modul-7')
          ? [...prev.completedModules, 'modul-7' as ModuleId]
          : prev.completedModules;
      return {
        ...prev,
        mcqBestScore: best,
        mcqTotal: total,
        completedModules,
      };
    });
  }, []);

  const recordMatchingScore = useCallback((score: number, total: number) => {
    setProgress((prev) => {
      const best =
        prev.matchingBestScore === null ? score : Math.max(prev.matchingBestScore, score);
      const passedBoth =
        (prev.mcqBestScore ?? 0) >= Math.ceil(MCQ_QUESTIONS.length * 0.6) &&
        best >= Math.ceil(total * 0.6);
      const completedModules: ModuleId[] =
        passedBoth && !prev.completedModules.includes('modul-7')
          ? [...prev.completedModules, 'modul-7' as ModuleId]
          : prev.completedModules;
      return {
        ...prev,
        matchingBestScore: best,
        matchingTotal: total,
        completedModules,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const summary = useMemo(() => {
    const totalModules = MODULES.length;
    const completedCount = progress.completedModules.length;
    const modulePercent = Math.round((completedCount / totalModules) * 100);
    const total3DParts = Object.keys(THREE_D_PARTS).length;
    const explored3DCount = progress.explored3DParts.length;
    const totalMindMap = MIND_MAP_NODES.length;
    const exploredMindMapCount = progress.exploredMindMapNodes.length;
    const completedActivitiesCount = progress.completedActivities.length;
    return {
      totalModules,
      completedCount,
      modulePercent,
      total3DParts,
      explored3DCount,
      totalMindMap,
      exploredMindMapCount,
      completedActivitiesCount,
    };
  }, [progress]);

  return {
    progress,
    summary,
    fontScale,
    setFontScale,
    visitModule,
    toggleModuleCompleted,
    markModuleCompleted,
    record3DPartExplored,
    recordActivity,
    recordMindMapNode,
    recordMcqScore,
    recordMatchingScore,
    resetProgress,
  };
}
