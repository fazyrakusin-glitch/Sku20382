import * as THREE from 'three';
import {
  createCucumberTexture,
  createGroundPlatform,
  createKetupatTexture,
  createPeanutSauceTexture,
  createSatayMeatTexture,
  createSignTexture,
  tagPart,
} from './threeUtils';

export interface SceneController {
  update: (dt: number, elapsed: number) => void;
  setParam: (key: string, value: number | string | boolean) => void;
  getInteractiveRoots: () => THREE.Object3D[];
}

export interface CameraFocusPreset {
  camera: [number, number, number];
  target: [number, number, number];
}

// Per-part close-up camera focus presets so clicking any label or 3D mesh zooms smoothly right to it!
export const PART_FOCUS_CAMERAS: Record<string, CameraFocusPreset> = {
  // Modul 1: banquet-hotel
  'bh-table': { camera: [-1.7, 2.4, 3.8], target: [-1.75, 0.65, 0.15] },
  'bh-cake': { camera: [-1.15, 1.95, 2.15], target: [-1.75, 1.32, 0.15] },
  'bh-cutlery': { camera: [-1.2, 1.85, 2.35], target: [-1.25, 0.95, 0.65] },
  'bh-reception': { camera: [1.8, 2.25, 3.55], target: [1.75, 1.1, -0.1] },
  'bh-bell': { camera: [1.35, 1.65, 1.85], target: [1.35, 1.1, 0.25] },
  'bh-luggage': { camera: [2.85, 1.35, 2.3], target: [2.95, 0.45, 0.45] },

  // Modul 2: airline-tray
  'at-satay': { camera: [0.48, 1.68, 1.95], target: [0.05, 0.48, 0.14] },
  'at-sauce': { camera: [-1.15, 1.55, 1.85], target: [-1.08, 0.46, 0.05] },
  'at-cover': { camera: [0.85, 1.85, 2.25], target: [0.05, 0.68, 0.14] },
  'at-cutlery': { camera: [1.45, 1.55, 1.85], target: [1.15, 0.42, 0.05] },
  'at-base': { camera: [2.1, 2.55, 3.65], target: [0, 0.35, 0] },

  // Modul 4: franchise-kiosk
  'fk-signage': { camera: [0.6, 2.95, 3.85], target: [0, 2.35, 0.4] },
  'fk-menu': { camera: [0.35, 2.0, 1.95], target: [0, 1.56, -0.75] },
  'fk-counter': { camera: [1.65, 1.85, 3.25], target: [0, 0.95, 0.78] },
  'fk-kitchen': { camera: [-2.1, 1.95, 2.2], target: [0, 0.9, -0.58] },

  // Modul 5: welfare-profit-scale
  'wp-welfare': { camera: [-1.75, 1.85, 3.1], target: [-1.72, 1.18, 0] },
  'wp-profit': { camera: [1.75, 1.85, 3.1], target: [1.72, 1.18, 0] },
  'wp-fulcrum': { camera: [0, 2.35, 4.9], target: [0, 1.45, 0] },

  // Topik 2 Modul 2: kitchen-brigade (Sistem Brigade Escoffier)
  'kb-passe': { camera: [0.55, 2.15, 3.65], target: [0, 1.05, 1.25] },
  'kb-saucier': { camera: [-1.35, 2.25, 1.65], target: [-1.55, 0.98, -0.75] },
  'kb-garde': { camera: [-1.6, 2.15, 2.95], target: [-1.7, 0.95, 0.95] },
  'kb-patissier': { camera: [1.55, 2.2, 1.85], target: [1.6, 1.02, -0.55] },

  // Topik 2 Modul 5: cuisine-evolution (Haute Cuisine vs Nouvelle Cuisine)
  'ce-classic': { camera: [-1.45, 2.15, 2.75], target: [-1.55, 0.88, 0.15] },
  'ce-roux': { camera: [-0.75, 1.68, 2.45], target: [-0.85, 0.65, 1.1] },
  'ce-nouvelle': { camera: [1.55, 2.1, 2.75], target: [1.55, 0.78, 0.15] },
  'ce-puree': { camera: [0.85, 1.68, 2.4], target: [0.95, 0.62, 1.05] },
};

// ============================================================================
// 1. MODUL 1: ASAS KATERING & HOSPITALITI (Banquet Table vs. Hotel Reception)
// ============================================================================
export function buildBanquetHotelScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(4.6, 0xeef2ff);
  scene.add(platform);

  const root = new THREE.Group();
  scene.add(root);

  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.03, 5.2),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.4 })
  );
  divider.position.y = 0.015;
  root.add(divider);

  // LEFT SIDE: KATERING
  const banquetGroup = new THREE.Group();
  banquetGroup.position.set(-1.75, 0, 0.15);
  root.add(banquetGroup);

  const tablePart = new THREE.Group();
  const legMat = new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.45, metalness: 0.25 });
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.08, 24), legMat);
  basePlate.position.y = 0.04;
  tablePart.add(basePlate);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.72, 20), legMat);
  pillar.position.y = 0.42;
  tablePart.add(pillar);
  const clothMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75, metalness: 0.02 });
  const clothTop = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.14, 36), clothMat);
  clothTop.position.y = 0.84;
  tablePart.add(clothTop);
  const drapeSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(1.21, 1.32, 0.56, 36, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xe0e7ff, roughness: 0.8, side: THREE.DoubleSide })
  );
  drapeSkirt.position.y = 0.52;
  tablePart.add(drapeSkirt);

  const chairMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4, metalness: 0.5 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.7 });
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const chair = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.36), cushionMat);
    seat.position.y = 0.48;
    chair.add(seat);
    for (const lx of [-0.14, 0.14]) {
      for (const lz of [-0.14, 0.14]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.46, 8), chairMat);
        leg.position.set(lx, 0.23, lz);
        chair.add(leg);
      }
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.05), chairMat);
    back.position.set(0, 0.72, -0.15);
    chair.add(back);
    chair.position.set(Math.cos(ang) * 1.52, 0, Math.sin(ang) * 1.52);
    chair.lookAt(0, 0, 0);
    tablePart.add(chair);
  }
  tagPart(tablePart, 'bh-table');
  banquetGroup.add(tablePart);

  const cakePart = new THREE.Group();
  cakePart.position.y = 0.91;
  const standMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.75 });
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.16, 0.12, 24), standMat);
  stand.position.y = 0.06;
  cakePart.add(stand);

  const cakeCreamMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.6 });
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.3 });
  const tiers = [
    { r: 0.3, h: 0.2, y: 0.22 },
    { r: 0.22, h: 0.18, y: 0.41 },
    { r: 0.14, h: 0.16, y: 0.58 },
  ];
  for (const t of tiers) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(t.r, t.r, t.h, 24), cakeCreamMat);
    body.position.y = t.y;
    cakePart.add(body);
    const rib = new THREE.Mesh(new THREE.TorusGeometry(t.r + 0.005, 0.014, 10, 24), ribbonMat);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = t.y - t.h / 2 + 0.02;
    cakePart.add(rib);
  }
  const topper = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.075, 0),
    new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.25, metalness: 0.5 })
  );
  topper.position.y = 0.73;
  cakePart.add(topper);
  tagPart(cakePart, 'bh-cake');
  banquetGroup.add(cakePart);

  const cutleryPart = new THREE.Group();
  cutleryPart.position.y = 0.92;
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.18, metalness: 0.05 });
  const napkinMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.7 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.05,
    transmission: 0.75,
    thickness: 0.1,
    ior: 1.45,
    transparent: true,
    opacity: 0.85,
  });
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const setting = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.025, 20), plateMat);
    setting.add(plate);
    const napkin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.08), napkinMat);
    napkin.position.y = 0.025;
    setting.add(napkin);
    const goblet = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.015, 0.16, 14), glassMat);
    goblet.position.set(0.17, 0.08, -0.06);
    setting.add(goblet);
    setting.position.set(Math.cos(ang) * 0.82, 0, Math.sin(ang) * 0.82);
    setting.lookAt(0, 0, 0);
    cutleryPart.add(setting);
  }
  tagPart(cutleryPart, 'bh-cutlery');
  banquetGroup.add(cutleryPart);

  // RIGHT SIDE: HOSPITALITI
  const hotelGroup = new THREE.Group();
  hotelGroup.position.set(1.75, 0, 0);
  root.add(hotelGroup);

  const receptionPart = new THREE.Group();
  const deskWoodMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.55, metalness: 0.1 });
  const counterTopMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.2, metalness: 0.08 });
  const deskBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.96, 0.72), deskWoodMat);
  deskBody.position.set(0, 0.48, 0.1);
  receptionPart.add(deskBody);
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.08, 0.84), counterTopMat);
  deskTop.position.set(0, 1.0, 0.1);
  receptionPart.add(deskTop);
  const brassTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.06, 0.74),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 })
  );
  brassTrim.position.set(0, 0.86, 0.1);
  receptionPart.add(brassTrim);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 2.0, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 })
  );
  backWall.position.set(0, 1.0, -0.92);
  receptionPart.add(backWall);

  const hotelSignTex = createSignTexture('HOTEL', 'HOSPITALITI 5 BINTANG', '#1e1b4b', '#f59e0b');
  const hotelSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 0.72),
    new THREE.MeshStandardMaterial({ map: hotelSignTex, roughness: 0.35 })
  );
  hotelSign.position.set(0, 1.48, -0.83);
  receptionPart.add(hotelSign);
  tagPart(receptionPart, 'bh-reception');
  hotelGroup.add(receptionPart);

  const bellPart = new THREE.Group();
  bellPart.position.set(-0.52, 1.04, 0.25);
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.85 });
  const bellBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.03, 20), legMat);
  bellPart.add(bellBase);
  const bellDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    brassMat
  );
  bellDome.position.y = 0.015;
  bellPart.add(bellDome);
  const bellPin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 10), brassMat);
  bellPin.position.y = 0.115;
  bellPart.add(bellPin);
  const tablet = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.025, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.35 })
  );
  tablet.position.set(0.45, 0.012, 0);
  bellPart.add(tablet);
  tagPart(bellPart, 'bh-bell');
  hotelGroup.add(bellPart);

  const luggagePart = new THREE.Group();
  luggagePart.position.set(1.22, 0, 0.45);
  const caseMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.45, metalness: 0.15 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.68, 0.3), caseMat);
  body.position.y = 0.39;
  luggagePart.add(body);
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.6 });
  for (const sx of [-0.15, 0.15]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.7, 0.32), strapMat);
    strap.position.set(sx, 0.39, 0);
    luggagePart.add(strap);
  }
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.04), standMat);
  handleBar.position.set(0, 0.88, -0.06);
  luggagePart.add(handleBar);
  for (const wx of [-0.18, 0.18]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), legMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.045, 0);
    luggagePart.add(wheel);
  }
  tagPart(luggagePart, 'bh-luggage');
  hotelGroup.add(luggagePart);

  let explodeTarget = 0;
  let explodeCur = 0;

  return {
    setParam: (key, val) => {
      if (key === 'exploded') explodeTarget = val ? 1 : 0;
    },
    update: (dt) => {
      explodeCur = THREE.MathUtils.damp(explodeCur, explodeTarget, 5.5, dt);
      cakePart.position.y = 0.91 + explodeCur * 0.65;
      cutleryPart.position.y = 0.92 + explodeCur * 0.32;
      bellPart.position.y = 1.04 + explodeCur * 0.48;
      luggagePart.position.x = 1.22 + explodeCur * 0.42;
    },
    getInteractiveRoots: () => [
      tablePart,
      cakePart,
      cutleryPart,
      receptionPart,
      bellPart,
      luggagePart,
    ],
  };
}

// ============================================================================
// 2. MODUL 2: KATERING INDUSTRI PELANCONGAN (High-Detail 3D Satay & Airline Tray)
// ============================================================================
export function buildAirlineTrayScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(3.8, 0xf0fdfa);
  scene.add(platform);

  const root = new THREE.Group();
  root.position.y = 0.24;
  scene.add(root);

  const satayTex = createSatayMeatTexture();
  const peanutTex = createPeanutSauceTexture();
  const ketupatTex = createKetupatTexture();
  const cucumberTex = createCucumberTexture();

  // 1. Base Tray & White Linen Cloth
  const basePart = new THREE.Group();
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.08 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.35, metalness: 0.25 });
  const linenMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0.0 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.09, 2.25), trayMat);
  basePart.add(deck);
  const linen = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.02, 2.06), linenMat);
  linen.position.y = 0.052;
  basePart.add(linen);
  for (const z of [-1.09, 1.09]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.14, 0.08), rimMat);
    rail.position.set(0, 0.05, z);
    basePart.add(rail);
  }
  for (const x of [-1.69, 1.69]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 2.26), rimMat);
    rail.position.set(x, 0.05, 0);
    basePart.add(rail);
  }
  tagPart(basePart, 'at-base');
  root.add(basePart);

  // 2. Main Dish: Realistic Glazed Satay Skewers + Ketupat + Cucumber + Onion + Lime
  const satayPart = new THREE.Group();
  satayPart.position.set(0.04, 0.07, 0.14);

  // Sculpted Porcelain Plate with raised beveled rim (LatheGeometry)
  const plateProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.56, 0),
    new THREE.Vector2(0.72, 0.045),
    new THREE.Vector2(0.79, 0.09),
    new THREE.Vector2(0.76, 0.105),
    new THREE.Vector2(0.66, 0.055),
    new THREE.Vector2(0.48, 0.03),
    new THREE.Vector2(0, 0.03),
  ];
  const dishMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.14,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
  });
  const plate = new THREE.Mesh(new THREE.LatheGeometry(plateProfile, 40), dishMat);
  satayPart.add(plate);

  // Glossy marinated satay meat material
  const satayMeatMat = new THREE.MeshPhysicalMaterial({
    map: satayTex,
    roughness: 0.34,
    clearcoat: 0.72,
    clearcoatRoughness: 0.24,
  });
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.68 });

  // 3 Detailed Skewers with organic rounded meat chunks & paddle tips
  const skewerConfigs = [
    { z: -0.17, rotY: 0.26, y: 0.115 },
    { z: 0.01, rotY: 0.15, y: 0.135 },
    { z: 0.19, rotY: 0.05, y: 0.115 },
  ];
  skewerConfigs.forEach((cfg, idx) => {
    const skewer = new THREE.Group();
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.013, 1.18, 10), stickMat);
    stick.rotation.z = Math.PI / 2;
    stick.position.x = 0.08;
    skewer.add(stick);

    // Flat bamboo paddle handle
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.038), stickMat);
    handle.position.x = 0.64;
    skewer.add(handle);

    // 5 plump, organic rounded marinated meat pieces threaded tightly together
    for (let m = 0; m < 5; m++) {
      const piece = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 12), satayMeatMat);
      piece.scale.set(1.18, 0.68, 0.94 + (m % 2) * 0.14);
      piece.rotation.y = ((m + idx) * 0.6) % Math.PI;
      piece.position.set(-0.34 + m * 0.135, 0.008, ((m % 2) - 0.5) * 0.014);
      skewer.add(piece);
    }

    skewer.position.set(0.06, cfg.y, cfg.z);
    skewer.rotation.y = cfg.rotY;
    satayPart.add(skewer);
  });

  // Pressed Ketupat Cubes (textured woven rice blocks)
  const ketupatMat = new THREE.MeshStandardMaterial({ map: ketupatTex, roughness: 0.72 });
  const ketupatPositions: [number, number, number, number][] = [
    [-0.38, 0.095, -0.22, 0.12],
    [-0.22, 0.095, -0.29, -0.22],
    [-0.31, 0.195, -0.25, 0.35],
    [-0.08, 0.095, -0.34, 0.08],
  ];
  for (const [kx, ky, kz, kr] of ketupatPositions) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.105, 0.145), ketupatMat);
    cube.position.set(kx, ky, kz);
    cube.rotation.y = kr;
    satayPart.add(cube);
  }

  // Fresh Cucumber Wedges with seed core texture
  const cucFaceMat = new THREE.MeshStandardMaterial({ map: cucumberTex, roughness: 0.38 });
  const cucSideMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45 });
  for (let c = 0; c < 4; c++) {
    const slice = new THREE.Mesh(
      new THREE.CylinderGeometry(0.078, 0.078, 0.028, 18),
      [cucSideMat, cucFaceMat, cucFaceMat]
    );
    slice.position.set(0.12 + c * 0.095, 0.068 + c * 0.012, -0.28 + (c % 2) * 0.05);
    slice.rotation.x = 0.35;
    slice.rotation.z = -0.15;
    satayPart.add(slice);
  }

  // Red Onion Wedges
  const onionMat = new THREE.MeshStandardMaterial({ color: 0xa21caf, roughness: 0.42 });
  for (let o = 0; o < 3; o++) {
    const onionRing = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.018, 10, 18), onionMat);
    onionRing.rotation.x = Math.PI / 2 - 0.3;
    onionRing.position.set(0.32 + o * 0.05, 0.08 + o * 0.015, -0.12 + o * 0.05);
    satayPart.add(onionRing);
  }

  // Fresh Green Lime Half
  const limeSkinMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45 });
  const limeHalf = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    limeSkinMat
  );
  limeHalf.rotation.x = Math.PI;
  limeHalf.position.set(0.46, 0.125, -0.18);
  satayPart.add(limeHalf);

  tagPart(satayPart, 'at-satay');
  root.add(satayPart);

  // 3. Sculpted Bowl of Chunky Kuah Kacang + Sambal Ramekin + Dinner Roll
  const saucePart = new THREE.Group();
  saucePart.position.set(-1.12, 0.07, -0.12);

  const bowlProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.22, 0),
    new THREE.Vector2(0.34, 0.14),
    new THREE.Vector2(0.36, 0.2),
    new THREE.Vector2(0.33, 0.2),
    new THREE.Vector2(0.3, 0.14),
    new THREE.Vector2(0.18, 0.03),
    new THREE.Vector2(0, 0.03),
  ];
  const sauceBowl = new THREE.Mesh(new THREE.LatheGeometry(bowlProfile, 32), dishMat);
  sauceBowl.position.set(0, 0, 0.28);
  saucePart.add(sauceBowl);

  const peanutMat = new THREE.MeshPhysicalMaterial({
    map: peanutTex,
    roughness: 0.28,
    clearcoat: 0.8,
    clearcoatRoughness: 0.15,
  });
  const peanutFill = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.27, 0.04, 26), peanutMat);
  peanutFill.position.set(0, 0.155, 0.28);
  saucePart.add(peanutFill);

  // Crushed peanut garnish mound in center
  const nutMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 });
  for (let n = 0; n < 7; n++) {
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), nutMat);
    const a = (n / 7) * Math.PI * 2;
    nut.position.set(Math.cos(a) * 0.05, 0.18, 0.28 + Math.sin(a) * 0.05);
    saucePart.add(nut);
  }

  // Sambal Ramekin
  const sambalBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.09, 20), dishMat);
  sambalBowl.position.set(0.15, 0.045, -0.28);
  saucePart.add(sambalBowl);
  const sambalFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.03, 18),
    new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.25, clearcoat: 0.7 })
  );
  sambalFill.position.set(0.15, 0.08, -0.28);
  saucePart.add(sambalFill);

  // Warm Golden Dinner Roll on small plate
  const bunPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.025, 22), dishMat);
  bunPlate.position.set(-0.18, 0.015, -0.58);
  saucePart.add(bunPlate);
  const bun = new THREE.Mesh(
    new THREE.SphereGeometry(0.145, 20, 14),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 })
  );
  bun.scale.set(1.15, 0.72, 1);
  bun.position.set(-0.18, 0.1, -0.58);
  saucePart.add(bun);

  tagPart(saucePart, 'at-sauce');
  root.add(saucePart);

  // 4. Thermal Safety Cloche Cover
  const coverPart = new THREE.Group();
  coverPart.position.set(0.04, 0.24, 0.14);
  const clocheMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0e7ff,
    roughness: 0.1,
    metalness: 0.05,
    transmission: 0.7,
    transparent: true,
    opacity: 0.66,
  });
  const clocheDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.76, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.48),
    clocheMat
  );
  clocheDome.scale.set(1, 0.52, 1);
  coverPart.add(clocheDome);
  const handleKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.06, 0.075, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.3, metalness: 0.4 })
  );
  handleKnob.position.y = 0.4;
  coverPart.add(handleKnob);
  tagPart(coverPart, 'at-cover');
  root.add(coverPart);

  // 5. Compact Cutlery Pack & Shakers
  const cutleryPart = new THREE.Group();
  cutleryPart.position.set(1.15, 0.07, 0.08);
  const napkinRoll = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.085, 0.94),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 })
  );
  napkinRoll.position.set(0, 0.045, 0.22);
  cutleryPart.add(napkinRoll);
  const band = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.095, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.45 })
  );
  band.position.set(0, 0.048, 0.22);
  cutleryPart.add(band);

  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  // Fork with handle + 4 tines
  const forkHandle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, 0.5), steelMat);
  forkHandle.position.set(-0.1, 0.1, 0.24);
  cutleryPart.add(forkHandle);
  for (let t = -1.5; t <= 1.5; t += 1) {
    const tine = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.012, 0.16), steelMat);
    tine.position.set(-0.1 + t * 0.014, 0.1, -0.08);
    cutleryPart.add(tine);
  }
  // Spoon with oval bowl
  const spoonHandle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, 0.5), steelMat);
  spoonHandle.position.set(0.1, 0.1, 0.24);
  cutleryPart.add(spoonHandle);
  const spoonBowl = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), steelMat);
  spoonBowl.scale.set(0.85, 0.26, 1.35);
  spoonBowl.position.set(0.1, 0.1, -0.05);
  cutleryPart.add(spoonBowl);

  // Porcelain Salt & Pepper Shakers
  for (const sx of [-0.14, 0.14]) {
    const shaker = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.085, 0.24, 18), dishMat);
    shaker.position.set(sx, 0.12, -0.56);
    cutleryPart.add(shaker);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.03, 18), steelMat);
    cap.position.set(sx, 0.25, -0.56);
    cutleryPart.add(cap);
  }
  tagPart(cutleryPart, 'at-cutlery');
  root.add(cutleryPart);

  let openCover = 0;
  let openCur = 0;
  let turbulence = false;

  return {
    setParam: (key, val) => {
      if (key === 'exploded') openCover = val ? 1 : 0;
      if (key === 'turbulence') turbulence = Boolean(val);
    },
    update: (dt, elapsed) => {
      openCur = THREE.MathUtils.damp(openCur, openCover, 5.5, dt);
      coverPart.position.y = 0.24 + openCur * 0.92;
      satayPart.position.y = 0.07 + openCur * 0.22;
      saucePart.position.y = 0.07 + openCur * 0.14;
      cutleryPart.position.y = 0.07 + openCur * 0.14;

      const targetRoll = turbulence ? Math.sin(elapsed * 2.4) * 0.085 : 0;
      const targetPitch = turbulence ? Math.cos(elapsed * 1.9) * 0.055 : 0;
      root.rotation.z = THREE.MathUtils.damp(root.rotation.z, targetRoll, 5, dt);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetPitch, 5, dt);
    },
    getInteractiveRoots: () => [basePart, satayPart, saucePart, coverPart, cutleryPart],
  };
}

// ============================================================================
// 3. MODUL 4: FRANCAIS & KONTRAK (Uniform Franchise Kiosk + Local Menu)
// ============================================================================
export function buildFranchiseKioskScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(4.4, 0xf8fafc);
  scene.add(platform);

  const root = new THREE.Group();
  scene.add(root);

  const signagePart = new THREE.Group();
  signagePart.position.y = 2.15;
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.4, metalness: 0.15 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.26, 2.5), roofMat);
  signagePart.add(roof);
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.35 });
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(3.54, 0.14, 2.54), stripeMat);
  fascia.position.y = -0.14;
  signagePart.add(fascia);
  const signTex = createSignTexture('FRANCAIS SOP', 'JENAMA SERAGAM & YURAN', '#4338ca', '#f59e0b');
  const topSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.65, 0.16),
    [
      roofMat,
      roofMat,
      roofMat,
      roofMat,
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 }),
      roofMat,
    ]
  );
  topSign.position.set(0, 0.48, 1.05);
  signagePart.add(topSign);
  tagPart(signagePart, 'fk-signage');
  root.add(signagePart);

  const counterPart = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.5 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.75 });
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.96, 0.68), bodyMat);
  frontWall.position.set(0, 0.48, 0.78);
  counterPart.add(frontWall);
  const counterDeck = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.08, 0.8), steelMat);
  counterDeck.position.set(0, 1.0, 0.78);
  counterPart.add(counterDeck);
  for (const px of [-1.45, 1.45]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), roofMat);
    col.position.set(px, 1.5, 1.05);
    counterPart.add(col);
  }
  const posStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.24, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  posStand.position.set(-0.75, 1.15, 0.8);
  counterPart.add(posStand);
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.06, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 })
  );
  cup.position.set(0.55, 1.15, 0.85);
  counterPart.add(cup);
  tagPart(counterPart, 'fk-counter');
  root.add(counterPart);

  const menuPart = new THREE.Group();
  menuPart.position.set(0, 1.56, -0.78);
  const globalTex = createSignTexture('MENU PIAWAI GLOBAL', 'OPERASI & RESIPI SERAGAM', '#0f766e', '#fbbf24');
  const localTex = createSignTexture('NASI LEMAK McD', 'ADAPTASI CITARASA MALAYSIA', '#b45309', '#4338ca');
  const screenMat = new THREE.MeshStandardMaterial({ map: localTex, roughness: 0.3 });
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.85, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  menuPart.add(frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 0.72), screenMat);
  screen.position.z = 0.065;
  menuPart.add(screen);
  tagPart(menuPart, 'fk-menu');
  root.add(menuPart);

  const kitchenPart = new THREE.Group();
  kitchenPart.position.set(0, 0, -0.58);
  const rearCounter = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.92, 0.62), steelMat);
  rearCounter.position.y = 0.46;
  kitchenPart.add(rearCounter);
  const dispenser = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.56, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.6 })
  );
  dispenser.position.set(-0.85, 1.2, 0);
  kitchenPart.add(dispenser);
  const fryer = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.28, 0.46),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.7 })
  );
  fryer.position.set(0.65, 1.06, 0);
  kitchenPart.add(fryer);
  tagPart(kitchenPart, 'fk-kitchen');
  root.add(kitchenPart);

  let explodeTarget = 0;
  let explodeCur = 0;

  return {
    setParam: (key, val) => {
      if (key === 'exploded') explodeTarget = val ? 1 : 0;
      if (key === 'menuMode') {
        screenMat.map = val === 'global' ? globalTex : localTex;
        screenMat.needsUpdate = true;
      }
    },
    update: (dt) => {
      explodeCur = THREE.MathUtils.damp(explodeCur, explodeTarget, 5.5, dt);
      signagePart.position.y = 2.15 + explodeCur * 0.72;
      menuPart.position.z = -0.78 - explodeCur * 0.35;
      counterPart.position.z = explodeCur * 0.42;
    },
    getInteractiveRoots: () => [signagePart, counterPart, menuPart, kitchenPart],
  };
}

// ============================================================================
// 4. MODUL 5: PERBEZAAN STRUKTUR AWAM VS SWASTA (3D Interactive Balance Scale)
// ============================================================================
export function buildWelfareProfitScaleScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(4.4, 0xf1f5f9);
  scene.add(platform);

  const root = new THREE.Group();
  scene.add(root);

  const slateMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.42, metalness: 0.35 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.82 });

  const fulcrumPart = new THREE.Group();
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.16, 8), slateMat);
  step1.position.y = 0.08;
  fulcrumPart.add(step1);
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 0.16, 8), brassMat);
  step2.position.y = 0.24;
  fulcrumPart.add(step2);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 2.3, 18), slateMat);
  column.position.y = 1.45;
  fulcrumPart.add(column);
  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), brassMat);
  finial.position.y = 2.75;
  fulcrumPart.add(finial);
  tagPart(fulcrumPart, 'wp-fulcrum');
  root.add(fulcrumPart);

  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, 2.42, 0);
  root.add(beamPivot);

  const beamBar = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.12, 0.14), slateMat);
  beamPivot.add(beamBar);
  const centerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.2, 20), brassMat);
  centerHub.rotation.x = Math.PI / 2;
  beamPivot.add(centerHub);

  const createPanAssembly = (xPos: number) => {
    const hangerPivot = new THREE.Group();
    hangerPivot.position.set(xPos, 0, 0);
    beamPivot.add(hangerPivot);

    const rodMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.7 });
    const hook = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 14), brassMat);
    hangerPivot.add(hook);

    const dishY = -1.35;
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const tx = Math.cos(ang) * 0.56;
      const tz = Math.sin(ang) * 0.56;
      const len = Math.sqrt(tx * tx + tz * tz + dishY * dishY);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len, 8), rodMat);
      rod.position.set(tx / 2, dishY / 2, tz / 2);
      rod.lookAt(tx, dishY, tz);
      rod.rotateX(Math.PI / 2);
      hangerPivot.add(rod);
    }

    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.44, 0.12, 28), brassMat);
    dish.position.y = dishY;
    hangerPivot.add(dish);
    return hangerPivot;
  };

  const welfarePivot = createPanAssembly(-1.72);
  const welfarePart = new THREE.Group();
  welfarePart.position.y = -1.28;
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, 0.25);
  heartShape.bezierCurveTo(0, 0.52, -0.45, 0.52, -0.45, 0.18);
  heartShape.bezierCurveTo(-0.45, -0.1, -0.1, -0.28, 0, -0.42);
  heartShape.bezierCurveTo(0.1, -0.28, 0.45, -0.1, 0.45, 0.18);
  heartShape.bezierCurveTo(0.45, 0.52, 0, 0.52, 0, 0.25);
  const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  heartGeo.center();
  const heartMesh = new THREE.Mesh(
    heartGeo,
    new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.3, metalness: 0.1 })
  );
  heartMesh.position.set(-0.18, 0.42, 0.08);
  welfarePart.add(heartMesh);

  const clinic = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.34, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 })
  );
  clinic.position.set(0.26, 0.18, -0.08);
  welfarePart.add(clinic);
  tagPart(welfarePart, 'wp-welfare');
  welfarePivot.add(welfarePart);

  const profitPivot = createPanAssembly(1.72);
  const profitPart = new THREE.Group();
  profitPart.position.y = -1.28;
  const coinMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.85 });
  for (let c = 0; c < 6; c++) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 22), coinMat);
    coin.position.set(-0.22, 0.04 + c * 0.07, 0.1);
    profitPart.add(coin);
  }
  for (let c = 0; c < 4; c++) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 22), coinMat);
    coin.position.set(0.2, 0.04 + c * 0.07, 0.16);
    profitPart.add(coin);
  }
  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.62, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.3, metalness: 0.35 })
  );
  tower.position.set(0.14, 0.32, -0.2);
  profitPart.add(tower);
  tagPart(profitPart, 'wp-profit');
  profitPivot.add(profitPart);

  let welfareWeight = 50;
  let profitWeight = 50;
  let curTilt = 0;

  return {
    setParam: (key, val) => {
      if (key === 'welfareWeight') welfareWeight = Number(val);
      if (key === 'profitWeight') profitWeight = Number(val);
    },
    update: (dt) => {
      const diff = (welfareWeight - profitWeight) / 100;
      const targetTilt = THREE.MathUtils.clamp(diff * 0.34, -0.34, 0.34);
      curTilt = THREE.MathUtils.damp(curTilt, targetTilt, 6.0, dt);

      beamPivot.rotation.z = curTilt;
      welfarePivot.rotation.z = -curTilt;
      profitPivot.rotation.z = -curTilt;
    },
    getInteractiveRoots: () => [fulcrumPart, welfarePart, profitPart],
  };
}

// ============================================================================
// 5. TOPIK 2 MODUL 2: SISTEM BRIGADE DAPUR ESCOFFIER (Le Guide Culinaire 1903)
// ============================================================================
export function buildKitchenBrigadeScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(4.6, 0xf1f5f9);
  scene.add(platform);

  const root = new THREE.Group();
  scene.add(root);

  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.24, metalness: 0.78 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.6 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.85 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.88 });
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.05 });
  const dishMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 0.6 });

  // 1. PASSE & EXECUTIVE CHEF / ABOYEUR (Front Center)
  const passePart = new THREE.Group();
  passePart.position.set(0, 0, 1.32);

  const passBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.88, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.48 })
  );
  passBase.position.y = 0.44;
  passePart.add(passBase);
  const passDeck = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.08, 0.84), steelMat);
  passDeck.position.y = 0.92;
  passePart.add(passDeck);

  // Overhead Heat Lamp Bridge
  for (const lx of [-1.05, 1.05]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.78, 12), steelMat);
    post.position.set(lx, 1.34, 0);
    passePart.add(post);
  }
  const gantry = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 0.12), steelMat);
  gantry.position.set(0, 1.72, 0);
  passePart.add(gantry);
  for (const hx of [-0.55, 0, 0.55]) {
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.18, 16), brassMat);
    shade.position.set(hx, 1.56, 0);
    passePart.add(shade);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
    );
    glow.position.set(hx, 1.46, 0);
    passePart.add(glow);
  }

  // Sign on Passe Bridge
  const passSignTex = createSignTexture('MEJA PASSE', 'SEMAKAN AKHIR · ABOYEUR', '#312e81', '#fbbf24');
  const passSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.34),
    new THREE.MeshStandardMaterial({ map: passSignTex, roughness: 0.35 })
  );
  passSign.position.set(0, 1.94, 0.05);
  passePart.add(passSign);

  // Plated dishes waiting at Pass + Chef Toque Hat
  for (const px of [-0.55, 0.15]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.03, 20), dishMat);
    p.position.set(px, 0.975, 0.06);
    passePart.add(p);
    const entree = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.11, 0.055, 14),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.45 })
    );
    entree.position.set(px, 1.01, 0.06);
    passePart.add(entree);
  }
  const toqueBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 18), dishMat);
  toqueBrim.position.set(0.85, 1.03, 0.1);
  passePart.add(toqueBrim);
  const toqueTop = new THREE.Mesh(new THREE.SphereGeometry(0.145, 18, 12), dishMat);
  toqueTop.scale.set(1, 0.8, 1);
  toqueTop.position.set(0.85, 1.15, 0.1);
  passePart.add(toqueTop);

  tagPart(passePart, 'kb-passe');
  root.add(passePart);

  // 2. SAUCIER & ROTISSEUR (Back-Left Hot Range)
  const saucierPart = new THREE.Group();
  saucierPart.position.set(-1.52, 0, -0.78);

  const stoveBody = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.88, 1.05), darkSteelMat);
  stoveBody.position.y = 0.44;
  saucierPart.add(stoveBody);
  const stoveTop = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.08, 1.12), steelMat);
  stoveTop.position.y = 0.92;
  saucierPart.add(stoveTop);

  // Glowing Burners + Copper Sauce Pots
  for (const bx of [-0.52, 0.45]) {
    const burner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.03, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0xea580c, emissiveIntensity: 0.45 })
    );
    burner.position.set(bx, 0.97, 0.12);
    saucierPart.add(burner);
  }
  const stockPot = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.21, 0.28, 22), copperMat);
  stockPot.position.set(-0.52, 1.12, 0.12);
  saucierPart.add(stockPot);
  const sauceFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.03, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xb45309, roughness: 0.22, clearcoat: 0.8 })
  );
  sauceFill.position.set(-0.52, 1.25, 0.12);
  saucierPart.add(sauceFill);

  const sautePan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.11, 22), copperMat);
  sautePan.position.set(0.45, 1.03, 0.12);
  saucierPart.add(sautePan);
  const panHandle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.045), brassMat);
  panHandle.position.set(0.75, 1.06, 0.26);
  panHandle.rotation.y = -0.35;
  saucierPart.add(panHandle);

  const saucierTex = createSignTexture('SAUCIER', '5 SOS IBU & PANGGANG', '#b45309', '#fef3c7');
  const saucierSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.45),
    new THREE.MeshStandardMaterial({ map: saucierTex, roughness: 0.35 })
  );
  saucierSign.position.set(0, 1.62, -0.45);
  saucierPart.add(saucierSign);

  tagPart(saucierPart, 'kb-saucier');
  root.add(saucierPart);

  // 3. GARDE MANGER (Left Cold Station)
  const gardePart = new THREE.Group();
  gardePart.position.set(-1.72, 0, 0.95);

  const fridgeBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.86, 0.92),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 })
  );
  fridgeBase.position.y = 0.43;
  gardePart.add(fridgeBase);
  const marbleTop = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.07, 0.98), marbleMat);
  marbleTop.position.y = 0.9;
  gardePart.add(marbleTop);

  // Salad Bowl + Chilled Terrine Dome
  const saladBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.14, 0.15, 22),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.12, clearcoat: 0.7 })
  );
  saladBowl.position.set(-0.32, 1.01, 0.08);
  gardePart.add(saladBowl);
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 10, 8),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x16a34a : 0x22c55e, roughness: 0.6 })
    );
    const ang = (i / 6) * Math.PI * 2;
    leaf.position.set(-0.32 + Math.cos(ang) * 0.09, 1.09, 0.08 + Math.sin(ang) * 0.09);
    gardePart.add(leaf);
  }
  const coldPlatter = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 22), steelMat);
  coldPlatter.position.set(0.32, 0.95, 0.02);
  gardePart.add(coldPlatter);
  const iceSculpt = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.16, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.06,
      transmission: 0.72,
      transparent: true,
      opacity: 0.82,
    })
  );
  iceSculpt.position.set(0.32, 1.14, 0.02);
  gardePart.add(iceSculpt);

  tagPart(gardePart, 'kb-garde');
  root.add(gardePart);

  // 4. PATISSIER (Back-Right Pastry & Bakery Station)
  const patissierPart = new THREE.Group();
  patissierPart.position.set(1.62, 0, -0.55);

  const pastryBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.86, 1.05),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
  );
  pastryBase.position.y = 0.43;
  patissierPart.add(pastryBase);
  const pastryMarble = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.08, 1.12), marbleMat);
  pastryMarble.position.y = 0.9;
  patissierPart.add(pastryMarble);

  // Charlotte Russe Tiered Cake & Stand Mixer
  const cakeStand = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.14, 0.1, 20), brassMat);
  cakeStand.position.set(-0.38, 0.99, 0.14);
  patissierPart.add(cakeStand);
  const cakeBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.2, 22),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 })
  );
  cakeBody.position.set(-0.38, 1.14, 0.14);
  patissierPart.add(cakeBody);
  const berryCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.35 })
  );
  berryCrown.position.set(-0.38, 1.27, 0.14);
  patissierPart.add(berryCrown);

  const mixerBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.36, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.3, metalness: 0.3 })
  );
  mixerBody.position.set(0.42, 1.12, 0.05);
  patissierPart.add(mixerBody);
  const mixerBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.16, 18), steelMat);
  mixerBowl.position.set(0.42, 1.02, 0.22);
  patissierPart.add(mixerBowl);

  const patTex = createSignTexture('PÂTISSIER', 'PASTRI & MANISAN', '#4338ca', '#fbbf24');
  const patSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.42),
    new THREE.MeshStandardMaterial({ map: patTex, roughness: 0.35 })
  );
  patSign.position.set(0, 1.6, -0.45);
  patissierPart.add(patSign);

  tagPart(patissierPart, 'kb-patissier');
  root.add(patissierPart);

  // Animated Service Workflow Arrows connecting stations to Meja Passe
  const flowGroup = new THREE.Group();
  const flowDots: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; offset: number }[] = [];
  const routes: [THREE.Vector3, THREE.Vector3, number][] = [
    [new THREE.Vector3(-1.3, 0.04, -0.2), new THREE.Vector3(-0.3, 0.04, 1.0), 0],
    [new THREE.Vector3(-1.1, 0.04, 0.95), new THREE.Vector3(-0.6, 0.04, 1.25), 0.33],
    [new THREE.Vector3(1.3, 0.04, -0.1), new THREE.Vector3(0.45, 0.04, 1.0), 0.66],
  ];
  for (const [s, e, off] of routes) {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, emissive: 0x14b8a6, emissiveIntensity: 0.6 })
    );
    flowGroup.add(dot);
    flowDots.push({ mesh: dot, start: s, end: e, offset: off });
  }
  root.add(flowGroup);

  let explodeTarget = 0;
  let explodeCur = 0;
  let showFlow = true;

  return {
    setParam: (key, val) => {
      if (key === 'exploded') explodeTarget = val ? 1 : 0;
      if (key === 'brigadeFlow') showFlow = Boolean(val);
    },
    update: (dt, elapsed) => {
      explodeCur = THREE.MathUtils.damp(explodeCur, explodeTarget, 5.5, dt);
      passePart.position.z = 1.32 + explodeCur * 0.55;
      saucierPart.position.set(-1.52 - explodeCur * 0.45, 0, -0.78 - explodeCur * 0.35);
      gardePart.position.set(-1.72 - explodeCur * 0.5, 0, 0.95 + explodeCur * 0.25);
      patissierPart.position.set(1.62 + explodeCur * 0.45, 0, -0.55 - explodeCur * 0.35);

      flowGroup.visible = showFlow;
      if (showFlow) {
        for (const item of flowDots) {
          const t = (elapsed * 0.55 + item.offset) % 1;
          item.mesh.position.lerpVectors(item.start, item.end, t);
          item.mesh.position.y = 0.08 + Math.sin(t * Math.PI) * 0.14;
        }
      }
    },
    getInteractiveRoots: () => [passePart, saucierPart, gardePart, patissierPart],
  };
}

// ============================================================================
// 6. TOPIK 2 MODUL 5: EVOLUSI HAUTE CUISINE (1830) VS NOUVELLE CUISINE (1970)
// ============================================================================
export function buildCuisineEvolutionScene(scene: THREE.Scene): SceneController {
  const platform = createGroundPlatform(4.5, 0xf8fafc);
  scene.add(platform);

  const root = new THREE.Group();
  scene.add(root);

  // Center Brass Era Divider
  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.04, 4.8),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 })
  );
  divider.position.y = 0.02;
  root.add(divider);

  const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.88 });
  const porcelainMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 0.7 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.82 });

  // LEFT SIDE: HAUTE CUISINE (CAREME / KLASIK)
  const classicGroup = new THREE.Group();
  classicGroup.position.set(-1.55, 0, 0.15);
  root.add(classicGroup);

  const classicPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.24, 0.36, 32),
    new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.45 })
  );
  classicPedestal.position.y = 0.18;
  classicGroup.add(classicPedestal);

  const classicPart = new THREE.Group();
  classicPart.position.y = 0.38;
  // Ornate tiered silver banquet tray
  const silverPlatter = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.72, 0.06, 32), silverMat);
  classicPart.add(silverPlatter);
  const tier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.52, 0.26, 24),
    new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.48 })
  );
  tier1.position.y = 0.16;
  classicPart.add(tier1);
  const tier2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.24, 24),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45 })
  );
  tier2.position.y = 0.41;
  classicPart.add(tier2);
  const goldFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), brassMat);
  goldFinial.position.y = 0.64;
  classicPart.add(goldFinial);
  // Carved garnish rosettes around platter
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const garnish = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 12, 10),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xfbbf24 : 0x15803d, roughness: 0.45 })
    );
    garnish.position.set(Math.cos(a) * 0.64, 0.09, Math.sin(a) * 0.64);
    classicPart.add(garnish);
  }
  tagPart(classicPart, 'ce-classic');
  classicGroup.add(classicPart);

  // Heavy Copper Roux Sauceboat
  const rouxPart = new THREE.Group();
  rouxPart.position.set(0.7, 0.36, 0.95);
  const boatBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.16, 0.18, 22),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.82 })
  );
  boatBody.scale.set(1.3, 1, 0.85);
  boatBody.position.y = 0.12;
  rouxPart.add(boatBody);
  const thickSauce = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.23, 0.04, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, roughness: 0.25, clearcoat: 0.6 })
  );
  thickSauce.scale.set(1.25, 1, 0.82);
  thickSauce.position.y = 0.2;
  rouxPart.add(thickSauce);
  // Flour + Butter block next to boat
  const butter = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.1, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 })
  );
  butter.position.set(-0.34, 0.05, 0.08);
  rouxPart.add(butter);
  tagPart(rouxPart, 'ce-roux');
  classicGroup.add(rouxPart);

  // RIGHT SIDE: NOUVELLE CUISINE (AU NATUREL & REDUCTION)
  const nouvelleGroup = new THREE.Group();
  nouvelleGroup.position.set(1.55, 0, 0.15);
  root.add(nouvelleGroup);

  const nouvellePedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.24, 0.36, 32),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 })
  );
  nouvellePedestal.position.y = 0.18;
  nouvelleGroup.add(nouvellePedestal);

  const nouvellePart = new THREE.Group();
  nouvellePart.position.y = 0.38;
  const widePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.64, 0.05, 36), porcelainMat);
  nouvellePart.add(widePlate);
  // Seared minimalist fillet + crisp vibrant green asparagus + micro-herbs
  const searedFillet = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.12, 0.28),
    new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.32, clearcoat: 0.45 })
  );
  searedFillet.position.set(0.04, 0.11, -0.04);
  searedFillet.rotation.y = 0.22;
  nouvellePart.add(searedFillet);
  for (let s = 0; s < 3; s++) {
    const spear = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, 0.56, 10),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.35 })
    );
    spear.rotation.z = Math.PI / 2;
    spear.rotation.y = -0.25 + s * 0.08;
    spear.position.set(-0.08, 0.06, 0.18 + s * 0.06);
    nouvellePart.add(spear);
  }
  tagPart(nouvellePart, 'ce-nouvelle');
  nouvelleGroup.add(nouvellePart);

  // Reduction Droplets & Natural Vegetable Puree Swoosh
  const pureePart = new THREE.Group();
  pureePart.position.set(-0.6, 0.36, 0.9);
  const smallSaucer = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.05, 24), porcelainMat);
  smallSaucer.position.y = 0.03;
  pureePart.add(smallSaucer);
  const pureeSwoosh = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 10),
    new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.2, clearcoat: 0.75 })
  );
  pureeSwoosh.scale.set(1.3, 0.22, 0.7);
  pureeSwoosh.position.y = 0.075;
  pureePart.add(pureeSwoosh);
  for (let d = 0; d < 3; d++) {
    const drop = new THREE.Mesh(
      new THREE.SphereGeometry(0.035 - d * 0.006, 12, 10),
      new THREE.MeshPhysicalMaterial({ color: 0x991b1b, roughness: 0.15, clearcoat: 0.9 })
    );
    drop.scale.y = 0.35;
    drop.position.set(0.14 + d * 0.06, 0.065, -0.08 + d * 0.05);
    pureePart.add(drop);
  }
  tagPart(pureePart, 'ce-puree');
  nouvelleGroup.add(pureePart);

  let explodeTarget = 0;
  let explodeCur = 0;
  let evolutionFocus = 50; // 0 = classic highlight, 50 = balanced, 100 = nouvelle highlight

  return {
    setParam: (key, val) => {
      if (key === 'exploded') explodeTarget = val ? 1 : 0;
      if (key === 'evolutionFocus') evolutionFocus = Number(val);
    },
    update: (dt) => {
      explodeCur = THREE.MathUtils.damp(explodeCur, explodeTarget, 5.5, dt);
      const classicLift = evolutionFocus < 40 ? 0.24 : 0;
      const nouvelleLift = evolutionFocus > 60 ? 0.24 : 0;

      classicGroup.position.y = THREE.MathUtils.damp(classicGroup.position.y, classicLift, 5, dt);
      nouvelleGroup.position.y = THREE.MathUtils.damp(nouvelleGroup.position.y, nouvelleLift, 5, dt);

      classicPart.position.y = 0.38 + explodeCur * 0.48;
      rouxPart.position.y = 0.36 + explodeCur * 0.28;
      nouvellePart.position.y = 0.38 + explodeCur * 0.48;
      pureePart.position.y = 0.36 + explodeCur * 0.28;
    },
    getInteractiveRoots: () => [classicPart, rouxPart, nouvellePart, pureePart],
  };
}

