import { useCallback, useEffect, useMemo, useState } from 'react';
import { MATCHING_ITEMS, MCQ_QUESTIONS, MIND_MAP_NODES, MODULES, THREE_D_PARTS } from '../data/topik1Data';
import {
  TOPIK2_MATCHING_ITEMS,
  TOPIK2_MCQ_QUESTIONS,
  TOPIK2_MIND_MAP_NODES,
  TOPIK2_MODULES,
  TOPIK2_THREE_D_PARTS,
} from '../data/topik2Data';
import type { FontScale, LearningProgress, ModuleId, TopicId } from '../types/course';

const PROGRESS_KEYS: Record<TopicId, string> = {
  'topik-1': 'sku20282_topik1_progress_v1',
  'topik-2': 'sku20282_topik2_progress_v1',
};
const ACTIVE_TOPIC_KEY = 'sku20282_active_topic_v1';
const FONT_KEY = 'sku20282_font_scale_v1';

function createDefaultProgress(topic: TopicId): LearningProgress {
  const mcqTotal = topic === 'topik-1' ? MCQ_QUESTIONS.length : TOPIK2_MCQ_QUESTIONS.length;
  const matchingTotal =
    topic === 'topik-1' ? MATCHING_ITEMS.length : TOPIK2_MATCHING_ITEMS.length;

  return {
    completedModules: [],
    visitedModules: ['modul-1'],
    explored3DParts: [],
    exploredMindMapNodes: ['root'],
    completedActivities: [],
    mcqBestScore: null,
    mcqTotal,
    matchingBestScore: null,
    matchingTotal,
    lastVisitedModule: 'modul-1',
  };
}

function loadTopicProgress(topic: TopicId): LearningProgress {
  const fallback = createDefaultProgress(topic);
  try {
    const raw = localStorage.getItem(PROGRESS_KEYS[topic]);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...fallback,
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
    return fallback;
  }
}

function loadActiveTopic(): TopicId {
  try {
    const raw = localStorage.getItem(ACTIVE_TOPIC_KEY);
    return raw === 'topik-2' ? 'topik-2' : 'topik-1';
  } catch {
    return 'topik-1';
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

function computeSummary(topic: TopicId, progress: LearningProgress) {
  const modules = topic === 'topik-1' ? MODULES : TOPIK2_MODULES;
  const parts = topic === 'topik-1' ? THREE_D_PARTS : TOPIK2_THREE_D_PARTS;
  const mindMap = topic === 'topik-1' ? MIND_MAP_NODES : TOPIK2_MIND_MAP_NODES;

  const totalModules = modules.length;
  const completedCount = progress.completedModules.length;
  const modulePercent = Math.round((completedCount / totalModules) * 100);
  const total3DParts = Object.keys(parts).length;
  const explored3DCount = progress.explored3DParts.length;
  const totalMindMap = mindMap.length;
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
}

export function useLearningProgress() {
  const [activeTopic, setActiveTopic] = useState<TopicId>(loadActiveTopic);
  const [progressMap, setProgressMap] = useState<Record<TopicId, LearningProgress>>(() => ({
    'topik-1': loadTopicProgress('topik-1'),
    'topik-2': loadTopicProgress('topik-2'),
  }));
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
      localStorage.setItem(ACTIVE_TOPIC_KEY, activeTopic);
    } catch {
      // ignore storage quota
    }
  }, [activeTopic]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEYS['topik-1'], JSON.stringify(progressMap['topik-1']));
      localStorage.setItem(PROGRESS_KEYS['topik-2'], JSON.stringify(progressMap['topik-2']));
    } catch {
      // ignore storage quota
    }
  }, [progressMap]);

  const updateActiveProgress = useCallback(
    (updater: (prev: LearningProgress, topic: TopicId) => LearningProgress) => {
      setProgressMap((prevMap) => ({
        ...prevMap,
        [activeTopic]: updater(prevMap[activeTopic], activeTopic),
      }));
    },
    [activeTopic]
  );

  const visitModule = useCallback(
    (id: ModuleId) => {
      updateActiveProgress((prev) => {
        const visited = prev.visitedModules.includes(id)
          ? prev.visitedModules
          : [...prev.visitedModules, id];
        return {
          ...prev,
          visitedModules: visited,
          lastVisitedModule: id,
        };
      });
    },
    [updateActiveProgress]
  );

  const toggleModuleCompleted = useCallback(
    (id: ModuleId) => {
      updateActiveProgress((prev) => {
        const exists = prev.completedModules.includes(id);
        const completedModules = exists
          ? prev.completedModules.filter((m) => m !== id)
          : [...prev.completedModules, id];
        return { ...prev, completedModules };
      });
    },
    [updateActiveProgress]
  );

  const markModuleCompleted = useCallback(
    (id: ModuleId) => {
      updateActiveProgress((prev) => {
        if (prev.completedModules.includes(id)) return prev;
        return { ...prev, completedModules: [...prev.completedModules, id] };
      });
    },
    [updateActiveProgress]
  );

  const record3DPartExplored = useCallback(
    (partId: string) => {
      updateActiveProgress((prev) => {
        if (prev.explored3DParts.includes(partId)) return prev;
        return { ...prev, explored3DParts: [...prev.explored3DParts, partId] };
      });
    },
    [updateActiveProgress]
  );

  const recordActivity = useCallback(
    (activityId: string) => {
      updateActiveProgress((prev) => {
        if (prev.completedActivities.includes(activityId)) return prev;
        return { ...prev, completedActivities: [...prev.completedActivities, activityId] };
      });
    },
    [updateActiveProgress]
  );

  const recordMindMapNode = useCallback(
    (nodeId: string) => {
      updateActiveProgress((prev, topic) => {
        if (prev.exploredMindMapNodes.includes(nodeId)) return prev;
        const mindMapLen =
          topic === 'topik-1' ? MIND_MAP_NODES.length : TOPIK2_MIND_MAP_NODES.length;
        const nextNodes = [...prev.exploredMindMapNodes, nodeId];
        const shouldCompleteMod6 =
          nextNodes.length >= mindMapLen && !prev.completedModules.includes('modul-6');
        const completedModules: ModuleId[] = shouldCompleteMod6
          ? [...prev.completedModules, 'modul-6' as ModuleId]
          : prev.completedModules;
        return {
          ...prev,
          exploredMindMapNodes: nextNodes,
          completedModules,
        };
      });
    },
    [updateActiveProgress]
  );

  const recordMcqScore = useCallback(
    (score: number, total: number) => {
      updateActiveProgress((prev, topic) => {
        const matchLen =
          topic === 'topik-1' ? MATCHING_ITEMS.length : TOPIK2_MATCHING_ITEMS.length;
        const best = prev.mcqBestScore === null ? score : Math.max(prev.mcqBestScore, score);
        const passedBoth =
          best >= Math.ceil(total * 0.6) &&
          (prev.matchingBestScore ?? 0) >= Math.ceil(matchLen * 0.6);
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
    },
    [updateActiveProgress]
  );

  const recordMatchingScore = useCallback(
    (score: number, total: number) => {
      updateActiveProgress((prev, topic) => {
        const mcqLen =
          topic === 'topik-1' ? MCQ_QUESTIONS.length : TOPIK2_MCQ_QUESTIONS.length;
        const best =
          prev.matchingBestScore === null ? score : Math.max(prev.matchingBestScore, score);
        const passedBoth =
          (prev.mcqBestScore ?? 0) >= Math.ceil(mcqLen * 0.6) &&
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
    },
    [updateActiveProgress]
  );

  const resetProgress = useCallback(() => {
    setProgressMap((prevMap) => ({
      ...prevMap,
      [activeTopic]: createDefaultProgress(activeTopic),
    }));
  }, [activeTopic]);

  const progress = progressMap[activeTopic];

  const summaryByTopic = useMemo(
    () => ({
      'topik-1': computeSummary('topik-1', progressMap['topik-1']),
      'topik-2': computeSummary('topik-2', progressMap['topik-2']),
    }),
    [progressMap]
  );

  const summary = summaryByTopic[activeTopic];

  return {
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
    markModuleCompleted,
    record3DPartExplored,
    recordActivity,
    recordMindMapNode,
    recordMcqScore,
    recordMatchingScore,
    resetProgress,
  };
}
