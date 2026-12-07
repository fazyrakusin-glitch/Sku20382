import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Box,
  ChevronDown,
  ChevronUp,
  Layers,
  MousePointerClick,
  RotateCcw,
  Scale,
  Waves,
  ZoomIn,
} from 'lucide-react';
import { THREE_D_PARTS } from '../../data/topik1Data';
import { TOPIK2_THREE_D_PARTS } from '../../data/topik2Data';
import type { Scene3DType } from '../../types/course';
import {
  buildAirlineTrayScene,
  buildBanquetHotelScene,
  buildCuisineEvolutionScene,
  buildFranchiseKioskScene,
  buildKitchenBrigadeScene,
  buildWelfareProfitScaleScene,
  PART_FOCUS_CAMERAS,
  type SceneController,
} from './sceneBuilders';
import { createStudioLighting, disposeHierarchy, isSoftwareGl } from './threeUtils';

const ALL_THREE_D_PARTS = { ...THREE_D_PARTS, ...TOPIK2_THREE_D_PARTS };

interface Interactive3DViewerProps {
  sceneType: Scene3DType;
  title: string;
  subtitle: string;
  exploredParts: string[];
  onExplorePart: (partId: string) => void;
}

const SCENE_PART_LISTS: Record<Scene3DType, string[]> = {
  'banquet-hotel': ['bh-table', 'bh-cake', 'bh-cutlery', 'bh-reception', 'bh-bell', 'bh-luggage'],
  'airline-tray': ['at-satay', 'at-sauce', 'at-cover', 'at-cutlery', 'at-base'],
  'franchise-kiosk': ['fk-signage', 'fk-menu', 'fk-counter', 'fk-kitchen'],
  'welfare-profit-scale': ['wp-welfare', 'wp-profit', 'wp-fulcrum'],
  'kitchen-brigade': ['kb-passe', 'kb-saucier', 'kb-garde', 'kb-patissier'],
  'cuisine-evolution': ['ce-classic', 'ce-roux', 'ce-nouvelle', 'ce-puree'],
};

const SCENE_CAMERA_POS: Record<Scene3DType, { cam: [number, number, number]; target: [number, number, number] }> = {
  'banquet-hotel': { cam: [0, 3.6, 6.8], target: [0, 0.9, 0] },
  'airline-tray': { cam: [2.2, 2.55, 3.85], target: [0, 0.45, 0] },
  'franchise-kiosk': { cam: [3.4, 2.8, 5.4], target: [0, 1.0, 0] },
  'welfare-profit-scale': { cam: [0, 2.5, 6.1], target: [0, 1.15, 0] },
  'kitchen-brigade': { cam: [2.8, 3.35, 5.8], target: [0, 0.95, 0.15] },
  'cuisine-evolution': { cam: [0, 3.1, 6.2], target: [0, 0.85, 0.2] },
};

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  sceneType,
  title,
  subtitle,
  exploredParts,
  onExplorePart,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});

  // Smooth camera zoom target state (preallocated Vector3 to avoid GC)
  const zoomGoalRef = useRef({
    active: false,
    cam: new THREE.Vector3(),
    target: new THREE.Vector3(),
  });

  const partIds = SCENE_PART_LISTS[sceneType];
  const [selectedPartId, setSelectedPartId] = useState<string>(partIds[0]);
  const [autoZoomOnClick, setAutoZoomOnClick] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [turbulence, setTurbulence] = useState(false);
  const [menuMode, setMenuMode] = useState<'local' | 'global'>('local');
  const [welfareWeight, setWelfareWeight] = useState(50);
  const [profitWeight, setProfitWeight] = useState(50);
  const [brigadeFlow, setBrigadeFlow] = useState(true);
  const [evolutionFocus, setEvolutionFocus] = useState(50);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const zoomToPart = useCallback((partId: string) => {
    const preset = PART_FOCUS_CAMERAS[partId];
    if (!preset) return;
    zoomGoalRef.current.cam.set(preset.camera[0], preset.camera[1], preset.camera[2]);
    zoomGoalRef.current.target.set(preset.target[0], preset.target[1], preset.target[2]);
    zoomGoalRef.current.active = true;
    requestRenderRef.current();
  }, []);

  // Sync selected part when switching module
  useEffect(() => {
    setSelectedPartId(SCENE_PART_LISTS[sceneType][0]);
    setExploded(false);
    setTurbulence(false);
    setMenuMode('local');
    setWelfareWeight(50);
    setProfitWeight(50);
    setBrigadeFlow(true);
    setEvolutionFocus(50);
    zoomGoalRef.current.active = false;
  }, [sceneType]);

  useEffect(() => {
    controllerRef.current?.setParam('exploded', exploded);
    requestRenderRef.current();
  }, [exploded]);

  useEffect(() => {
    controllerRef.current?.setParam('turbulence', turbulence);
    requestRenderRef.current();
  }, [turbulence]);

  useEffect(() => {
    controllerRef.current?.setParam('menuMode', menuMode);
    requestRenderRef.current();
  }, [menuMode]);

  useEffect(() => {
    controllerRef.current?.setParam('welfareWeight', welfareWeight);
    controllerRef.current?.setParam('profitWeight', profitWeight);
    requestRenderRef.current();
  }, [welfareWeight, profitWeight]);

  useEffect(() => {
    controllerRef.current?.setParam('brigadeFlow', brigadeFlow);
    requestRenderRef.current();
  }, [brigadeFlow]);

  useEffect(() => {
    controllerRef.current?.setParam('evolutionFocus', evolutionFocus);
    requestRenderRef.current();
  }, [evolutionFocus]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    const softGl = isSoftwareGl(renderer);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, softGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = !softGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);

    const studio = createStudioLighting(scene, renderer, softGl);

    const initCam = SCENE_CAMERA_POS[sceneType];
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(initCam.cam[0], initCam.cam[1], initCam.cam[2]);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 1.1;
    controls.maxDistance = 11.5;
    controls.target.set(initCam.target[0], initCam.target[1], initCam.target[2]);
    controls.update();
    controlsRef.current = controls;

    let controller: SceneController;
    if (sceneType === 'banquet-hotel') controller = buildBanquetHotelScene(scene);
    else if (sceneType === 'airline-tray') controller = buildAirlineTrayScene(scene);
    else if (sceneType === 'franchise-kiosk') controller = buildFranchiseKioskScene(scene);
    else if (sceneType === 'kitchen-brigade') controller = buildKitchenBrigadeScene(scene);
    else if (sceneType === 'cuisine-evolution') controller = buildCuisineEvolutionScene(scene);
    else controller = buildWelfareProfitScaleScene(scene);
    controllerRef.current = controller;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    let rafId = 0;
    let lastTime = performance.now();
    let needsRender = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const requestRender = () => {
      needsRender = true;
    };
    requestRenderRef.current = requestRender;

    const onControlStart = () => {
      // Yield auto-zoom immediately if user grabs or zooms manually
      zoomGoalRef.current.active = false;
      needsRender = true;
    };
    const onControlChange = () => {
      needsRender = true;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onPointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(controller.getInteractiveRoots(), true);
      if (hits.length > 0) {
        const hitPart = hits[0].object.userData.partId as string | undefined;
        if (hitPart && ALL_THREE_D_PARTS[hitPart]) {
          setSelectedPartId(hitPart);
          onExplorePart(hitPart);
          zoomToPart(hitPart);
          needsRender = true;
        }
      }
    };

    const onPointerMove = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(controller.getInteractiveRoots(), true);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      needsRender = true;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const startClock = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = (now - startClock) / 1000;

      // Smooth damped zoom-to-part camera transition
      let cameraZooming = false;
      if (zoomGoalRef.current.active) {
        const g = zoomGoalRef.current;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, g.cam.x, 6.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, g.cam.y, 6.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, g.cam.z, 6.5, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, g.target.x, 6.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, g.target.y, 6.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, g.target.z, 6.5, dt);

        const camDist = camera.position.distanceTo(g.cam);
        const tgtDist = controls.target.distanceTo(g.target);
        if (camDist < 0.015 && tgtDist < 0.015) {
          g.active = false;
        } else {
          cameraZooming = true;
        }
      }

      const dampingMoved = controls.update();
      controller.update(dt, elapsed);

      if (!softGl || needsRender || dampingMoved || cameraZooming || turbulence || !reducedMotion) {
        renderer.render(scene, camera);
        needsRender = false;
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeHierarchy(scene);
      studio.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneType]);

  const handleSelectChip = (id: string) => {
    setSelectedPartId(id);
    onExplorePart(id);
    if (autoZoomOnClick) {
      zoomToPart(id);
    }
  };

  const handleResetCamera = () => {
    const p = SCENE_CAMERA_POS[sceneType];
    zoomGoalRef.current.cam.set(p.cam[0], p.cam[1], p.cam[2]);
    zoomGoalRef.current.target.set(p.target[0], p.target[1], p.target[2]);
    zoomGoalRef.current.active = true;
    requestRenderRef.current();
  };

  const activePart = ALL_THREE_D_PARTS[selectedPartId] || ALL_THREE_D_PARTS[partIds[0]];
  const exploredInScene = partIds.filter((id) => exploredParts.includes(id)).length;

  const toneStyle =
    activePart.tone === 'amber'
      ? 'border-amber-200 bg-amber-50/70 text-amber-900'
      : activePart.tone === 'teal'
      ? 'border-teal-200 bg-teal-50/70 text-teal-900'
      : 'border-indigo-200 bg-indigo-50/70 text-indigo-900';

  const balanceStatus =
    welfareWeight > profitWeight + 8
      ? 'Condong ke Sektor Awam (Fokus Kebajikan & Subsidi)'
      : profitWeight > welfareWeight + 8
      ? 'Condong ke Sektor Swasta (Fokus Keuntungan & Pasaran)'
      : 'Seimbang: Tanggungjawab Sosial & Inovasi Komersial';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white">
            <Box className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-slate-900 truncate">{title}</h3>
            <p className="text-xs text-slate-600 truncate">{subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
            {exploredInScene}/{partIds.length} komponen diteroka
          </span>
          <button
            type="button"
            onClick={() => setAutoZoomOnClick((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              autoZoomOnClick
                ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                : 'border-slate-300 bg-white text-slate-600'
            }`}
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span>Auto-Zoom: {autoZoomOnClick ? 'ON' : 'OFF'}</span>
          </button>
          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Pandangan Penuh</span>
          </button>
        </div>
      </div>

      {/* Main Layout: 3D Stage + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative lg:col-span-8 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div
            ref={containerRef}
            className="w-full h-[360px] sm:h-[420px] select-none touch-none"
            aria-label={`Rajah 3D Interaktif: ${title}`}
          />

          {contextLost && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-100 p-6 text-center">
              <p className="text-sm font-medium text-slate-700">
                Paparan 3D terganggu buat sementara. Sila muat semula halaman.
              </p>
            </div>
          )}

          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-xs">
            <MousePointerClick className="h-3.5 w-3.5 text-indigo-700" />
            <span>Seret untuk putar · Klik objek atau nama komponen untuk zoom dekat</span>
          </div>

          <div className="border-t border-slate-200 bg-white px-4 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Kawalan Interaktif Visual 3D
              </span>
              <button
                type="button"
                onClick={() => setControlsOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 cursor-pointer"
              >
                {controlsOpen ? (
                  <>
                    Tutup Kawalan <ChevronDown className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Buka Kawalan <ChevronUp className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>

            {controlsOpen && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                {sceneType === 'banquet-hotel' && (
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      exploded
                        ? 'bg-indigo-700 text-white'
                        : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {exploded ? 'Tutup Cerakin Lapisan' : 'Cerakin Komponen 3D'}
                  </button>
                )}

                {sceneType === 'airline-tray' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setExploded((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        exploded
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      {exploded ? 'Tutup Penutup Terma' : 'Angkat Penutup & Cerakin Dulang'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTurbulence((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        turbulence
                          ? 'bg-amber-600 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Waves className="h-3.5 w-3.5" />
                      {turbulence ? 'Henti Simulasi Turbulens' : 'Uji Kestabilan (Turbulens)'}
                    </button>
                  </>
                )}

                {sceneType === 'franchise-kiosk' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setExploded((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        exploded
                          ? 'bg-indigo-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      {exploded ? 'Cantum Kios' : 'Cerakin Struktur Kios'}
                    </button>
                    <div className="inline-flex rounded-lg border border-slate-300 bg-slate-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => setMenuMode('local')}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          menuMode === 'local'
                            ? 'bg-amber-600 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        Menu Adaptasi Tempatan
                      </button>
                      <button
                        type="button"
                        onClick={() => setMenuMode('global')}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          menuMode === 'global'
                            ? 'bg-teal-700 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        SOP Piawai Global
                      </button>
                    </div>
                  </>
                )}

                {sceneType === 'welfare-profit-scale' && (
                  <div className="w-full space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block rounded-lg border border-teal-200 bg-teal-50/50 px-3 py-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-teal-900">
                          <span>Pemberat Kebajikan &amp; Subsidi (Awam)</span>
                          <span className="font-mono tabular-nums">{welfareWeight}%</span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={100}
                          value={welfareWeight}
                          onChange={(e) => setWelfareWeight(Number(e.target.value))}
                          className="mt-1.5 w-full accent-teal-700 cursor-pointer"
                        />
                      </label>
                      <label className="block rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-amber-900">
                          <span>Tekanan Pasaran &amp; Untung (Swasta)</span>
                          <span className="font-mono tabular-nums">{profitWeight}%</span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={100}
                          value={profitWeight}
                          onChange={(e) => setProfitWeight(Number(e.target.value))}
                          className="mt-1.5 w-full accent-amber-600 cursor-pointer"
                        />
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                        <Scale className="h-3.5 w-3.5 text-indigo-700" />
                        {balanceStatus}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setWelfareWeight(90);
                            setProfitWeight(25);
                            handleSelectChip('wp-welfare');
                          }}
                          className="rounded-md border border-teal-300 bg-teal-50 px-2 py-1 font-semibold text-teal-900 hover:bg-teal-100 cursor-pointer"
                        >
                          Simulasi Hospital (HKL)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setWelfareWeight(25);
                            setProfitWeight(90);
                            handleSelectChip('wp-profit');
                          }}
                          className="rounded-md border border-amber-300 bg-amber-50 px-2 py-1 font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                        >
                          Simulasi Restoran Komersial
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setWelfareWeight(60);
                            setProfitWeight(60);
                            handleSelectChip('wp-fulcrum');
                          }}
                          className="rounded-md border border-indigo-300 bg-indigo-50 px-2 py-1 font-semibold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
                        >
                          Seimbang
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {sceneType === 'kitchen-brigade' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setExploded((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        exploded
                          ? 'bg-indigo-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      {exploded ? 'Cantum Susunan Stesen' : 'Cerakin Stesen Brigade'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBrigadeFlow((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        brigadeFlow
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Waves className="h-3.5 w-3.5" />
                      {brigadeFlow ? 'Aliran Kerja ke Passe: AKTIF' : 'Tunjuk Aliran Kerja Brigade'}
                    </button>
                  </>
                )}

                {sceneType === 'cuisine-evolution' && (
                  <div className="w-full flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setExploded((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        exploded
                          ? 'bg-indigo-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      {exploded ? 'Turunkan Komponen' : 'Cerakin Hidangan & Sos'}
                    </button>

                    <div className="inline-flex rounded-lg border border-slate-300 bg-slate-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEvolutionFocus(15);
                          handleSelectChip('ce-classic');
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          evolutionFocus < 40
                            ? 'bg-amber-600 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        Fokus Haute (1830)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEvolutionFocus(50);
                          handleResetCamera();
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          evolutionFocus >= 40 && evolutionFocus <= 60
                            ? 'bg-indigo-700 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        Banding Serentak
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEvolutionFocus(85);
                          handleSelectChip('ce-nouvelle');
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          evolutionFocus > 60
                            ? 'bg-teal-700 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        Fokus Nouvelle (1970)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Inspector Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between p-5 bg-white">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Klik Nama Komponen untuk Zoom Dekat 3D
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {partIds.map((pid) => {
                  const p = ALL_THREE_D_PARTS[pid];
                  const isActive = pid === selectedPartId;
                  const isSeen = exploredParts.includes(pid);
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => handleSelectChip(pid)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'border-indigo-700 bg-indigo-700 text-white'
                          : isSeen
                          ? 'border-teal-300 bg-teal-50/70 text-teal-900 hover:bg-teal-100'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ZoomIn className="h-3 w-3 shrink-0 opacity-80" />
                      <span>{p.label.split('(')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`rounded-xl border p-4 space-y-2.5 ${toneStyle}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider opacity-85">
                  {activePart.category}
                </span>
                <button
                  type="button"
                  onClick={() => zoomToPart(activePart.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-current/25 px-2 py-0.5 text-[11px] font-bold hover:bg-white/60 cursor-pointer"
                >
                  <ZoomIn className="h-3 w-3" />
                  Zoom Objek
                </button>
              </div>
              <h4 className="font-display text-lg font-bold leading-snug">{activePart.label}</h4>
              <p className="text-sm leading-relaxed opacity-95">{activePart.summary}</p>
              <div className="pt-2 border-t border-current/15">
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                  Konteks Malaysia
                </p>
                <p className="mt-0.5 text-sm font-medium">{activePart.malaysiaExample}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Klik mana-mana nama komponen untuk zum tepat pada rupa bentuk 3D objek tersebut.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
