import * as THREE from 'three';
import { CampusMaterials } from './materials';

export type DanceMoveId = 'none' | 'afro-bounce' | 'jersey-club' | 'kpop-groove' | 'shuffle-2026';

export interface DanceMoveMeta {
  id: Exclude<DanceMoveId, 'none'>;
  label: string;
  shortLabel: string;
  color: string;
}

export const DANCE_MOVES: readonly DanceMoveMeta[] = [
  { id: 'afro-bounce', label: 'Afro Bounce 2026', shortLabel: 'Afro Bounce', color: '#f43f5e' },
  { id: 'jersey-club', label: 'Jersey Slide 2026', shortLabel: 'Jersey Slide', color: '#f59e0b' },
  { id: 'kpop-groove', label: 'K-Pop Wave 2026', shortLabel: 'K-Pop Wave', color: '#a855f7' },
  { id: 'shuffle-2026', label: 'Viral Shuffle 2026', shortLabel: 'Shuffle 2026', color: '#06b6d4' },
];

export interface ArticulatedDanceParts {
  hips: THREE.Object3D;
  torso: THREE.Object3D;
  head: THREE.Object3D;
  armL: THREE.Object3D;
  armR: THREE.Object3D;
  legL: THREE.Object3D;
  legR: THREE.Object3D;
}

export interface ExplorerCharacterOptions {
  accentColor?: number;
  shirtColor?: number;
  pantsColor?: number;
  showBackpack?: boolean;
  label?: string;
}

export interface ExplorerCharacterHandle {
  group: THREE.Group;
  hips: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  shadowMesh: THREE.Mesh;
  fillLight: THREE.PointLight;
  setGoldenAura: (active: boolean, elapsed: number) => void;
  setIdentity: (label?: string, accentHex?: number) => void;
  dispose: () => void;
}

export interface CharacterAnimState {
  speedRatio: number; // 0 = idle, ~0.5 = walk, ~1.0 = sprint
  sprinting: boolean;
  grounded: boolean;
  verticalVel: number;
  airHeight: number;
  landingSquash: number; // 0..1
  stridePhase: number;
  seated?: boolean;
  kickProgress?: number; // 0..1 during football kick
  holdingBall?: boolean;
  somersaultProgress?: number; // 0..1 during double-jump 360 flip
  jumpKickProgress?: number; // 0..1 during flying jump-kick hijack
  ridingMoto?: boolean;
  goldenAura?: boolean;
  danceMove?: DanceMoveId;
}

export interface EjectedNpcHandle {
  group: THREE.Group;
  torso: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  dispose: () => void;
}

/**
 * Shared 2026 procedural choreography for both the player character and stage-speaker NPC dancers.
 */
export function applyDancePose(
  parts: ArticulatedDanceParts,
  move: Exclude<DanceMoveId, 'none'>,
  elapsed: number,
  phase: number,
  dt: number,
  baseHipY = 0.68
) {
  const { hips, torso, head, armL, armR, legL, legR } = parts;
  const k = Math.min(1, dt * 16);

  let hipX = 0;
  let hipY = baseHipY;
  let hipRotX = 0;
  let hipRotZ = 0;
  let torsoRotX = 0;
  let torsoRotY = 0;
  let torsoRotZ = 0;
  let headRotX = 0;
  let headRotY = 0;
  let headRotZ = 0;
  let legLX = 0;
  let legLZ = 0;
  let legRX = 0;
  let legRZ = 0;
  let armLX = 0;
  let armLY = 0;
  let armLZ = 0.1;
  let armRX = 0;
  let armRY = 0;
  let armRZ = -0.1;

  if (move === 'afro-bounce') {
    // Syncopated Afro/Amapiano 2026 bounce: deep hip drop, rolling shoulders, smooth cross-chest wave
    const beat = elapsed * 6.2 + phase;
    const bounce = Math.abs(Math.sin(beat));
    const sway = Math.sin(beat * 0.5);
    const wave = Math.sin(beat - 0.6);

    hipX = sway * 0.085;
    hipY = baseHipY - 0.075 + bounce * 0.1;
    hipRotZ = sway * 0.16;
    torsoRotX = 0.12 + bounce * 0.08;
    torsoRotY = Math.sin(beat * 0.5 + 0.8) * 0.34;
    torsoRotZ = -sway * 0.14;
    headRotX = -0.06 + Math.sin(beat * 2) * 0.08;
    headRotY = -torsoRotY * 0.35;
    headRotZ = sway * 0.14;

    legLX = -0.18 + Math.max(0, sway) * 0.42 - bounce * 0.1;
    legRX = -0.18 + Math.max(0, -sway) * 0.42 - bounce * 0.1;
    legLZ = -0.08 - sway * 0.08;
    legRZ = 0.08 - sway * 0.08;

    armLX = -1.25 + wave * 0.55;
    armLY = 0.35 * sway;
    armLZ = 0.48 + Math.sin(beat * 0.5) * 0.36;
    armRX = -1.25 - wave * 0.55;
    armRY = 0.35 * sway;
    armRZ = -0.48 + Math.sin(beat * 0.5) * 0.36;
  } else if (move === 'jersey-club') {
    // High-energy Jersey Club Slide 2026: snappy double-kick bounce, chest pop, pumping arms
    const beat = elapsed * 8.4 + phase;
    const pulse = Math.pow(Math.abs(Math.sin(beat)), 1.6);
    const side = Math.sin(beat * 0.5);
    const kickSide = Math.sin(beat * 0.5) > 0 ? 1 : -1;

    hipX = side * 0.06;
    hipY = baseHipY - 0.06 + pulse * 0.12;
    hipRotX = 0.08 - pulse * 0.14;
    hipRotZ = side * 0.11;
    torsoRotX = -0.12 + pulse * 0.32;
    torsoRotY = side * 0.28;
    torsoRotZ = side * 0.08;
    headRotX = 0.16 - pulse * 0.22;
    headRotY = -side * 0.2;

    if (kickSide > 0) {
      legRX = -0.68 * pulse;
      legLX = 0.18 * pulse;
    } else {
      legLX = -0.68 * pulse;
      legRX = 0.18 * pulse;
    }
    legLZ = -0.12;
    legRZ = 0.12;

    const pump = Math.sin(beat);
    armLX = -1.55 + pump * 0.72;
    armRX = -1.55 - pump * 0.72;
    armLZ = 0.28 + Math.abs(pump) * 0.55;
    armRZ = -0.28 - Math.abs(pump) * 0.55;
    armLY = 0.25;
    armRY = -0.25;
  } else if (move === 'kpop-groove') {
    // Crisp K-Pop Point Wave 2026: dramatic asymmetric high/low diagonal hits & sharp head snap
    const beat = elapsed * 6.8 + phase;
    const bar = Math.floor(beat / (Math.PI * 2)) % 2;
    const snap = Math.tanh(Math.sin(beat) * 2.6);
    const bodyWave = Math.sin(beat * 2);

    hipX = snap * 0.09;
    hipY = baseHipY - 0.04 + Math.abs(bodyWave) * 0.085;
    hipRotZ = -snap * 0.14;
    torsoRotX = 0.08 * bodyWave;
    torsoRotY = snap * 0.44;
    torsoRotZ = snap * 0.12;
    headRotX = -0.05 + Math.abs(snap) * 0.1;
    headRotY = -snap * 0.3;
    headRotZ = -snap * 0.18;

    legLX = 0.24 * snap;
    legRX = -0.24 * snap;
    legLZ = -0.11 + snap * 0.06;
    legRZ = 0.11 + snap * 0.06;

    if (bar === 0) {
      // High left diagonal point, right locked across chest
      armLX = -2.45 + Math.sin(beat * 2) * 0.18;
      armLZ = 0.65 + snap * 0.25;
      armRX = -1.15;
      armRZ = -0.15 + snap * 0.32;
      armRY = -0.65;
    } else {
      // High right diagonal point, left locked across chest
      armRX = -2.45 + Math.sin(beat * 2) * 0.18;
      armRZ = -0.65 + snap * 0.25;
      armLX = -1.15;
      armLZ = 0.15 + snap * 0.32;
      armLY = 0.65;
    }
  } else {
    // Viral Electro Shuffle 2026: running-man scissor legs + windmill wrist/arms + overhead hype pump
    const beat = elapsed * 8.0 + phase;
    const stride = Math.sin(beat);
    const hop = Math.abs(Math.cos(beat));
    const hype = Math.sin(beat * 0.25) > 0.2;

    hipX = Math.sin(beat * 0.5) * 0.095;
    hipY = baseHipY - 0.03 + hop * 0.13;
    hipRotZ = Math.sin(beat * 0.5) * 0.13;
    torsoRotX = 0.06 + (1 - hop) * 0.12;
    torsoRotY = stride * 0.26;
    torsoRotZ = -Math.sin(beat * 0.5) * 0.1;
    headRotX = -0.08 + hop * 0.08;
    headRotZ = Math.sin(beat * 0.5) * 0.12;

    legLX = stride * 0.72;
    legRX = -stride * 0.72;
    legLZ = -0.1;
    legRZ = 0.1;

    if (hype) {
      armLX = -2.72 + stride * 0.28;
      armRX = -2.72 - stride * 0.28;
      armLZ = 0.42 + hop * 0.26;
      armRZ = -0.42 - hop * 0.26;
    } else {
      armLX = -stride * 1.15 - 0.45;
      armRX = stride * 1.15 - 0.45;
      armLZ = 0.55 + Math.cos(beat) * 0.32;
      armRZ = -0.55 - Math.cos(beat) * 0.32;
    }
  }

  hips.position.x = THREE.MathUtils.lerp(hips.position.x, hipX, k);
  hips.position.y = THREE.MathUtils.lerp(hips.position.y, hipY, k);
  hips.rotation.x = THREE.MathUtils.lerp(hips.rotation.x, hipRotX, k);
  hips.rotation.z = THREE.MathUtils.lerp(hips.rotation.z, hipRotZ, k);

  torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, torsoRotX, k);
  torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, torsoRotY, k);
  torso.rotation.z = THREE.MathUtils.lerp(torso.rotation.z, torsoRotZ, k);

  head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, headRotX, k);
  head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, headRotY, k);
  head.rotation.z = THREE.MathUtils.lerp(head.rotation.z, headRotZ, k);

  legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, legLX, k);
  legL.rotation.z = THREE.MathUtils.lerp(legL.rotation.z, legLZ, k);
  legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, legRX, k);
  legR.rotation.z = THREE.MathUtils.lerp(legR.rotation.z, legRZ, k);

  armL.rotation.x = THREE.MathUtils.lerp(armL.rotation.x, armLX, k);
  armL.rotation.y = THREE.MathUtils.lerp(armL.rotation.y, armLY, k);
  armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, armLZ, k);
  armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, armRX, k);
  armR.rotation.y = THREE.MathUtils.lerp(armR.rotation.y, armRY, k);
  armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, armRZ, k);
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
  grad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
  grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.32)');
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlayerNameplateTexture(label: string, accentHex: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 64);

  const hexStr = `#${accentHex.toString(16).padStart(6, '0')}`;
  ctx.fillStyle = 'rgba(9, 14, 26, 0.88)';
  ctx.strokeStyle = hexStr;
  ctx.lineWidth = 4;
  const x = 14;
  const y = 10;
  const w = 228;
  const h = 44;
  const r = 14;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px "Noto Sans Thai", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 33, 204);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Composite procedural 3D teenager explorer character (+Z forward, bottom-center pivot at y=0).
 * Defaults to red streetwear tee, slim dark trousers, white/red sneakers, and no backpack.
 */
export function createExplorerCharacter(
  mats: CampusMaterials,
  options: ExplorerCharacterOptions = {}
): ExplorerCharacterHandle {
  const accentColor = options.accentColor ?? 0xfacc15;
  const usePolo77Red = options.shirtColor === undefined || options.shirtColor === 0xdc2626 || options.shirtColor === 0x991118;
  const shirtHex = usePolo77Red ? 0x991118 : (options.shirtColor ?? 0x991118);
  const pantsHex = options.pantsColor ?? 0x1e293b;
  const showBackpack = options.showBackpack ?? false;

  const group = new THREE.Group();
  group.name = options.label ? `Explorer-${options.label}` : 'ExplorerPlayer';

  const ownedGeos: THREE.BufferGeometry[] = [];
  const ownedMats: THREE.Material[] = [];
  const ownedTex: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    ownedMats.push(m);
    return m;
  };

  // Varied PBR materials for crisp silhouette separation (kept per-player for Golden Aura transformation)
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf4c7aa, roughness: 0.78, metalness: 0.02, flatShading: true })
  );
  const shirtMat = trackMat(
    new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.68, metalness: 0.02, flatShading: true })
  );
  const trimMat = trackMat(
    new THREE.MeshStandardMaterial({ color: usePolo77Red ? 0xfacc15 : 0xf8fafc, roughness: 0.58, metalness: 0.04, flatShading: true })
  );
  const hemMat = trackMat(
    new THREE.MeshStandardMaterial({ color: usePolo77Red ? 0x70080e : 0x0f172a, roughness: 0.72, metalness: 0.02, flatShading: true })
  );
  const poloFrontMat = usePolo77Red
    ? trackMat(new THREE.MeshStandardMaterial({ map: mats.polo77RedFrontTex, color: 0xffffff, roughness: 0.66, metalness: 0.02 }))
    : shirtMat;
  const poloBackMat = usePolo77Red
    ? trackMat(new THREE.MeshStandardMaterial({ map: mats.polo77RedBackTex, color: 0xffffff, roughness: 0.66, metalness: 0.02 }))
    : shirtMat;
  const poloSideMat = usePolo77Red
    ? trackMat(new THREE.MeshStandardMaterial({ map: mats.polo77RedSideTex, color: 0xffffff, roughness: 0.66, metalness: 0.02 }))
    : shirtMat;
  const shirtBodyMats: THREE.Material | THREE.Material[] = usePolo77Red
    ? [poloSideMat, poloSideMat, shirtMat, shirtMat, poloFrontMat, poloBackMat]
    : shirtMat;
  const shortsMat = trackMat(
    new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.86, metalness: 0.04, flatShading: true })
  );
  const hairMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.82, metalness: 0.05, flatShading: true })
  );
  const packMat = trackMat(
    new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.52, metalness: 0.08, flatShading: true })
  );
  const packAccentMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.45, flatShading: true })
  );
  const shoeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.46, metalness: 0.05, flatShading: true })
  );
  const soleMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.05, flatShading: true })
  );
  const tieMat = trackMat(
    new THREE.MeshStandardMaterial({ color: usePolo77Red ? 0xb91c1c : accentColor, roughness: 0.55, metalness: 0.1, flatShading: true })
  );
  const buckleMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.78, flatShading: true })
  );
  const eyeMat = mats.wallMatteBlack;

  // Base color snapshot for clean restoration when golden aura turns off
  const baseColors = {
    skin: skinMat.color.getHex(),
    shirt: shirtMat.color.getHex(),
    trim: trimMat.color.getHex(),
    hem: hemMat.color.getHex(),
    shorts: shortsMat.color.getHex(),
    hair: hairMat.color.getHex(),
    pack: packMat.color.getHex(),
    tie: tieMat.color.getHex(),
    shoe: shoeMat.color.getHex(),
  };

  // Hips / pelvis pivot at y = 0.72 (slightly taller teen proportion)
  const hips = new THREE.Group();
  hips.position.y = 0.72;
  group.add(hips);

  // Pelvis casual trousers block + sleek belt
  const pelvis = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 0.18, 0.27)), shortsMat);
  pelvis.position.y = 0.04;
  hips.add(pelvis);

  const belt = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.47, 0.05, 0.29)), soleMat);
  belt.position.y = 0.125;
  hips.add(belt);

  const buckle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.06, 0.035)), buckleMat);
  buckle.position.set(0, 0.125, 0.15);
  hips.add(buckle);

  // Helper for left/right articulated teen legs (full slim casual jeans/trousers + street sneakers)
  const buildLeg = (side: -1 | 1) => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.125, 0, 0);

    const thigh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.185, 0.3, 0.21)), shortsMat);
    thigh.position.y = -0.14;
    leg.add(thigh);

    const shin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.165, 0.29, 0.19)), shortsMat);
    shin.position.y = -0.41;
    leg.add(shin);

    const cuff = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.175, 0.05, 0.2)), soleMat);
    cuff.position.y = -0.555;
    leg.add(cuff);

    const shoe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.19, 0.11, 0.31)), shoeMat);
    shoe.position.set(0, -0.63, 0.05);
    leg.add(shoe);

    const sole = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.042, 0.32)), soleMat);
    sole.position.set(0, -0.695, 0.05);
    leg.add(sole);

    const stripe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.205, 0.032, 0.15)), tieMat);
    stripe.position.set(0, -0.625, 0.025);
    leg.add(stripe);

    hips.add(leg);
    return leg;
  };

  const legL = buildLeg(-1);
  const legR = buildLeg(1);

  // Torso group pivoted at waist (local y = 0.14 above hips)
  const torso = new THREE.Group();
  torso.position.y = 0.14;
  hips.add(torso);

  // Official 77th Anniversary Nangrong-Amnuaywit Red Polo Shirt
  const shirtBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.5, 0.57, 0.29)), shirtBodyMats);
  shirtBody.position.y = 0.285;
  torso.add(shirtBody);

  // 3D golden-yellow turned-down polo collar + angled front lapels
  const collarBand = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.125, 0.145, 0.052, 12)), trimMat);
  collarBand.position.set(0, 0.585, -0.004);
  torso.add(collarBand);

  if (usePolo77Red) {
    for (const side of [-1, 1] as const) {
      const lapel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.088, 0.05, 0.072)), trimMat);
      lapel.position.set(side * 0.068, 0.566, 0.116);
      lapel.rotation.set(0.32, side * 0.28, -side * 0.36);
      torso.add(lapel);
    }
  }

  const hemTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.506, 0.028, 0.296)), hemMat);
  hemTrim.position.set(0, 0.015, 0);
  torso.add(hemTrim);

  // Optional backpack (OFF by default — user explicitly requested no backpack!)
  if (showBackpack) {
    const backpack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 0.44, 0.18)), packMat);
    backpack.position.set(0, 0.29, -0.23);
    torso.add(backpack);

    const packPocket = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.3, 0.2, 0.06)), packMat);
    packPocket.position.set(0, 0.18, -0.33);
    torso.add(packPocket);

    const packTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.05, 0.07)), packAccentMat);
    packTrim.position.set(0, 0.3, -0.33);
    torso.add(packTrim);

    const packHandle = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.06, 0.018, 5, 10, Math.PI)), soleMat);
    packHandle.position.set(0, 0.52, -0.22);
    torso.add(packHandle);

    for (const sx of [-0.14, 0.14]) {
      const strap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.46, 0.34)), packMat);
      strap.position.set(sx, 0.31, -0.02);
      torso.add(strap);
    }
  }

  // Articulated Arms pivoted at shoulders
  const buildArm = (side: -1 | 1) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.33, 0.49, 0);

    const sleeve = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.165, 0.21, 0.185)), shirtMat);
    sleeve.position.y = -0.07;
    arm.add(sleeve);

    const sleeveTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.17, 0.032, 0.19)), trimMat);
    sleeveTrim.position.y = -0.175;
    arm.add(sleeveTrim);

    const forearm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.3, 0.13)), skinMat);
    forearm.position.y = -0.3;
    arm.add(forearm);

    // Trendy wrist band on right wrist
    if (side === 1) {
      const band = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.135, 0.045, 0.145)), soleMat);
      band.position.y = -0.4;
      arm.add(band);
    }

    const hand = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.068, 7, 6)), skinMat);
    hand.position.y = -0.47;
    arm.add(hand);

    torso.add(arm);
    return arm;
  };

  const armL = buildArm(-1);
  const armR = buildArm(1);

  // Teen Head + Modern Styled Textured Hair + Face (+Z forward)
  const head = new THREE.Group();
  head.position.set(0, 0.59, 0);
  torso.add(head);

  const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.078, 0.09, 0.11, 8)), skinMat);
  neck.position.y = 0.02;
  head.add(neck);

  const skull = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.23, 1)), skinMat);
  skull.position.y = 0.24;
  head.add(skull);

  const hairCap = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.25, 1)), hairMat);
  hairCap.position.set(0, 0.31, -0.025);
  hairCap.scale.set(1.04, 0.9, 1.06);
  head.add(hairCap);

  // Modern 2026 layered teen fringe (two-part textured bangs)
  const bangsL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.21, 0.095, 0.16)), hairMat);
  bangsL.position.set(-0.08, 0.41, 0.145);
  bangsL.rotation.set(0.24, 0, -0.18);
  const bangsR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.19, 0.09, 0.155)), hairMat);
  bangsR.position.set(0.095, 0.4, 0.14);
  bangsR.rotation.set(0.22, 0, 0.2);
  const tuft = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.075, 0.18, 5)), hairMat);
  tuft.position.set(0.05, 0.54, 0.03);
  tuft.rotation.set(0.15, 0, -0.34);
  head.add(bangsL, bangsR, tuft);

  for (const ex of [-0.082, 0.082]) {
    const eye = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.038, 0.048, 0.03)), eyeMat);
    eye.position.set(ex, 0.245, 0.218);
    head.add(eye);
    const brow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.068, 0.018, 0.025)), hairMat);
    brow.position.set(ex, 0.295, 0.215);
    brow.rotation.z = ex < 0 ? 0.08 : -0.08;
    head.add(brow);
  }

  // Enable shadow casting on character body meshes before adding non-shadow aura/label
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  // Shimmering Full-Body Golden Aura attached to hips so it follows jumps/flips/dances
  const auraGroup = new THREE.Group();
  auraGroup.visible = false;
  auraGroup.position.set(0, 0.28, 0);
  hips.add(auraGroup);

  const auraInnerMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const auraOuterMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const auraFlameMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const auraSparkMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xfffbeb,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

  const auraInnerShell = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 1.72, 12, 1, true)), auraInnerMat);
  auraInnerShell.position.y = 0.08;
  auraInnerShell.userData.noShadow = true;

  const auraOuterShell = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.92, 1)), auraOuterMat);
  auraOuterShell.scale.set(0.82, 1.18, 0.82);
  auraOuterShell.position.y = 0.1;
  auraOuterShell.userData.noShadow = true;

  const auraGroundRing = new THREE.Mesh(trackGeo(new THREE.RingGeometry(0.46, 0.96, 20)), auraFlameMat);
  auraGroundRing.rotation.x = -Math.PI / 2;
  auraGroundRing.position.y = -0.9;
  auraGroundRing.userData.noShadow = true;

  auraGroup.add(auraInnerShell, auraOuterShell, auraGroundRing);

  const flameGeo = trackGeo(new THREE.ConeGeometry(0.14, 0.85, 5));
  const flameBlades: { mesh: THREE.Mesh; angle: number; radius: number; baseY: number; phase: number }[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const radius = 0.48 + (i % 2) * 0.14;
    const baseY = -0.35 + (i % 3) * 0.24;
    const blade = new THREE.Mesh(flameGeo, auraFlameMat);
    blade.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
    blade.rotation.z = -Math.cos(angle) * 0.18;
    blade.rotation.x = Math.sin(angle) * 0.18;
    blade.userData.noShadow = true;
    auraGroup.add(blade);
    flameBlades.push({ mesh: blade, angle, radius, baseY, phase: i * 0.83 });
  }

  const sparkGeo = trackGeo(new THREE.IcosahedronGeometry(0.055, 0));
  const sparks: { mesh: THREE.Mesh; phase: number; radius: number; speed: number }[] = [];
  for (let i = 0; i < 14; i++) {
    const spark = new THREE.Mesh(sparkGeo, auraSparkMat);
    spark.userData.noShadow = true;
    auraGroup.add(spark);
    sparks.push({
      mesh: spark,
      phase: i * 0.72,
      radius: 0.46 + (i % 4) * 0.12,
      speed: 1.5 + (i % 3) * 0.45,
    });
  }

  const auraLight = new THREE.PointLight(0xfbbf24, 0, 10, 1.5);
  auraLight.position.set(0, 0.35, 0);
  auraLight.castShadow = false;
  auraLight.visible = false;
  auraGroup.add(auraLight);

  // Optional floating multiplayer nameplate
  let currentLabel = options.label ?? '';
  let currentAccent = accentColor;
  let nameTex: THREE.CanvasTexture | null = null;
  let nameMat: THREE.SpriteMaterial | null = null;
  let nameSprite: THREE.Sprite | null = null;

  const applyNameplate = (labelText: string, borderHex: number) => {
    if (!labelText) {
      if (nameSprite) nameSprite.visible = false;
      return;
    }
    const nextTex = createPlayerNameplateTexture(labelText, borderHex);
    if (!nameSprite || !nameMat) {
      nameMat = trackMat(
        new THREE.SpriteMaterial({
          map: nextTex,
          transparent: true,
          depthWrite: false,
        })
      );
      nameSprite = new THREE.Sprite(nameMat);
      nameSprite.position.set(0, 2.3, 0);
      nameSprite.scale.set(1.55, 0.39, 1);
      nameSprite.userData.noShadow = true;
      group.add(nameSprite);
    } else {
      if (nameTex) {
        nameTex.dispose();
        const idx = ownedTex.indexOf(nameTex);
        if (idx >= 0) ownedTex.splice(idx, 1);
      }
      nameMat.map = nextTex;
      nameMat.needsUpdate = true;
      nameSprite.visible = true;
    }
    nameTex = nextTex;
    ownedTex.push(nextTex);
  };

  if (currentLabel) {
    applyNameplate(currentLabel, currentAccent);
  }

  // Soft radial contact shadow decal on the ground
  const shadowTex = createContactShadowTexture();
  ownedTex.push(shadowTex);
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    })
  );
  const shadowMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.1, 1.1)), shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.userData.noShadow = true;

  const fillLight = new THREE.PointLight(0xfffbeb, 0, 7.5, 1.5);
  fillLight.position.set(0, 2.1, -0.5);
  fillLight.castShadow = false;
  fillLight.visible = false;
  group.add(fillLight);

  let wasGoldenActive = false;
  const setGoldenAura = (active: boolean, elapsed: number) => {
    if (!active) {
      if (wasGoldenActive) {
        wasGoldenActive = false;
        auraGroup.visible = false;
        auraLight.visible = false;
        auraLight.intensity = 0;

        skinMat.color.setHex(baseColors.skin);
        skinMat.emissive.setHex(0x000000);
        skinMat.emissiveIntensity = 0;

        shirtMat.color.setHex(baseColors.shirt);
        shirtMat.emissive.setHex(0x000000);
        shirtMat.emissiveIntensity = 0;

        trimMat.color.setHex(baseColors.trim);
        trimMat.emissive.setHex(0x000000);
        trimMat.emissiveIntensity = 0;

        hemMat.color.setHex(baseColors.hem);
        hemMat.emissive.setHex(0x000000);
        hemMat.emissiveIntensity = 0;

        if (usePolo77Red) {
          poloFrontMat.color.setHex(0xffffff);
          poloFrontMat.emissive.setHex(0x000000);
          poloFrontMat.emissiveIntensity = 0;
          poloBackMat.color.setHex(0xffffff);
          poloBackMat.emissive.setHex(0x000000);
          poloBackMat.emissiveIntensity = 0;
          poloSideMat.color.setHex(0xffffff);
          poloSideMat.emissive.setHex(0x000000);
          poloSideMat.emissiveIntensity = 0;
        }

        shortsMat.color.setHex(baseColors.shorts);
        shortsMat.emissive.setHex(0x000000);
        shortsMat.emissiveIntensity = 0;

        hairMat.color.setHex(baseColors.hair);
        hairMat.emissive.setHex(0x000000);
        hairMat.emissiveIntensity = 0;

        packMat.color.setHex(baseColors.pack);
        packMat.emissive.setHex(0x000000);
        packMat.emissiveIntensity = 0;

        tieMat.color.setHex(baseColors.tie);
        tieMat.emissive.setHex(0x000000);
        tieMat.emissiveIntensity = 0;

        shoeMat.color.setHex(baseColors.shoe);
        shoeMat.emissive.setHex(0x000000);
        shoeMat.emissiveIntensity = 0;
      }
      return;
    }

    wasGoldenActive = true;
    auraGroup.visible = true;
    auraLight.visible = true;

    const flickerFast = 0.5 + 0.5 * Math.sin(elapsed * 26.0);
    const flickerMid = 0.5 + 0.5 * Math.sin(elapsed * 13.5 + 1.1);
    const shimmer = flickerFast * 0.65 + flickerMid * 0.35;

    skinMat.color.setHex(0xfde047);
    skinMat.emissive.setHex(0xf59e0b);
    skinMat.emissiveIntensity = 0.35 + shimmer * 0.45;

    shirtMat.color.setHex(0xfef08a);
    shirtMat.emissive.setHex(0xfbbf24);
    shirtMat.emissiveIntensity = 0.6 + shimmer * 0.8;

    trimMat.color.setHex(0xfef9c3);
    trimMat.emissive.setHex(0xfbbf24);
    trimMat.emissiveIntensity = 0.65 + shimmer * 0.85;

    hemMat.color.setHex(0xf59e0b);
    hemMat.emissive.setHex(0xfbbf24);
    hemMat.emissiveIntensity = 0.5 + shimmer * 0.6;

    if (usePolo77Red) {
      poloFrontMat.color.setHex(0xfef08a);
      poloFrontMat.emissive.setHex(0xfbbf24);
      poloFrontMat.emissiveIntensity = 0.55 + shimmer * 0.75;
      poloBackMat.color.setHex(0xfef08a);
      poloBackMat.emissive.setHex(0xfbbf24);
      poloBackMat.emissiveIntensity = 0.55 + shimmer * 0.75;
      poloSideMat.color.setHex(0xfef08a);
      poloSideMat.emissive.setHex(0xfbbf24);
      poloSideMat.emissiveIntensity = 0.55 + shimmer * 0.75;
    }

    shortsMat.color.setHex(0xd97706);
    shortsMat.emissive.setHex(0xf59e0b);
    shortsMat.emissiveIntensity = 0.45 + shimmer * 0.6;

    hairMat.color.setHex(0xfacc15);
    hairMat.emissive.setHex(0xfef08a);
    hairMat.emissiveIntensity = 0.75 + shimmer * 0.85;

    packMat.color.setHex(0xf59e0b);
    packMat.emissive.setHex(0xfde047);
    packMat.emissiveIntensity = 0.55 + shimmer * 0.7;

    tieMat.color.setHex(0xfef08a);
    tieMat.emissive.setHex(0xf59e0b);
    tieMat.emissiveIntensity = 0.65 + shimmer * 0.7;

    shoeMat.color.setHex(0xfef9c3);
    shoeMat.emissive.setHex(0xfbbf24);
    shoeMat.emissiveIntensity = 0.5 + shimmer * 0.6;

    auraInnerMat.opacity = 0.22 + shimmer * 0.26;
    auraOuterMat.opacity = 0.12 + flickerFast * 0.18;
    auraFlameMat.opacity = 0.38 + flickerFast * 0.52;
    auraSparkMat.opacity = 0.55 + flickerMid * 0.45;

    const shellPulse = 0.94 + shimmer * 0.16;
    auraInnerShell.scale.set(shellPulse, 0.96 + flickerMid * 0.1, shellPulse);
    auraInnerShell.rotation.y = elapsed * 3.8;

    auraOuterShell.scale.set(0.78 + flickerFast * 0.18, 1.12 + shimmer * 0.22, 0.78 + flickerFast * 0.18);
    auraOuterShell.rotation.y = -elapsed * 2.6;

    auraGroundRing.rotation.z = elapsed * 4.2;
    const ringScale = 0.88 + shimmer * 0.32;
    auraGroundRing.scale.set(ringScale, ringScale, 1);

    auraLight.intensity = 2.8 + shimmer * 3.4;

    for (let i = 0; i < flameBlades.length; i++) {
      const b = flameBlades[i];
      const wave = 0.5 + 0.5 * Math.sin(elapsed * 19.0 + b.phase);
      const lift = ((elapsed * 1.4 + b.phase) % 1) * 0.38;
      const a = b.angle + elapsed * 2.2;
      const rad = b.radius * (0.9 + wave * 0.22);
      b.mesh.position.set(Math.cos(a) * rad, b.baseY + lift, Math.sin(a) * rad);
      b.mesh.scale.set(0.75 + wave * 0.65, 0.65 + wave * 1.1, 0.75 + wave * 0.65);
      b.mesh.rotation.y = -a;
    }

    for (let i = 0; i < sparks.length; i++) {
      const sp = sparks[i];
      const u = (elapsed * sp.speed + sp.phase) % 1;
      const a = sp.phase + elapsed * 3.8 + u * 2.4;
      const r = sp.radius * (1 - u * 0.25);
      sp.mesh.position.set(Math.cos(a) * r, -0.75 + u * 1.95, Math.sin(a) * r);
      const s = Math.sin(u * Math.PI) * (0.7 + 0.6 * flickerFast);
      sp.mesh.scale.setScalar(Math.max(0.05, s));
    }
  };

  const setIdentity = (label?: string, accentHex?: number) => {
    if (typeof accentHex === 'number' && accentHex !== currentAccent) {
      currentAccent = accentHex;
      baseColors.pack = accentHex;
      baseColors.tie = accentHex;
      if (!wasGoldenActive) {
        packMat.color.setHex(accentHex);
        tieMat.color.setHex(accentHex);
      }
    }
    const nextLabel = label ?? '';
    if (nextLabel !== currentLabel || (nextLabel && typeof accentHex === 'number')) {
      currentLabel = nextLabel;
      applyNameplate(currentLabel, currentAccent);
    }
  };

  return {
    group,
    hips,
    torso,
    head,
    armL,
    armR,
    legL,
    legR,
    shadowMesh,
    fillLight,
    setGoldenAura,
    setIdentity,
    dispose: () => {
      for (const g of ownedGeos) g.dispose();
      for (const m of ownedMats) m.dispose();
      for (const t of ownedTex) t.dispose();
    },
  };
}

/**
 * Smoothly updates procedural character limb kinematics for idle, walk, sprint, dance, and jump/land.
 */
export function updateExplorerAnimation(
  handle: ExplorerCharacterHandle,
  state: CharacterAnimState,
  dt: number,
  elapsed: number
) {
  handle.setGoldenAura(Boolean(state.goldenAura), elapsed);

  const { hips, torso, head, armL, armR, legL, legR, shadowMesh } = handle;
  const moveAmp = THREE.MathUtils.clamp(state.speedRatio, 0, 1.2);
  const isMoving = moveAmp > 0.05;
  const baseHipY = 0.72;

  // Flying jump-kick hijack override (กระโดดถีบ)
  if (state.jumpKickProgress && state.jumpKickProgress > 0) {
    const k = Math.sin(state.jumpKickProgress * Math.PI);
    hips.position.set(0, 0.8 + k * 0.14, 0);
    hips.scale.set(1, 1, 1);
    hips.rotation.set(-0.34 * k, 0, 0);
    legR.rotation.set(-1.55 * k, 0, 0);
    legL.rotation.set(0.62 * k, 0, 0);
    torso.rotation.set(-0.42 * k, -0.25 * k, 0);
    armL.rotation.set(0.68 * k, 0, 0.55 * k);
    armR.rotation.set(-0.88 * k, 0, -0.42 * k);
    head.rotation.set(0.22 * k, 0, 0);
    shadowMesh.scale.setScalar(0.75);
    (shadowMesh.material as THREE.MeshBasicMaterial).opacity = 0.25;
    return;
  }

  // Seated riding motorcycle pose
  if (state.ridingMoto) {
    hips.position.x = THREE.MathUtils.damp(hips.position.x, 0, 16, dt);
    hips.position.y = THREE.MathUtils.damp(hips.position.y, baseHipY, 18, dt);
    hips.scale.set(1, 1, 1);
    hips.rotation.x = THREE.MathUtils.damp(hips.rotation.x, 0, 16, dt);
    hips.rotation.z = THREE.MathUtils.damp(hips.rotation.z, 0, 16, dt);
    legL.rotation.x = THREE.MathUtils.damp(legL.rotation.x, -0.92, 18, dt);
    legR.rotation.x = THREE.MathUtils.damp(legR.rotation.x, -0.92, 18, dt);
    legL.rotation.z = THREE.MathUtils.damp(legL.rotation.z, -0.26, 18, dt);
    legR.rotation.z = THREE.MathUtils.damp(legR.rotation.z, 0.26, 18, dt);
    armL.rotation.set(
      THREE.MathUtils.damp(armL.rotation.x, -1.06, 18, dt),
      THREE.MathUtils.damp(armL.rotation.y, 0, 16, dt),
      THREE.MathUtils.damp(armL.rotation.z, -0.18, 16, dt)
    );
    armR.rotation.set(
      THREE.MathUtils.damp(armR.rotation.x, -1.06, 18, dt),
      THREE.MathUtils.damp(armR.rotation.y, 0, 16, dt),
      THREE.MathUtils.damp(armR.rotation.z, 0.18, 16, dt)
    );
    torso.rotation.set(
      THREE.MathUtils.damp(torso.rotation.x, 0.24, 16, dt),
      THREE.MathUtils.damp(torso.rotation.y, 0, 16, dt),
      THREE.MathUtils.damp(torso.rotation.z, 0, 16, dt)
    );
    head.rotation.set(
      THREE.MathUtils.damp(head.rotation.x, -0.16, 16, dt),
      THREE.MathUtils.damp(head.rotation.y, 0, 16, dt),
      THREE.MathUtils.damp(head.rotation.z, 0, 16, dt)
    );
    shadowMesh.scale.setScalar(0.75);
    (shadowMesh.material as THREE.MeshBasicMaterial).opacity = 0.22;
    return;
  }

  // Seated pose on benches, chairs, cars, auditorium & sala seats
  if (state.seated) {
    const breath = Math.sin(elapsed * 2.1);
    hips.position.x = THREE.MathUtils.damp(hips.position.x, 0, 16, dt);
    hips.position.y = THREE.MathUtils.damp(hips.position.y, 0.34, 16, dt);
    hips.rotation.x = THREE.MathUtils.damp(hips.rotation.x, 0, 16, dt);
    hips.rotation.z = THREE.MathUtils.damp(hips.rotation.z, 0, 16, dt);
    hips.scale.set(1, 1, 1);
    legL.rotation.set(THREE.MathUtils.damp(legL.rotation.x, -1.32, 16, dt), 0, THREE.MathUtils.damp(legL.rotation.z, 0, 14, dt));
    legR.rotation.set(THREE.MathUtils.damp(legR.rotation.x, -1.32, 16, dt), 0, THREE.MathUtils.damp(legR.rotation.z, 0, 14, dt));
    armL.rotation.set(
      THREE.MathUtils.damp(armL.rotation.x, -0.45 + breath * 0.03, 12, dt),
      THREE.MathUtils.damp(armL.rotation.y, 0, 12, dt),
      THREE.MathUtils.damp(armL.rotation.z, 0.14, 12, dt)
    );
    armR.rotation.set(
      THREE.MathUtils.damp(armR.rotation.x, -0.45 - breath * 0.03, 12, dt),
      THREE.MathUtils.damp(armR.rotation.y, 0, 12, dt),
      THREE.MathUtils.damp(armR.rotation.z, -0.14, 12, dt)
    );
    torso.rotation.set(
      THREE.MathUtils.damp(torso.rotation.x, -0.05 + breath * 0.015, 12, dt),
      THREE.MathUtils.damp(torso.rotation.y, 0, 12, dt),
      THREE.MathUtils.damp(torso.rotation.z, 0, 12, dt)
    );
    head.rotation.set(
      THREE.MathUtils.damp(head.rotation.x, 0.02, 12, dt),
      THREE.MathUtils.damp(head.rotation.y, 0, 12, dt),
      THREE.MathUtils.damp(head.rotation.z, 0, 12, dt)
    );
    shadowMesh.scale.setScalar(0.72);
    (shadowMesh.material as THREE.MeshBasicMaterial).opacity = 0.28;
    return;
  }

  // Contact shadow tracks air height cleanly
  const airFactor = 1 / (1 + Math.max(0, state.airHeight) * 0.42);
  shadowMesh.scale.setScalar(0.85 + 0.2 * airFactor);
  (shadowMesh.material as THREE.MeshBasicMaterial).opacity = 0.44 * airFactor;

  if (!state.grounded) {
    if (state.somersaultProgress && state.somersaultProgress > 0) {
      hips.position.set(0, 0.74, 0);
      hips.scale.set(1, 1, 1);
      hips.rotation.set(state.somersaultProgress * Math.PI * 2, 0, 0);
      legL.rotation.set(THREE.MathUtils.damp(legL.rotation.x, -0.98, 22, dt), 0, 0);
      legR.rotation.set(THREE.MathUtils.damp(legR.rotation.x, -0.92, 22, dt), 0, 0);
      armL.rotation.set(THREE.MathUtils.damp(armL.rotation.x, -0.95, 22, dt), 0, THREE.MathUtils.damp(armL.rotation.z, 0.34, 16, dt));
      armR.rotation.set(THREE.MathUtils.damp(armR.rotation.x, -0.95, 22, dt), 0, THREE.MathUtils.damp(armR.rotation.z, -0.34, 16, dt));
      torso.rotation.set(THREE.MathUtils.damp(torso.rotation.x, 0.48, 20, dt), 0, 0);
      head.rotation.set(THREE.MathUtils.damp(head.rotation.x, 0.25, 18, dt), 0, 0);
      return;
    }

    const rise = THREE.MathUtils.clamp(state.verticalVel / 10, -1, 1);
    hips.position.x = THREE.MathUtils.damp(hips.position.x, 0, 14, dt);
    hips.position.y = THREE.MathUtils.damp(hips.position.y, 0.74, 14, dt);
    hips.rotation.x = THREE.MathUtils.damp(hips.rotation.x, 0, 18, dt);
    hips.rotation.z = THREE.MathUtils.damp(hips.rotation.z, 0, 18, dt);
    hips.scale.set(1, 1, 1);

    legL.rotation.set(THREE.MathUtils.damp(legL.rotation.x, -0.55 + rise * 0.15, 14, dt), 0, 0);
    legR.rotation.set(THREE.MathUtils.damp(legR.rotation.x, 0.45 - rise * 0.12, 14, dt), 0, 0);
    armL.rotation.set(THREE.MathUtils.damp(armL.rotation.x, -1.05 - rise * 0.25, 14, dt), 0, THREE.MathUtils.damp(armL.rotation.z, 0.26, 12, dt));
    armR.rotation.set(THREE.MathUtils.damp(armR.rotation.x, -0.75 - rise * 0.2, 14, dt), 0, THREE.MathUtils.damp(armR.rotation.z, -0.26, 12, dt));
    torso.rotation.set(THREE.MathUtils.damp(torso.rotation.x, 0.14 - rise * 0.08, 12, dt), 0, 0);
    head.rotation.set(THREE.MathUtils.damp(head.rotation.x, -0.06, 12, dt), 0, 0);
    return;
  }

  // Cool 2026 player dance mode override when standing still and grounded
  if (state.danceMove && state.danceMove !== 'none' && !isMoving) {
    hips.scale.set(1, 1, 1);
    applyDancePose(handle, state.danceMove, elapsed, 0, dt, baseHipY);
    return;
  }

  // Smoothly reset secondary dance axes when not dancing
  hips.position.x = THREE.MathUtils.damp(hips.position.x, 0, 16, dt);
  hips.rotation.x = THREE.MathUtils.damp(hips.rotation.x, 0, 18, dt);
  hips.rotation.z = THREE.MathUtils.damp(hips.rotation.z, 0, 16, dt);
  torso.rotation.z = THREE.MathUtils.damp(torso.rotation.z, 0, 14, dt);
  head.rotation.y = THREE.MathUtils.damp(head.rotation.y, 0, 14, dt);
  head.rotation.z = THREE.MathUtils.damp(head.rotation.z, 0, 14, dt);
  armL.rotation.y = THREE.MathUtils.damp(armL.rotation.y, 0, 14, dt);
  armR.rotation.y = THREE.MathUtils.damp(armR.rotation.y, 0, 14, dt);
  legL.rotation.z = THREE.MathUtils.damp(legL.rotation.z, 0, 14, dt);
  legR.rotation.z = THREE.MathUtils.damp(legR.rotation.z, 0, 14, dt);

  // Landing squash-and-stretch recovery
  const squash = state.landingSquash;
  const scaleY = 1 - squash * 0.14;
  const scaleXZ = 1 + squash * 0.08;
  hips.scale.set(scaleXZ, scaleY, scaleXZ);

  if (isMoving) {
    const stride = Math.sin(state.stridePhase);
    const bounce = Math.abs(Math.cos(state.stridePhase));
    const maxSwing = state.sprinting ? 0.92 : 0.62 * Math.min(1, moveAmp * 1.6);
    const armSwing = state.sprinting ? 1.02 : 0.68 * Math.min(1, moveAmp * 1.6);
    const lean = state.sprinting ? 0.25 : 0.09 * Math.min(1, moveAmp * 1.4);

    legL.rotation.x = stride * maxSwing;
    legR.rotation.x = -stride * maxSwing;
    if (state.holdingBall) {
      armL.rotation.x = THREE.MathUtils.damp(armL.rotation.x, -0.95, 16, dt);
      armR.rotation.x = THREE.MathUtils.damp(armR.rotation.x, -0.95 + Math.sin(elapsed * 8) * 0.15, 16, dt);
      armL.rotation.z = THREE.MathUtils.damp(armL.rotation.z, -0.22, 14, dt);
      armR.rotation.z = THREE.MathUtils.damp(armR.rotation.z, 0.22, 14, dt);
    } else {
      armL.rotation.x = -stride * armSwing;
      armR.rotation.x = stride * armSwing;
      armL.rotation.z = THREE.MathUtils.damp(armL.rotation.z, 0.12, 12, dt);
      armR.rotation.z = THREE.MathUtils.damp(armR.rotation.z, -0.12, 12, dt);
    }

    torso.rotation.x = THREE.MathUtils.damp(torso.rotation.x, lean, 12, dt);
    torso.rotation.y = stride * (state.sprinting ? 0.11 : 0.05);
    head.rotation.x = THREE.MathUtils.damp(head.rotation.x, -lean * 0.45, 12, dt);

    const bobAmp = state.sprinting ? 0.085 : 0.045;
    hips.position.y = baseHipY + bounce * bobAmp - squash * 0.08;
  } else {
    // Calm idle breathing
    const breath = Math.sin(elapsed * 2.4);
    legL.rotation.x = THREE.MathUtils.damp(legL.rotation.x, 0, 12, dt);
    legR.rotation.x = THREE.MathUtils.damp(legR.rotation.x, 0, 12, dt);
    if (state.holdingBall) {
      armL.rotation.x = THREE.MathUtils.damp(armL.rotation.x, -0.88, 14, dt);
      armR.rotation.x = THREE.MathUtils.damp(armR.rotation.x, -0.88, 14, dt);
      armL.rotation.z = THREE.MathUtils.damp(armL.rotation.z, -0.22, 12, dt);
      armR.rotation.z = THREE.MathUtils.damp(armR.rotation.z, 0.22, 12, dt);
    } else {
      armL.rotation.x = THREE.MathUtils.damp(armL.rotation.x, breath * 0.04, 10, dt);
      armR.rotation.x = THREE.MathUtils.damp(armR.rotation.x, -breath * 0.04, 10, dt);
      armL.rotation.z = THREE.MathUtils.damp(armL.rotation.z, 0.06, 10, dt);
      armR.rotation.z = THREE.MathUtils.damp(armR.rotation.z, -0.06, 10, dt);
    }
    torso.rotation.x = THREE.MathUtils.damp(torso.rotation.x, 0.02 + breath * 0.015, 10, dt);
    torso.rotation.y = THREE.MathUtils.damp(torso.rotation.y, 0, 10, dt);
    head.rotation.x = THREE.MathUtils.damp(head.rotation.x, 0, 10, dt);
    hips.position.y = THREE.MathUtils.damp(hips.position.y, baseHipY + breath * 0.012 - squash * 0.08, 12, dt);
  }

  // Dynamic kick / shoot swing override on right leg & arms
  if (state.kickProgress && state.kickProgress > 0) {
    const k = Math.sin(state.kickProgress * Math.PI);
    legR.rotation.x = -1.25 * k;
    legL.rotation.x = 0.28 * k;
    armL.rotation.x = -0.75 * k;
    armR.rotation.x = 0.65 * k;
    torso.rotation.x = -0.18 * k;
  }
}

/**
 * Reusable NPC driver figure that tumbles out onto the road when jump-kick hijacked.
 */
export function createEjectedNpcActor(mats: CampusMaterials): EjectedNpcHandle {
  const group = new THREE.Group();
  group.name = 'EjectedNpcActor';
  group.visible = false;

  const ownedGeos: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeos.push(g);
    return g;
  };

  const skinMat = mats.getColorMat(0xf4c7a5);
  const jacketMat = mats.getColorMat(0xf59e0b);
  const pantsMat = mats.wallMatteBlack;
  const helmetMat = mats.getColorMat(0xef4444);

  const torso = new THREE.Group();
  torso.position.y = 0.72;
  group.add(torso);

  const body = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.56, 0.28)), jacketMat);
  body.position.y = 0.28;
  torso.add(body);

  const head = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.24, 0)), skinMat);
  head.position.y = 0.74;
  const cap = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.26, 0)), helmetMat);
  cap.position.set(0, 0.79, -0.02);
  cap.scale.set(1.02, 0.85, 1.04);
  torso.add(head, cap);

  const makeLimb = (w: number, h: number, d: number, mat: THREE.Material, px: number, py: number, parent: THREE.Object3D) => {
    const pivot = new THREE.Group();
    pivot.position.set(px, py, 0);
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.y = -h * 0.5;
    pivot.add(mesh);
    parent.add(pivot);
    return pivot;
  };

  const armL = makeLimb(0.14, 0.44, 0.14, skinMat, -0.32, 0.5, torso);
  const armR = makeLimb(0.14, 0.44, 0.14, skinMat, 0.32, 0.5, torso);
  const legL = makeLimb(0.17, 0.56, 0.19, pantsMat, -0.13, 0.72, group);
  const legR = makeLimb(0.17, 0.56, 0.19, pantsMat, 0.13, 0.72, group);

  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return {
    group,
    torso,
    armL,
    armR,
    legL,
    legR,
    dispose: () => {
      for (const g of ownedGeos) g.dispose();
    },
  };
}
