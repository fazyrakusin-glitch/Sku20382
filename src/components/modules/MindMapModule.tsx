import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  GitBranch,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MIND_MAP_NODES } from '../../data/topik1Data';
import type { AccentTone, MindMapNodeData, ModuleId } from '../../types/course';

interface MindMapModuleProps {
  exploredNodes: string[];
  onExploreNode: (nodeId: string) => void;
  onJumpToModule: (moduleId: ModuleId) => void;
  nodes?: MindMapNodeData[];
  nodeToModule?: Record<string, ModuleId>;
  searchPlaceholder?: string;
}

const DEFAULT_NODE_TO_MODULE: Record<string, ModuleId> = {
  root: 'modul-1',
  asas: 'modul-1',
  komersial: 'modul-2',
  pelancongan: 'modul-2',
  awam: 'modul-3',
  riadah: 'modul-3',
  kontrak: 'modul-4',
  francais: 'modul-4',
  struktur: 'modul-5',
};

const TONE_STYLES: Record<AccentTone, { fill: string; ring: string; badge: string; stroke: string }> = {
  indigo: {
    fill: 'bg-indigo-700 text-white border-indigo-800',
    ring: 'bg-indigo-50 text-indigo-950 border-indigo-300 hover:border-indigo-600',
    badge: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    stroke: '#4338ca',
  },
  teal: {
    fill: 'bg-teal-700 text-white border-teal-800',
    ring: 'bg-teal-50 text-teal-950 border-teal-300 hover:border-teal-600',
    badge: 'text-teal-800 bg-teal-50 border-teal-200',
    stroke: '#0f766e',
  },
  amber: {
    fill: 'bg-amber-600 text-white border-amber-700',
    ring: 'bg-amber-50 text-amber-950 border-amber-300 hover:border-amber-600',
    badge: 'text-amber-800 bg-amber-50 border-amber-200',
    stroke: '#d97706',
  },
};

export const MindMapModule: React.FC<MindMapModuleProps> = ({
  exploredNodes,
  onExploreNode,
  onJumpToModule,
  nodes = MIND_MAP_NODES,
  nodeToModule = DEFAULT_NODE_TO_MODULE,
  searchPlaceholder = 'Cari cabang atau contoh (cth: RMT, ETS, McD, Pelita)...',
}) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || 'root');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoom, setZoom] = useState(1);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) || nodes[0],
    [nodes, selectedId]
  );

  const matchedIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set<string>();
    return new Set(
      nodes
        .filter(
          (n) =>
            n.label.toLowerCase().includes(q) ||
            n.definition.toLowerCase().includes(q) ||
            n.examples.some((ex) => ex.toLowerCase().includes(q)) ||
            n.keyPoints.some((kp) => kp.toLowerCase().includes(q))
        )
        .map((n) => n.id)
    );
  }, [nodes, searchQuery]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onExploreNode(id);
  };

  const rootNode = nodes[0];

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[230px] max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums mr-1">
            {exploredNodes.length}/{nodes.length} nod diteroka
          </span>
          <div className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 text-slate-700 hover:bg-white rounded-md cursor-pointer"
              aria-label="Kecilkan peta minda"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="px-2 font-mono text-xs font-semibold text-slate-700 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 text-slate-700 hover:bg-white rounded-md cursor-pointer"
              aria-label="Besarkan peta minda"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setSearchQuery('');
              }}
              className="p-1.5 text-slate-700 hover:bg-white rounded-md cursor-pointer border-l border-slate-200 ml-0.5"
              aria-label="Set semula paparan"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Map Canvas + Detail Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Map Canvas */}
        <div className="xl:col-span-8 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
              <GitBranch className="h-4 w-4 text-indigo-700" />
              <span>Klik mana-mana nod untuk meneroka cabang nota</span>
            </div>
            {searchQuery.trim() && (
              <span className="text-xs font-semibold text-amber-800">
                {matchedIds.size} padanan ditemui
              </span>
            )}
          </div>

          <div className="mindmap-grid overflow-auto p-4 sm:p-6">
            <div
              className="relative mx-auto transition-transform duration-200 origin-top-left"
              style={{
                width: '900px',
                height: '520px',
                transform: `scale(${zoom})`,
                marginBottom: zoom < 1 ? `${(zoom - 1) * 520}px` : `${(zoom - 1) * 520}px`,
              }}
            >
              {/* Curved Connector Lines */}
              <svg
                width={900}
                height={520}
                viewBox="0 0 900 520"
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
              >
                {nodes.filter((n) => n.parentId === 'root').map((node) => {
                  const mx = (rootNode.x + node.x) / 2;
                  const my = (rootNode.y + node.y) / 2;
                  const isActive = selectedId === node.id || matchedIds.has(node.id);
                  const strokeColor = TONE_STYLES[node.tone].stroke;
                  return (
                    <g key={node.id}>
                      <path
                        d={`M ${rootNode.x} ${rootNode.y} Q ${mx} ${rootNode.y} ${node.x} ${node.y}`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={isActive ? 3.5 : 2}
                        strokeOpacity={isActive ? 0.95 : 0.4}
                        strokeDasharray={isActive ? undefined : '5 4'}
                      />
                      <circle
                        cx={mx}
                        cy={(rootNode.y + my) / 2}
                        r={isActive ? 4 : 0}
                        fill={strokeColor}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Interactive Node Buttons */}
              {nodes.map((node) => {
                const isRoot = node.id === 'root';
                const isSelected = selectedId === node.id;
                const isExplored = exploredNodes.includes(node.id);
                const isMatched = matchedIds.has(node.id);
                const dimmed = searchQuery.trim().length > 0 && !isMatched && !isRoot;
                const tone = TONE_STYLES[node.tone];

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelect(node.id)}
                    style={{
                      left: `${node.x}px`,
                      top: `${node.y}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute rounded-xl border-2 px-3.5 py-2.5 text-left transition-all cursor-pointer shadow-xs ${
                      isRoot ? 'w-[228px] text-center' : 'w-[196px]'
                    } ${isSelected ? tone.fill : tone.ring} ${
                      isMatched ? 'ring-4 ring-amber-300' : ''
                    } ${dimmed ? 'opacity-40' : 'opacity-100'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isSelected ? 'text-white/85' : 'text-slate-500'
                        }`}
                      >
                        {node.shortTag}
                      </span>
                      {isExplored && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-white' : 'text-teal-700'
                          }`}
                        />
                      )}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold leading-tight">
                      {node.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Node Details Panel */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                TONE_STYLES[selectedNode.tone].badge
              }`}
            >
              {selectedNode.slideSource}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Diteroka
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {selectedNode.shortTag}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              {selectedNode.label}
            </h3>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">{selectedNode.definition}</p>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Isi Penting
            </h4>
            <ul className="mt-2 space-y-1.5">
              {selectedNode.keyPoints.map((kp) => (
                <li key={kp} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                  <span>{kp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Contoh &amp; Aplikasi
            </h4>
            <ul className="mt-2 space-y-1.5">
              {selectedNode.examples.map((ex) => (
                <li
                  key={ex}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
                >
                  {ex}
                </li>
              ))}
            </ul>
          </div>

          {nodeToModule[selectedNode.id] && (
            <button
              type="button"
              onClick={() => onJumpToModule(nodeToModule[selectedNode.id])}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              <span>Buka Modul Berkaitan</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
