export type ModuleId =
  | 'modul-1'
  | 'modul-2'
  | 'modul-3'
  | 'modul-4'
  | 'modul-5'
  | 'modul-6'
  | 'modul-7'
  | 'modul-8';

export type FontScale = 'normal' | 'large' | 'xlarge';

export type Scene3DType =
  | 'banquet-hotel'
  | 'airline-tray'
  | 'franchise-kiosk'
  | 'welfare-profit-scale';

export type AccentTone = 'indigo' | 'teal' | 'amber';

export interface ModuleMeta {
  id: ModuleId;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  slideRefs: string;
  accent: AccentTone;
  estimatedMinutes: number;
  has3D: boolean;
}

export interface ThreeDPartInfo {
  id: string;
  label: string;
  category: string;
  summary: string;
  malaysiaExample: string;
  tone: AccentTone;
}

export interface McqQuestion {
  id: string;
  moduleRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
}

export interface MatchingItem {
  id: string;
  prompt: string;
  subLabel: string;
  categoryId: string;
  categoryLabel: string;
  explanation: string;
}

export interface MindMapNodeData {
  id: string;
  label: string;
  shortTag: string;
  parentId: string | null;
  tone: AccentTone;
  slideSource: string;
  definition: string;
  keyPoints: string[];
  examples: string[];
  x: number;
  y: number;
}

export interface LearningProgress {
  completedModules: ModuleId[];
  visitedModules: ModuleId[];
  explored3DParts: string[];
  exploredMindMapNodes: string[];
  completedActivities: string[];
  mcqBestScore: number | null;
  mcqTotal: number;
  matchingBestScore: number | null;
  matchingTotal: number;
  lastVisitedModule: ModuleId;
}
