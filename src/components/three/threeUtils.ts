import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function isSoftwareGl(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const str = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(str);
  } catch {
    return false;
  }
}

export interface StudioRig {
  envRenderTarget: THREE.WebGLRenderTarget;
  dispose: () => void;
}

export function createStudioLighting(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  softGl: boolean
): StudioRig {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTex.texture;
  scene.environmentIntensity = 0.78;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.8);
  hemi.position.set(0, 12, 0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.4);
  keyLight.position.set(6, 9, 6);
  keyLight.castShadow = !softGl;
  if (!softGl) {
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    const d = 6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe0e7ff, 0.68);
  rimLight.position.set(-6, 5, -5);
  scene.add(rimLight);

  return {
    envRenderTarget: envTex,
    dispose: () => {
      envTex.dispose();
    },
  };
}

export function createGroundPlatform(radius = 4.2, color = 0xe2e8f0): THREE.Group {
  const group = new THREE.Group();
  const discGeo = new THREE.CylinderGeometry(radius, radius * 1.03, 0.14, 48);
  const discMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.78,
    metalness: 0.04,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.07;
  disc.receiveShadow = true;
  group.add(disc);

  const rimGeo = new THREE.RingGeometry(radius * 0.94, radius * 0.97, 64);
  rimGeo.rotateX(-Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.5,
    metalness: 0.15,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.y = 0.005;
  group.add(rim);

  return group;
}

export function tagPart(obj: THREE.Object3D, partId: string) {
  obj.traverse((child) => {
    child.userData.partId = partId;
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export function createSignTexture(
  title: string,
  subtitle: string,
  bgHex: string,
  accentHex: string,
  textHex = '#ffffff'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, canvas.width, 22);
    ctx.fillRect(0, canvas.height - 14, canvas.width, 14);

    ctx.fillStyle = textHex;
    ctx.font = 'bold 42px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, canvas.width / 2, 108);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subtitle, canvas.width / 2, 168);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// --- Procedural Culinary Textures for Realistic 3D Satay & Dishes ---
export function createSatayMeatTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#d97706');
    grad.addColorStop(0.5, '#b45309');
    grad.addColorStop(1, '#92400e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Turmeric & caramelized grill speckles
    for (let i = 0; i < 160; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 256;
      const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 256;
      const r = 3 + (i % 7) * 2;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(41, 20, 5, 0.52)' : 'rgba(245, 158, 11, 0.35)';
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.4, r * 0.7, (i % 5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Charred grill stripes
    ctx.strokeStyle = 'rgba(28, 14, 4, 0.55)';
    ctx.lineWidth = 10;
    for (let s = 24; s < 256; s += 54) {
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(85, s - 12, 170, s + 14, 256, s - 6);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createPeanutSauceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rad = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
    rad.addColorStop(0, '#9a3412');
    rad.addColorStop(0.7, '#7c2d12');
    rad.addColorStop(1, '#b91c1c'); // chili oil rim
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 256, 256);

    // Crushed roasted peanuts
    for (let i = 0; i < 180; i++) {
      const a = i * 2.39996;
      const d = Math.sqrt(i / 180) * 112;
      const x = 128 + Math.cos(a) * d;
      const y = 128 + Math.sin(a) * d;
      ctx.fillStyle = i % 4 === 0 ? '#fde68a' : i % 2 === 0 ? '#d97706' : '#fef3c7';
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createKetupatTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(163, 180, 110, 0.35)';
    ctx.lineWidth = 2;
    for (let i = -128; i < 256; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 128, 128);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + 128, 0);
      ctx.lineTo(i, 128);
      ctx.stroke();
    }
    for (let i = 0; i < 240; i++) {
      const x = (i * 47) % 128;
      const y = (i * 83) % 128;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.65)' : 'rgba(226,232,192,0.45)';
      ctx.fillRect(x, y, 3, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCucumberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#dcfce7';
    ctx.beginPath();
    ctx.arc(64, 64, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bbf7d0';
    ctx.beginPath();
    ctx.arc(64, 64, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef9c3';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(64 + Math.cos(a) * 18, 64 + Math.sin(a) * 18, 5, 2.5, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function disposeHierarchy(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) std.map.dispose();
        m.dispose();
      }
    }
  });
}
