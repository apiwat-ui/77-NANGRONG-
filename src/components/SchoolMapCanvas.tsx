import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CAMPUS_LOCATIONS, CampusLocation } from '../data/campusLocations';
import { NetPlayerState } from '../shared/multiplayerProtocol';
import { AnimatedSceneHandles, AnimatedSportBall, buildNangrongCampus } from '../three/builders';
import {
  buildCampusCollisionWorld,
  getSupportHeightAt,
  resolvePlayerCollisions,
} from '../three/campusCollision';
import { createCampusMaterials, CampusMaterials } from '../three/materials';
import { MultiplayerClient } from '../three/multiplayerClient';
import {
  applyDancePose,
  createEjectedNpcActor,
  createExplorerCharacter,
  DanceMoveId,
  ExplorerCharacterHandle,
  updateExplorerAnimation,
} from '../three/playerCharacter';
import {
  computeVehicleSeatWorldPose,
  WalkActionPrompt,
  WalkInteractionManager,
} from '../three/walkInteractions';

export type LightingMode = 'day' | 'evening' | 'night';
export type LabelMode = 'priority' | 'all' | 'hidden';
export type AutoPreviewMode = 'off' | 'orbit360';

export interface WalkInputState {
  joyX: number;
  joyY: number;
  mobileSprint: boolean;
  jumpBufferedUntil: number;
  actionTrigger: number;
}

export interface SchoolMapCanvasProps {
  selectedId: string | null;
  labelMode: LabelMode;
  lightingMode: LightingMode;
  autoPreviewMode: AutoPreviewMode;
  walkMode: boolean;
  danceMove: DanceMoveId;
  walkInputRef: React.MutableRefObject<WalkInputState>;
  resetToken: number;
  onSelectLocation: (id: string | null) => void;
  onStopAutoPreview: () => void;
  onEnterWalkMode: () => void;
  onDanceMoveChange?: (move: DanceMoveId) => void;
  onWalkPromptChange?: (prompt: WalkActionPrompt | null) => void;
  onWalkBannerChange?: (banner: string | null) => void;
  onGoldenAuraChange?: (active: boolean) => void;
  onWebglError?: (msg: string) => void;
}

const OVERVIEW_CAM = new THREE.Vector3(16, 86, 134);
const OVERVIEW_TARGET = new THREE.Vector3(16, 0, -6);
const AERIAL_ORBIT_CAM = new THREE.Vector3(16, 108, 146);
const AERIAL_ORBIT_TARGET = new THREE.Vector3(16, 0, -6);

// Pre-allocated math helpers (zero GC in loop)
const _projVec = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _trackPos = new THREE.Vector3();
const _trackTangent = new THREE.Vector3();
const _orbitOffset = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);

export const SchoolMapCanvas: React.FC<SchoolMapCanvasProps> = ({
  selectedId,
  labelMode,
  lightingMode,
  autoPreviewMode,
  walkMode,
  danceMove,
  walkInputRef,
  resetToken,
  onSelectLocation,
  onStopAutoPreview,
  onEnterWalkMode,
  onDanceMoveChange,
  onWalkPromptChange,
  onWalkBannerChange,
  onGoldenAuraChange,
  onWebglError,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelContainerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  // Mutable refs for latest React props inside animation loop
  const selectedIdRef = useRef<string | null>(selectedId);
  const labelModeRef = useRef<LabelMode>(labelMode);
  const lightingModeRef = useRef<LightingMode>(lightingMode);
  const autoPreviewModeRef = useRef<AutoPreviewMode>(autoPreviewMode);
  const walkModeRef = useRef<boolean>(walkMode);
  const danceMoveRef = useRef<DanceMoveId>(danceMove);
  const onSelectRef = useRef(onSelectLocation);
  const onStopAutoPreviewRef = useRef(onStopAutoPreview);
  const onEnterWalkModeRef = useRef(onEnterWalkMode);
  const onDanceMoveChangeRef = useRef(onDanceMoveChange);
  const onWalkPromptRef = useRef(onWalkPromptChange);
  const onWalkBannerRef = useRef(onWalkBannerChange);
  const onGoldenAuraRef = useRef(onGoldenAuraChange);

  const cameraFlightRef = useRef<{
    active: boolean;
    camPos: THREE.Vector3;
    targetPos: THREE.Vector3;
  }>({
    active: false,
    camPos: OVERVIEW_CAM.clone(),
    targetPos: OVERVIEW_TARGET.clone(),
  });

  const sceneLightingRef = useRef<{
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    sunLight: THREE.DirectionalLight;
    hemiLight: THREE.HemisphereLight;
    rimLight: THREE.DirectionalLight;
    stars: THREE.Points;
    moonGroup: THREE.Group;
    mats: CampusMaterials;
    animHandles: AnimatedSceneHandles;
    playerHandle: ExplorerCharacterHandle;
    mpClient: MultiplayerClient;
    controls: OrbitControls;
    isSoftwareGl: boolean;
    onWalkModeChanged: (active: boolean) => void;
    onDanceStarted: () => void;
  } | null>(null);

  const applyLightingMode = (
    rig: NonNullable<typeof sceneLightingRef.current>,
    mode: LightingMode
  ) => {
    const { scene, renderer, sunLight, hemiLight, rimLight, stars, moonGroup, mats, animHandles, isSoftwareGl } = rig;
    if (mode === 'evening') {
      scene.background = new THREE.Color(0xffcfa8);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(0xffcfa8);
      }
      scene.environmentIntensity = 0.65;
      sunLight.color.setHex(0xff9f5a);
      sunLight.intensity = 1.7;
      sunLight.position.set(115, 42, 75);
      sunLight.castShadow = !isSoftwareGl;
      hemiLight.color.setHex(0xffc899);
      hemiLight.groundColor.setHex(0x6b5344);
      hemiLight.intensity = 0.75;
      rimLight.color.setHex(0xfde68a);
      rimLight.intensity = 0.36;
      renderer.toneMappingExposure = 1.02;
      stars.visible = false;
      moonGroup.visible = false;
      mats.cloudMat.color.setHex(0xffe6cc);
      mats.setShowcaseWindowsMode('evening');
      mats.windowGlass.emissive.setHex(0xf59e0b);
      mats.windowGlass.emissiveIntensity = 0.65;
      mats.lampGlowMat.emissiveIntensity = 1.1;
      mats.buildingLightMat.color.setHex(0xfffbeb);
      mats.buildingLightMat.emissive.setHex(0xfef08a);
      mats.buildingLightMat.emissiveIntensity = 1.2;
      mats.domeLightMat.emissiveIntensity = 1.0;
      mats.garageLightMat.emissiveIntensity = 1.0;
      mats.stadiumFloodMat.emissiveIntensity = 1.0;
      mats.cafeGlowMat.color.setHex(0xffedd5);
      mats.cafeGlowMat.emissive.setHex(0xfb923c);
      mats.cafeGlowMat.emissiveIntensity = 1.1;
      mats.streetLampMat.emissiveIntensity = 1.0;
      mats.parkLampMat.emissiveIntensity = 1.0;
      mats.haloWarmMat.opacity = 0.16;
      mats.haloCoolMat.opacity = 0.15;
      mats.tvScreenMat.emissiveIntensity = 0.55;
      mats.cafeMenuTvMat.emissiveIntensity = 0.55;
      mats.pcMonitorMat.emissiveIntensity = 0.5;
      mats.astronomyWallMat.emissiveIntensity = 0.45;
      mats.movieScreenMat.emissiveIntensity = 1.8;
      mats.waterfallStream.emissiveIntensity = 0.25;
      mats.waterfallFoam.emissiveIntensity = 0.3;
      // Keep PointLights off in Evening mode (warm sunset directional + emissive lamps/windows handle twilight without 18x per-pixel PointLight + shadow cost)
      for (let i = 0; i < animHandles.nightLights.length; i++) {
        const nl = animHandles.nightLights[i];
        nl.light.color.setHex(nl.baseColor);
        nl.light.visible = false;
        nl.light.intensity = 0;
      }
      for (let i = 0; i < animHandles.nightGlowMeshes.length; i++) {
        animHandles.nightGlowMeshes[i].visible = true;
      }
      mats.reunion77SignMat.emissiveIntensity = 0.95;
      for (let i = 0; i < animHandles.concertBand.beamCones.length; i++) {
        const bc = animHandles.concertBand.beamCones[i];
        bc.mesh.visible = true;
        bc.mat.opacity = 0.2;
      }
      for (let i = 0; i < animHandles.concertBand.stageLamps.length; i++) {
        animHandles.concertBand.stageLamps[i].mat.emissiveIntensity = 1.6;
      }
    } else if (mode === 'night') {
      scene.background = new THREE.Color(0x020611);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(0x020611);
      }
      scene.environmentIntensity = 0.04;
      sunLight.color.setHex(0x4f75b8);
      sunLight.intensity = 0.12;
      sunLight.position.set(-65, 95, 70);
      // Skip full-scene shadow map pass & PCF sampling in night mode for smooth framerate
      sunLight.castShadow = false;
      hemiLight.color.setHex(0x162447);
      hemiLight.groundColor.setHex(0x04070f);
      hemiLight.intensity = 0.16;
      rimLight.color.setHex(0x3b82f6);
      rimLight.intensity = 0.08;
      renderer.toneMappingExposure = 1.06;
      stars.visible = true;
      moonGroup.visible = false;
      mats.cloudMat.color.setHex(0x172033);
      mats.setShowcaseWindowsMode('night');
      mats.windowGlass.emissive.setHex(0xfde047);
      mats.windowGlass.emissiveIntensity = 1.5;
      mats.lampGlowMat.emissiveIntensity = 2.4;
      mats.buildingLightMat.color.setHex(0xfffbeb);
      mats.buildingLightMat.emissive.setHex(0xfef08a);
      mats.buildingLightMat.emissiveIntensity = 2.8;
      mats.domeLightMat.emissiveIntensity = 2.8;
      mats.garageLightMat.emissiveIntensity = 2.6;
      mats.stadiumFloodMat.emissiveIntensity = 2.8;
      mats.cafeGlowMat.color.setHex(0xffedd5);
      mats.cafeGlowMat.emissive.setHex(0xfb923c);
      mats.cafeGlowMat.emissiveIntensity = 2.6;
      mats.streetLampMat.emissiveIntensity = 2.4;
      mats.parkLampMat.emissiveIntensity = 2.4;
      mats.haloWarmMat.opacity = 0.36;
      mats.haloCoolMat.opacity = 0.34;
      mats.tvScreenMat.emissiveIntensity = 1.35;
      mats.cafeMenuTvMat.emissiveIntensity = 0.85;
      mats.pcMonitorMat.emissiveIntensity = 0.75;
      mats.astronomyWallMat.emissiveIntensity = 0.55;
      mats.movieScreenMat.emissiveIntensity = 2.15;
      mats.waterfallStream.emissiveIntensity = 0.72;
      mats.waterfallFoam.emissiveIntensity = 0.85;
      for (let i = 0; i < animHandles.nightLights.length; i++) {
        const nl = animHandles.nightLights[i];
        nl.light.color.setHex(nl.baseColor);
        if (nl.nightOff) {
          nl.light.visible = false;
          nl.light.intensity = 0;
        } else {
          nl.light.visible = true;
          nl.light.intensity = nl.nightIntensity;
        }
      }
      for (let i = 0; i < animHandles.nightGlowMeshes.length; i++) {
        const mesh = animHandles.nightGlowMeshes[i];
        mesh.visible = !mesh.userData.nightOff;
      }
      mats.reunion77SignMat.emissiveIntensity = 1.28;
      for (let i = 0; i < animHandles.concertBand.beamCones.length; i++) {
        const bc = animHandles.concertBand.beamCones[i];
        bc.mesh.visible = true;
        bc.mat.opacity = 0.32;
      }
      for (let i = 0; i < animHandles.concertBand.stageLamps.length; i++) {
        animHandles.concertBand.stageLamps[i].mat.emissiveIntensity = 2.4;
      }
    } else {
      scene.background = new THREE.Color(0xb6dcf7);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(0xb6dcf7);
      }
      scene.environmentIntensity = 0.45;
      sunLight.color.setHex(0xfff5e0);
      sunLight.intensity = 0.78;
      sunLight.position.set(75, 115, 85);
      sunLight.castShadow = !isSoftwareGl;
      hemiLight.color.setHex(0x9bd6ff);
      hemiLight.groundColor.setHex(0x709e58);
      hemiLight.intensity = 0.46;
      rimLight.color.setHex(0xdbeafe);
      rimLight.intensity = 0.22;
      renderer.toneMappingExposure = 0.82;
      stars.visible = false;
      moonGroup.visible = false;
      mats.cloudMat.color.setHex(0xf1f5f9);
      mats.setShowcaseWindowsMode('day');
      mats.windowGlass.emissive.setHex(0x1e3a8a);
      mats.windowGlass.emissiveIntensity = 0.14;
      mats.lampGlowMat.emissiveIntensity = 0.08;
      mats.buildingLightMat.color.setHex(0xfffbeb);
      mats.buildingLightMat.emissive.setHex(0xfef08a);
      mats.buildingLightMat.emissiveIntensity = 0.06;
      mats.domeLightMat.emissiveIntensity = 0.08;
      mats.garageLightMat.emissiveIntensity = 0.08;
      mats.stadiumFloodMat.emissiveIntensity = 0.08;
      mats.cafeGlowMat.color.setHex(0xffedd5);
      mats.cafeGlowMat.emissive.setHex(0xfb923c);
      mats.cafeGlowMat.emissiveIntensity = 0.08;
      mats.streetLampMat.emissiveIntensity = 0.08;
      mats.parkLampMat.emissiveIntensity = 0.08;
      mats.tvScreenMat.emissiveIntensity = 0.3;
      mats.cafeMenuTvMat.emissiveIntensity = 0.35;
      mats.pcMonitorMat.emissiveIntensity = 0.35;
      mats.astronomyWallMat.emissiveIntensity = 0.35;
      mats.movieScreenMat.emissiveIntensity = 1.2;
      mats.waterfallStream.emissiveIntensity = 0.18;
      mats.waterfallFoam.emissiveIntensity = 0.22;
      for (let i = 0; i < animHandles.nightLights.length; i++) {
        const nl = animHandles.nightLights[i];
        nl.light.color.setHex(nl.baseColor);
        nl.light.visible = false;
        nl.light.intensity = 0;
      }
      for (let i = 0; i < animHandles.nightGlowMeshes.length; i++) {
        animHandles.nightGlowMeshes[i].visible = false;
      }
      mats.reunion77SignMat.emissiveIntensity = 0.45;
      for (let i = 0; i < animHandles.concertBand.beamCones.length; i++) {
        const bc = animHandles.concertBand.beamCones[i];
        bc.mesh.visible = true;
        bc.mat.opacity = 0.07;
      }
      for (let i = 0; i < animHandles.concertBand.stageLamps.length; i++) {
        animHandles.concertBand.stageLamps[i].mat.emissiveIntensity = 0.9;
      }
    }
  };

  useEffect(() => {
    selectedIdRef.current = selectedId;
    if (selectedId) {
      const loc = CAMPUS_LOCATIONS.find((l) => l.id === selectedId);
      if (loc) {
        cameraFlightRef.current.camPos.set(
          loc.position[0] + loc.cameraOffset[0],
          loc.position[1] + loc.cameraOffset[1],
          loc.position[2] + loc.cameraOffset[2]
        );
        cameraFlightRef.current.targetPos.set(
          loc.position[0] + loc.targetOffset[0],
          loc.position[1] + loc.targetOffset[1],
          loc.position[2] + loc.targetOffset[2]
        );
        cameraFlightRef.current.active = true;
      }
    }
  }, [selectedId]);

  useEffect(() => {
    labelModeRef.current = labelMode;
  }, [labelMode]);

  useEffect(() => {
    autoPreviewModeRef.current = autoPreviewMode;
    if (autoPreviewMode === 'orbit360') {
      cameraFlightRef.current.camPos.copy(AERIAL_ORBIT_CAM);
      cameraFlightRef.current.targetPos.copy(AERIAL_ORBIT_TARGET);
      cameraFlightRef.current.active = true;
    }
  }, [autoPreviewMode]);

  useEffect(() => {
    onSelectRef.current = onSelectLocation;
    onStopAutoPreviewRef.current = onStopAutoPreview;
    onEnterWalkModeRef.current = onEnterWalkMode;
    onWalkPromptRef.current = onWalkPromptChange;
    onWalkBannerRef.current = onWalkBannerChange;
    onGoldenAuraRef.current = onGoldenAuraChange;
  }, [
    onSelectLocation,
    onStopAutoPreview,
    onEnterWalkMode,
    onWalkPromptChange,
    onWalkBannerChange,
    onGoldenAuraChange,
  ]);

  useEffect(() => {
    onDanceMoveChangeRef.current = onDanceMoveChange;
  }, [onDanceMoveChange]);

  useEffect(() => {
    walkModeRef.current = walkMode;
    const rig = sceneLightingRef.current;
    if (!rig) return;
    rig.onWalkModeChanged(walkMode);
  }, [walkMode]);

  useEffect(() => {
    const prev = danceMoveRef.current;
    danceMoveRef.current = danceMove;
    if (prev === 'none' && danceMove !== 'none' && walkModeRef.current) {
      sceneLightingRef.current?.onDanceStarted();
    }
  }, [danceMove]);

  useEffect(() => {
    lightingModeRef.current = lightingMode;
    const rig = sceneLightingRef.current;
    if (!rig) return;
    applyLightingMode(rig, lightingMode);
    rig.playerHandle.fillLight.visible = lightingMode === 'night' && walkModeRef.current;
    rig.playerHandle.fillLight.intensity = lightingMode === 'night' ? 0.85 : 0;
  }, [lightingMode]);

  useEffect(() => {
    if (resetToken > 0) {
      cameraFlightRef.current.camPos.copy(OVERVIEW_CAM);
      cameraFlightRef.current.targetPos.copy(OVERVIEW_TARGET);
      cameraFlightRef.current.active = true;
    }
  }, [resetToken]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebglError?.('ไม่สามารถเปิดใช้งาน WebGL ได้ในเบราว์เซอร์นี้');
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc8e8ff);
    scene.fog = new THREE.Fog(0xc8e8ff, 230, 500);

    // Procedural Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Camera & OrbitControls (widen vertical FOV slightly on portrait viewports so buildings fit cleanly)
    const camera = new THREE.PerspectiveCamera(width < height ? 52 : 42, width / height, 0.5, 750);
    camera.position.copy(
      autoPreviewModeRef.current === 'orbit360' ? AERIAL_ORBIT_CAM : OVERVIEW_CAM
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(OVERVIEW_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.12;
    controls.minDistance = 14;
    controls.maxDistance = 280;
    controls.panSpeed = 0.9;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 1.0;

    // Cancel camera flight & auto-preview when user interacts manually
    controls.addEventListener('start', () => {
      cameraFlightRef.current.active = false;
      if (autoPreviewModeRef.current !== 'off') {
        onStopAutoPreviewRef.current();
      }
    });

    // 3-Point Lighting Rig (Daylight baseline lowered by 30%)
    const hemiLight = new THREE.HemisphereLight(0x9bd6ff, 0x709e58, 0.63);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.085);
    sunLight.position.set(75, 115, 85);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 360;
    const d = 155;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.025;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.315);
    rimLight.position.set(-90, 50, -90);
    scene.add(rimLight);

    // Starfield dome for Night mode
    const starCount = 320;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = (0.12 + ((i * 29) % 70) / 100) * (Math.PI / 2);
      const rad = 290 + (i % 5) * 12;
      starPositions[i * 3] = Math.cos(theta) * Math.cos(phi) * rad;
      starPositions[i * 3 + 1] = Math.sin(phi) * rad;
      starPositions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * rad;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xf8fafc, size: 1.8, sizeAttenuation: true });
    const stars = new THREE.Points(starGeo, starMat);
    stars.visible = false;
    scene.add(stars);

    // Giant Full Moon rising high in the night sky behind Building 4 (พระจันทร์ดวงโตลอยสูงหลังอาคาร 4)
    const moonGroup = new THREE.Group();
    moonGroup.position.set(-4, 27.5, -138);
    moonGroup.visible = false;
    const moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(12.2, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3, fog: false })
    );
    moonGroup.add(moonMesh);
    for (const [cx, cy, cz, cr] of [
      [-4.2, 3.6, 10.6, 2.5],
      [4.5, -2.4, 10.8, 3.0],
      [-2.2, -5.2, 10.4, 1.9],
      [3.2, 5.4, 9.8, 2.1],
    ]) {
      const crater = new THREE.Mesh(
        new THREE.SphereGeometry(cr, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xfde68a, fog: false })
      );
      crater.position.set(cx, cy, cz);
      crater.scale.z = 0.45;
      moonGroup.add(crater);
    }
    const moonInnerHalo = new THREE.Mesh(
      new THREE.SphereGeometry(15.6, 24, 18),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        fog: false,
      })
    );
    const moonOuterHalo = new THREE.Mesh(
      new THREE.SphereGeometry(20.5, 24, 18),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.09,
        depthWrite: false,
        fog: false,
      })
    );
    moonGroup.add(moonInnerHalo, moonOuterHalo);
    scene.add(moonGroup);

    // Build Campus Geometry + Walkable Collision World + Explorer Character + Interactive Manager
    const mats = createCampusMaterials(renderer);
    const animHandles = buildNangrongCampus(scene, mats);
    const ballByMesh = new Map<THREE.Object3D, AnimatedSportBall>();
    for (let i = 0; i < animHandles.sportBalls.length; i++) {
      ballByMesh.set(animHandles.sportBalls[i].mesh, animHandles.sportBalls[i]);
    }
    const collisionWorld = buildCampusCollisionWorld(
      animHandles.clickableGroups,
      animHandles.walkable
    );
    const ejectedNpc = createEjectedNpcActor(mats);
    scene.add(ejectedNpc.group);
    const walkInteractions = new WalkInteractionManager(animHandles, collisionWorld, ejectedNpc);
    let lastEmittedPromptKey: string | null = null;
    let lastEmittedBanner: string | null = null;
    let lastEmittedGoldenAura = false;

    const emitWalkUi = (prompt: WalkActionPrompt | null, banner: string | null) => {
      const nextKey = prompt ? `${prompt.kind}:${prompt.label}` : null;
      if (nextKey !== lastEmittedPromptKey) {
        lastEmittedPromptKey = nextKey;
        onWalkPromptRef.current?.(prompt);
      }
      if (banner !== lastEmittedBanner) {
        lastEmittedBanner = banner;
        onWalkBannerRef.current?.(banner);
      }
    };

    const emitGoldenAuraUi = (active: boolean) => {
      if (active !== lastEmittedGoldenAura) {
        lastEmittedGoldenAura = active;
        onGoldenAuraRef.current?.(active);
      }
    };

    // Real-time Multiplayer Remote Players Pool
    interface RemotePlayerEntry {
      state: NetPlayerState;
      handle: ExplorerCharacterHandle;
      pos: THREE.Vector3;
      yaw: number;
      stridePhase: number;
    }
    const remotePlayers = new Map<string, RemotePlayerEntry>();
    const _remoteSeatPos = new THREE.Vector3();

    const spawnOrUpdateRemotePlayer = (p: NetPlayerState, snap = false) => {
      let entry = remotePlayers.get(p.id);
      if (!entry) {
        const handle = createExplorerCharacter(mats, {
          accentColor: p.colorHex,
          label: p.name,
        });
        handle.group.position.set(p.x, p.y, p.z);
        handle.group.rotation.y = p.yaw;
        handle.group.visible = p.walkMode;
        handle.shadowMesh.position.set(p.x, p.y + 0.03, p.z);
        handle.shadowMesh.visible = p.walkMode;
        scene.add(handle.group);
        scene.add(handle.shadowMesh);
        entry = {
          state: p,
          handle,
          pos: new THREE.Vector3(p.x, p.y, p.z),
          yaw: p.yaw,
          stridePhase: 0,
        };
        remotePlayers.set(p.id, entry);
      } else {
        if (entry.state.name !== p.name || entry.state.colorHex !== p.colorHex) {
          entry.handle.setIdentity(p.name, p.colorHex);
        }
        entry.state = p;
        if (snap) {
          entry.pos.set(p.x, p.y, p.z);
          entry.yaw = p.yaw;
        }
      }
    };

    const removeRemotePlayer = (id: string) => {
      const entry = remotePlayers.get(id);
      if (!entry) return;
      scene.remove(entry.handle.group);
      scene.remove(entry.handle.shadowMesh);
      entry.handle.dispose();
      remotePlayers.delete(id);
    };

    const playerHandle = createExplorerCharacter(mats, {
      accentColor: 0xdc2626,
      shirtColor: 0xdc2626,
      pantsColor: 0x1e293b,
      showBackpack: false,
    });
    const playerPos = new THREE.Vector3(57.2, 0.22, -8.0); // Dome 1 entrance (โดมเข้าแถว)
    let playerYaw = Math.atan2(37.8 - playerPos.x, -12.0 - playerPos.z); // Face toward Canteen (โรงอาหาร)
    let velX = 0;
    let velZ = 0;
    let verticalVel = 0;
    let grounded = true;
    let coyoteTimer = 0;
    let airTime = 0;
    let hasAirJump = false;
    let somersaultTimer = 0;
    const SOMERSAULT_DURATION = 0.68;
    let landingSquash = 0;
    let stridePhase = 0;
    let camYaw = playerYaw;
    let camPitch = 0.34;
    let camDist = 8.6;
    let baseFov = width < height ? 52 : 42;
    let lookDragging = false;
    let lookPointerId: number | null = null;
    let lookLastPos = { x: 0, y: 0 };
    let lastManualLookTime = 0;
    let walkEntrySmoothUntil = 0;

    const mpClient = new MultiplayerClient({
      onInit: (msg) => {
        for (const id of Array.from(remotePlayers.keys())) {
          removeRemotePlayer(id);
        }
        walkInteractions.clearNetworkState();
        walkInteractions.setSelfId(msg.selfId);
        for (let i = 0; i < msg.vehicles.length; i++) {
          walkInteractions.applyRemoteVehicleState(msg.vehicles[i]);
        }
        for (let i = 0; i < msg.balls.length; i++) {
          walkInteractions.applyRemoteBallState(msg.balls[i], '');
        }
        for (let i = 0; i < msg.players.length; i++) {
          spawnOrUpdateRemotePlayer(msg.players[i], true);
        }
        mpClient.sendPlayerUpdate(
          {
            walkMode: walkModeRef.current,
            x: playerPos.x,
            y: playerPos.y,
            z: playerPos.z,
            yaw: playerYaw,
            speedRatio: 0,
            sprinting: false,
            grounded: true,
            verticalVel: 0,
            airHeight: 0,
            seated: false,
            ridingMoto: false,
            kickProgress: 0,
            jumpKickProgress: 0,
            somersaultProgress: 0,
            holdingBall: false,
            goldenAura: walkInteractions.isGoldenAuraActive(),
            vehicleIdx: walkInteractions.getActiveVehicleInfo().idx,
            vehicleSeat: walkInteractions.getActiveVehicleInfo().seat,
          },
          true
        );
      },
      onPlayerJoined: (player) => {
        spawnOrUpdateRemotePlayer(player, true);
      },
      onPlayerProfile: (id, name, colorHex) => {
        const entry = remotePlayers.get(id);
        if (!entry) return;
        entry.state.name = name;
        entry.state.colorHex = colorHex;
        entry.handle.setIdentity(name, colorHex);
      },
      onPlayerState: (player) => {
        spawnOrUpdateRemotePlayer(player, false);
      },
      onPlayerLeft: (id) => {
        removeRemotePlayer(id);
      },
      onVehicleUpdate: (vehicle, hijackedBy) => {
        walkInteractions.applyRemoteVehicleState(vehicle, hijackedBy);
      },
      onVehicleDenied: (vehicleIdx, reason) => {
        walkInteractions.applyRemoteVehicleDenied(vehicleIdx, reason);
      },
      onSportBall: (ball, actorId) => {
        walkInteractions.applyRemoteBallState(ball, actorId);
      },
    });

    walkInteractions.setNetworkCallbacks({
      onVehicleEnter: (payload) => mpClient.sendVehicleEnter(payload),
      onVehicleExit: (vehicleIdx) => mpClient.sendVehicleExit(vehicleIdx),
      onVehicleState: (payload) => mpClient.sendVehicleState(payload),
      onSportBall: (payload) => mpClient.sendSportBall(payload),
    });

    playerHandle.group.position.copy(playerPos);
    playerHandle.group.rotation.y = playerYaw;
    playerHandle.group.visible = walkModeRef.current;
    playerHandle.shadowMesh.position.set(playerPos.x, playerPos.y + 0.03, playerPos.z);
    playerHandle.shadowMesh.visible = walkModeRef.current;
    playerHandle.fillLight.visible =
      lightingModeRef.current === 'night' && walkModeRef.current;
    playerHandle.fillLight.intensity = lightingModeRef.current === 'night' ? 0.85 : 0;
    scene.add(playerHandle.group);
    scene.add(playerHandle.shadowMesh);

    const onWalkModeChanged = (active: boolean) => {
      controls.enabled = !active;
      playerHandle.group.visible = active;
      playerHandle.shadowMesh.visible = active;
      playerHandle.fillLight.visible = active && lightingModeRef.current === 'night';
      if (active) {
        cameraFlightRef.current.active = false;
        camYaw = danceMoveRef.current !== 'none' ? playerYaw + Math.PI - 0.34 : playerYaw;
        camPitch = danceMoveRef.current !== 'none' ? 0.24 : 0.34;
        walkEntrySmoothUntil = performance.now() + 900;
        mpClient.sendPlayerUpdate(
          {
            walkMode: true,
            x: playerPos.x,
            y: playerPos.y,
            z: playerPos.z,
            yaw: playerYaw,
            speedRatio: 0,
            sprinting: false,
            grounded: true,
            verticalVel: 0,
            airHeight: 0,
            seated: false,
            ridingMoto: false,
            kickProgress: 0,
            jumpKickProgress: 0,
            somersaultProgress: 0,
            holdingBall: false,
            goldenAura: false,
            vehicleIdx: null,
            vehicleSeat: null,
          },
          true
        );
      } else {
        walkInteractions.exitLocalOnlyForWalkExit();
        airTime = 0;
        hasAirJump = false;
        somersaultTimer = 0;
        emitWalkUi(null, null);
        emitGoldenAuraUi(false);
        playerHandle.setGoldenAura(false, 0);
        lookDragging = false;
        lookPointerId = null;
        camera.fov = baseFov;
        camera.updateProjectionMatrix();
        controls.target.set(playerPos.x, playerPos.y + 1.4, playerPos.z);
        controls.update();
        mpClient.sendPlayerUpdate(
          {
            walkMode: false,
            x: playerPos.x,
            y: playerPos.y,
            z: playerPos.z,
            yaw: playerYaw,
            speedRatio: 0,
            sprinting: false,
            grounded: true,
            verticalVel: 0,
            airHeight: 0,
            seated: false,
            ridingMoto: false,
            kickProgress: 0,
            jumpKickProgress: 0,
            somersaultProgress: 0,
            holdingBall: false,
            goldenAura: false,
            vehicleIdx: null,
            vehicleSeat: null,
          },
          true
        );
      }
    };

    if (walkModeRef.current) {
      controls.enabled = false;
    }

    const onDanceStarted = () => {
      if (!walkModeRef.current) return;
      camYaw = playerYaw + Math.PI - 0.34;
      camPitch = 0.22;
      camDist = Math.min(camDist, 6.2);
      walkEntrySmoothUntil = performance.now() + 700;
    };

    const rig = {
      scene,
      renderer,
      sunLight,
      hemiLight,
      rimLight,
      stars,
      moonGroup,
      mats,
      animHandles,
      playerHandle,
      mpClient,
      controls,
      isSoftwareGl,
      onWalkModeChanged,
      onDanceStarted,
    };
    sceneLightingRef.current = rig;

    // Pre-warm Night, Evening & initial mode shaders on GPU so mode toggles never hitch
    if (!isSoftwareGl) {
      for (const warmMode of ['night', 'evening'] as const) {
        if (lightingModeRef.current !== warmMode) {
          applyLightingMode(rig, warmMode);
          renderer.compile(scene, camera);
        }
      }
      applyLightingMode(rig, lightingModeRef.current);
      renderer.compile(scene, camera);
    } else {
      applyLightingMode(rig, lightingModeRef.current);
    }

    // Keyboard input tracking via e.code (works seamlessly for both EN and TH keyboard layouts)
    const keysDown: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      keysDown[e.code] = true;
      if (e.code === 'KeyW' || e.code === 'KeyA' || e.code === 'KeyS' || e.code === 'KeyD') {
        if (!walkModeRef.current) {
          onEnterWalkModeRef.current();
        }
      }
      if (e.code === 'Space' && walkModeRef.current) {
        e.preventDefault();
        if (!e.repeat) {
          walkInputRef.current.jumpBufferedUntil = performance.now() + 160;
        }
      }
      if (e.code === 'KeyE' && walkModeRef.current && !e.repeat) {
        walkInputRef.current.actionTrigger += 1;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysDown[e.code] = false;
    };
    const clearKeys = () => {
      for (const k of Object.keys(keysDown)) {
        keysDown[k] = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);

    // Raycaster for direct 3D building click & hover + Walk Mode camera drag look
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverTime = 0;

    const getLocationIdFromEvent = (e: PointerEvent): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(animHandles.clickableGroups, true);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        return (hitObj.userData.locationId as string) || null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (walkModeRef.current) {
        lookDragging = true;
        lookPointerId = e.pointerId;
        lookLastPos = { x: e.clientX, y: e.clientY };
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (walkModeRef.current) {
        if (e.pointerId === lookPointerId) {
          lookDragging = false;
          lookPointerId = null;
          renderer.domElement.style.cursor = 'grab';
        }
        return;
      }
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36) return; // Was dragging camera
      const hitId = getLocationIdFromEvent(e);
      if (hitId) {
        if (autoPreviewModeRef.current !== 'off') {
          onStopAutoPreviewRef.current();
        }
        onSelectRef.current(hitId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (walkModeRef.current) {
        if (lookDragging && e.pointerId === lookPointerId) {
          const dx = e.clientX - lookLastPos.x;
          const dy = e.clientY - lookLastPos.y;
          lookLastPos = { x: e.clientX, y: e.clientY };
          camYaw -= dx * 0.0055;
          camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0042, 0.1, 1.05);
          lastManualLookTime = performance.now();
        }
        return;
      }
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;
      const hitId = getLocationIdFromEvent(e);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const onWheel = (e: WheelEvent) => {
      if (!walkModeRef.current) return;
      camDist = THREE.MathUtils.clamp(camDist + e.deltaY * 0.0075, 4.5, 18.0);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

    // WebGL Context Loss
    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      onWebglError?.('การแสดงผล 3 มิติถูกขัดจังหวะ กรุณารีเฟรชหน้าเว็บ');
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // Resize handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      baseFov = w < h ? 52 : 42;
      camera.fov = baseFov;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Project 3D building labels to screen coordinates without React re-renders
    const updateLabels = () => {
      const w = renderer.domElement.clientWidth;
      const h = renderer.domElement.clientHeight;
      const camDist = camera.position.distanceTo(controls.target);
      const curSelected = selectedIdRef.current;
      const curLabelMode = labelModeRef.current;

      if (curLabelMode === 'hidden') {
        for (let i = 0; i < CAMPUS_LOCATIONS.length; i++) {
          const el = labelElsRef.current[CAMPUS_LOCATIONS[i].id];
          if (!el) continue;
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        }
        return;
      }

      const showAll = curLabelMode === 'all';

      for (let i = 0; i < CAMPUS_LOCATIONS.length; i++) {
        const loc = CAMPUS_LOCATIONS[i];
        const el = labelElsRef.current[loc.id];
        if (!el) continue;

        const isSelected = loc.id === curSelected;
        const visibleByZoom = showAll || loc.priority || camDist < 85 || isSelected;

        if (!visibleByZoom) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        _projVec.set(
          loc.position[0] + loc.labelOffset[0],
          loc.position[1] + loc.labelOffset[1],
          loc.position[2] + loc.labelOffset[2]
        );
        _projVec.project(camera);

        // Behind camera or off-screen
        if (_projVec.z > 1 || _projVec.x < -1.05 || _projVec.x > 1.05 || _projVec.y < -1.05 || _projVec.y > 1.05) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      }
    };

    // Main loop with Software-GL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let lastMovieFrameAt = -1;

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.elapsedTime;
      const curMode = lightingModeRef.current;

      if (elapsed - lastMovieFrameAt >= 0.05) {
        lastMovieFrameAt = elapsed;
        mats.updateMovieScreen(elapsed);
      }

      // Camera & Third-Person Explorer Movement / Driving / Campus Interactions
      if (walkModeRef.current) {
        const wi = walkInputRef.current;
        const kbZ =
          (keysDown.KeyW || keysDown.ArrowUp ? 1 : 0) -
          (keysDown.KeyS || keysDown.ArrowDown ? 1 : 0);
        const kbX =
          (keysDown.KeyD || keysDown.ArrowRight ? 1 : 0) -
          (keysDown.KeyA || keysDown.ArrowLeft ? 1 : 0);

        const inX = THREE.MathUtils.clamp(kbX + wi.joyX, -1, 1);
        const inZ = THREE.MathUtils.clamp(kbZ + wi.joyY, -1, 1);
        const rawMag = Math.hypot(inX, inZ);
        const inputMag = Math.min(1, rawMag);
        const sprintHeld = Boolean(keysDown.ShiftLeft || keysDown.ShiftRight || wi.mobileSprint);
        const isSprinting = sprintHeld && inputMag > 0.08;
        const nowMs = performance.now();
        const jumpBuffered = wi.jumpBufferedUntil > nowMs || Boolean(keysDown.Space);

        let moveDirX = 0;
        let moveDirZ = 0;
        let groundY = getSupportHeightAt(playerPos.x, playerPos.z, playerPos.y, collisionWorld);

        if (!walkInteractions.isDriving() && !walkInteractions.isHijacking()) {
          const fwdX = Math.sin(camYaw);
          const fwdZ = Math.cos(camYaw);
          const rightX = -fwdZ;
          const rightZ = fwdX;

          if (inputMag > 0.05) {
            if (danceMoveRef.current !== 'none') {
              danceMoveRef.current = 'none';
              onDanceMoveChangeRef.current?.('none');
            }
            const normX = rawMag > 1 ? inX / rawMag : inX;
            const normZ = rawMag > 1 ? inZ / rawMag : inZ;
            moveDirX = fwdX * normZ + rightX * normX;
            moveDirZ = fwdZ * normZ + rightZ * normX;
            const dLen = Math.hypot(moveDirX, moveDirZ) || 1;
            moveDirX /= dLen;
            moveDirZ /= dLen;
          }

          if (somersaultTimer > 0) {
            somersaultTimer = Math.max(0, somersaultTimer - dt);
          }

          const topSpeed = isSprinting ? 12.8 : 6.4;
          const targetVx = moveDirX * topSpeed * inputMag;
          const targetVz = moveDirZ * topSpeed * inputMag;
          const accelLambda = somersaultTimer > 0 ? 1.8 : inputMag > 0.05 ? 16 : 14;
          velX = THREE.MathUtils.damp(velX, targetVx, accelLambda, dt);
          velZ = THREE.MathUtils.damp(velZ, targetVz, accelLambda, dt);

          const prevX = playerPos.x;
          const prevZ = playerPos.z;
          playerPos.x += velX * dt;
          playerPos.z += velZ * dt;
          resolvePlayerCollisions(playerPos, prevX, prevZ, 0.38, collisionWorld);

          groundY = getSupportHeightAt(playerPos.x, playerPos.z, playerPos.y, collisionWorld);
          if (grounded) {
            coyoteTimer = 0.1;
            airTime = 0;
            hasAirJump = walkInteractions.isDoubleJumpUnlocked();
          } else {
            coyoteTimer = Math.max(0, coyoteTimer - dt);
            airTime += dt;
          }

          if (wi.jumpBufferedUntil > nowMs && coyoteTimer > 0) {
            if (danceMoveRef.current !== 'none') {
              danceMoveRef.current = 'none';
              onDanceMoveChangeRef.current?.('none');
            }
            verticalVel = 9.5;
            grounded = false;
            coyoteTimer = 0;
            airTime = 0;
            hasAirJump = walkInteractions.isDoubleJumpUnlocked();
            wi.jumpBufferedUntil = 0;
          } else if (
            wi.jumpBufferedUntil > nowMs &&
            !grounded &&
            airTime > 0.11 &&
            walkInteractions.isDoubleJumpUnlocked() &&
            hasAirJump
          ) {
            // Double-Jump Somersault Boost (กระโดดครั้งที่ 2 หมุนตัวไปข้างหน้า สูงและไกลกว่าเดิม)
            wi.jumpBufferedUntil = 0;
            hasAirJump = false;
            verticalVel = 13.8;
            const boostYaw =
              moveDirX !== 0 || moveDirZ !== 0 ? Math.atan2(moveDirX, moveDirZ) : playerYaw;
            velX = Math.sin(boostYaw) * 18.2;
            velZ = Math.cos(boostYaw) * 18.2;
            playerYaw = boostYaw;
            somersaultTimer = SOMERSAULT_DURATION;
          }

          verticalVel -= 25.0 * dt;
          playerPos.y += verticalVel * dt;
          if (playerPos.y <= groundY) {
            if (!grounded && verticalVel < -3) {
              landingSquash = Math.min(1, Math.abs(verticalVel) / 14);
            }
            playerPos.y = groundY;
            verticalVel = 0;
            grounded = true;
            airTime = 0;
            somersaultTimer = 0;
          } else if (playerPos.y > groundY + 0.08) {
            grounded = false;
          }
          landingSquash = THREE.MathUtils.damp(landingSquash, 0, 14, dt);
        } else {
          velX = 0;
          velZ = 0;
          verticalVel = 0;
          grounded = true;
          airTime = 0;
          somersaultTimer = 0;
        }

        const walkOut = walkInteractions.update(dt, {
          playerPos,
          playerYaw,
          rawForward: inZ,
          rawRight: inX,
          sprint: sprintHeld,
          jumpPressed: jumpBuffered,
          actionTrigger: wi.actionTrigger,
          setPlayerPos: (x, y, z) => playerPos.set(x, y, z),
          setPlayerYaw: (y) => {
            playerYaw = y;
          },
          setPlayerVelY: (vy) => {
            verticalVel = vy;
          },
        });
        emitWalkUi(walkOut.prompt, walkOut.banner);
        emitGoldenAuraUi(walkOut.goldenAura);

        let netSpeedRatio = 0;
        let netRidingMoto = false;
        let netAirHeight = 0;
        let netSeated = walkOut.seated;
        const netSomersault = somersaultTimer > 0 ? 1 - somersaultTimer / SOMERSAULT_DURATION : 0;

        if (walkOut.drivingCar) {
          const isMoto = walkOut.drivingType === 'motorcycle';
          netRidingMoto = isMoto;
          netSeated = !isMoto;
          playerHandle.group.visible = true;
          playerHandle.shadowMesh.visible = isMoto;
          const carInfo = walkInteractions.getCarTransform(_trackPos);
          if (carInfo) {
            netSpeedRatio = Math.abs(carInfo.speed) / 18;
            playerHandle.group.position.copy(playerPos);
            playerHandle.group.rotation.y = playerYaw;
            playerHandle.shadowMesh.position.set(playerPos.x, playerPos.y + 0.02, playerPos.z);
            updateExplorerAnimation(
              playerHandle,
              {
                speedRatio: netSpeedRatio,
                sprinting: sprintHeld,
                grounded: true,
                verticalVel: 0,
                airHeight: 0,
                landingSquash: 0,
                stridePhase: 0,
                ridingMoto: isMoto,
                seated: !isMoto,
                goldenAura: walkOut.goldenAura,
              },
              dt,
              elapsed
            );

            const chaseYaw = isMoto
              ? carInfo.yaw
              : Math.atan2(Math.cos(carInfo.yaw), -Math.sin(carInfo.yaw));
            if (!lookDragging && nowMs - lastManualLookTime > 900 && Math.abs(carInfo.speed) > 0.6) {
              const yawDiff = Math.atan2(
                Math.sin(chaseYaw - camYaw),
                Math.cos(chaseYaw - camYaw)
              );
              camYaw += yawDiff * (1 - Math.exp(-3.4 * dt));
            }
            _targetGoal.set(_trackPos.x, _trackPos.y + (isMoto ? 1.35 : 1.55), _trackPos.z);
            const activeDist = Math.max(camDist, isMoto ? 8.2 : 10.8);
            const horizCamDist = Math.cos(camPitch) * activeDist;
            const vertCamOffset = Math.sin(camPitch) * activeDist;
            _camGoal.set(
              _targetGoal.x - Math.sin(camYaw) * horizCamDist,
              Math.max(1.2, _targetGoal.y + vertCamOffset),
              _targetGoal.z - Math.cos(camYaw) * horizCamDist
            );
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 10, dt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 10, dt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 10, dt);
            controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 14, dt);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 14, dt);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 14, dt);
            camera.lookAt(controls.target);

            const carFov = baseFov + Math.min(7, Math.abs(carInfo.speed) * 0.25);
            if (Math.abs(camera.fov - carFov) > 0.05) {
              camera.fov = THREE.MathUtils.damp(camera.fov, carFov, 7, dt);
              camera.updateProjectionMatrix();
            }
          }
        } else {
          playerHandle.group.visible = true;
          playerHandle.shadowMesh.visible = true;

          const horizSpeed = walkOut.seated ? 0 : Math.hypot(velX, velZ);
          netSpeedRatio = horizSpeed / 12.8;
          if (
            walkOut.jumpKickProgress <= 0 &&
            !walkOut.seated &&
            inputMag > 0.08 &&
            (moveDirX !== 0 || moveDirZ !== 0)
          ) {
            const targetYaw = Math.atan2(moveDirX, moveDirZ);
            const yawDiff = Math.atan2(
              Math.sin(targetYaw - playerYaw),
              Math.cos(targetYaw - playerYaw)
            );
            playerYaw += yawDiff * (1 - Math.exp(-12 * dt));

            if (!lookDragging && nowMs - lastManualLookTime > 850 && inZ >= -0.2) {
              const camDiff = Math.atan2(
                Math.sin(targetYaw - camYaw),
                Math.cos(targetYaw - camYaw)
              );
              const followRate = Math.abs(inX) > 0.45 && inZ < 0.35 ? 1.85 : 2.5;
              camYaw += camDiff * (1 - Math.exp(-followRate * dt));
            }
          }

          groundY = getSupportHeightAt(playerPos.x, playerPos.z, playerPos.y, collisionWorld);
          netAirHeight = walkOut.seated ? 0 : Math.max(0, playerPos.y - groundY);
          stridePhase += horizSpeed * dt * (isSprinting ? 1.45 : 1.85);
          playerHandle.group.position.copy(playerPos);
          playerHandle.group.rotation.y = playerYaw;
          playerHandle.shadowMesh.position.set(playerPos.x, groundY + 0.03, playerPos.z);

          if ((walkOut.seated || walkOut.drivingCar) && danceMoveRef.current !== 'none') {
            danceMoveRef.current = 'none';
            onDanceMoveChangeRef.current?.('none');
          }

          updateExplorerAnimation(
            playerHandle,
            {
              speedRatio: netSpeedRatio,
              sprinting: isSprinting,
              grounded: grounded || walkOut.seated,
              verticalVel,
              airHeight: netAirHeight,
              landingSquash,
              stridePhase,
              seated: walkOut.seated,
              kickProgress: walkOut.kickProgress,
              jumpKickProgress: walkOut.jumpKickProgress,
              somersaultProgress: netSomersault,
              holdingBall: walkOut.holdingBall,
              goldenAura: walkOut.goldenAura,
              danceMove: danceMoveRef.current,
            },
            dt,
            elapsed
          );

          _targetGoal.set(playerPos.x, playerPos.y + 1.48, playerPos.z);
          const horizCamDist = Math.cos(camPitch) * camDist;
          const vertCamOffset = Math.sin(camPitch) * camDist;
          _camGoal.set(
            _targetGoal.x - Math.sin(camYaw) * horizCamDist,
            Math.max(groundY + 0.85, _targetGoal.y + vertCamOffset),
            _targetGoal.z - Math.cos(camYaw) * horizCamDist
          );

          const isEntering = nowMs < walkEntrySmoothUntil;
          const camLambda = isEntering ? 7.0 : 12.0;
          const targetLambda = isEntering ? 8.5 : 16.0;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, camLambda, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, camLambda, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, camLambda, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, targetLambda, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, targetLambda, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, targetLambda, dt);
          camera.lookAt(controls.target);

          const desiredFov = baseFov + (isSprinting && horizSpeed > 7 ? 3.5 : 0);
          if (Math.abs(camera.fov - desiredFov) > 0.05) {
            camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 7, dt);
            camera.updateProjectionMatrix();
          }
        }

        mpClient.sendPlayerUpdate({
          walkMode: true,
          x: playerPos.x,
          y: playerPos.y,
          z: playerPos.z,
          yaw: playerYaw,
          speedRatio: netSpeedRatio,
          sprinting: isSprinting,
          grounded: grounded || netSeated || walkOut.drivingCar,
          verticalVel,
          airHeight: netAirHeight,
          seated: netSeated,
          ridingMoto: netRidingMoto,
          kickProgress: walkOut.kickProgress,
          jumpKickProgress: walkOut.jumpKickProgress,
          somersaultProgress: netSomersault,
          holdingBall: walkOut.holdingBall,
          goldenAura: walkOut.goldenAura,
          vehicleIdx: walkOut.vehicleIdx,
          vehicleSeat: walkOut.vehicleSeat,
        });
      } else {
        walkInteractions.tickPassive(dt);
        emitGoldenAuraUi(false);
        if (cameraFlightRef.current.active) {
        _camGoal.copy(cameraFlightRef.current.camPos);
        _targetGoal.copy(cameraFlightRef.current.targetPos);
        const lambda = autoPreviewModeRef.current !== 'off' ? 3.2 : 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, lambda, dt);

        if (
          camera.position.distanceToSquared(_camGoal) < 0.08 &&
          controls.target.distanceToSquared(_targetGoal) < 0.05
        ) {
          cameraFlightRef.current.active = false;
        }
      } else if (autoPreviewModeRef.current === 'orbit360') {
        // Elevated bird's-eye 360-degree continuous orbital preview around campus
        _orbitOffset.copy(camera.position).sub(controls.target).applyAxisAngle(_yAxis, dt * 0.24);
        camera.position.copy(controls.target).add(_orbitOffset);
      }
      }

      // Render & interpolate all online remote players (including 2-seat co-riders & golden aura!)
      for (const entry of remotePlayers.values()) {
        const rs = entry.state;
        const showRemote = rs.walkMode;
        entry.handle.group.visible = showRemote;
        entry.handle.shadowMesh.visible = showRemote && !(rs.vehicleIdx !== null && rs.seated);
        entry.handle.fillLight.visible = showRemote && curMode === 'night';
        entry.handle.fillLight.intensity = curMode === 'night' ? 0.85 : 0;

        if (!showRemote) {
          entry.handle.setGoldenAura(false, elapsed);
          continue;
        }

        const mountedCar =
          rs.vehicleIdx !== null ? animHandles.driveableCars[rs.vehicleIdx] : undefined;
        if (mountedCar && rs.vehicleSeat !== null) {
          const seatYaw = computeVehicleSeatWorldPose(
            mountedCar.vehicleType,
            mountedCar.mesh.position,
            mountedCar.mesh.rotation.y,
            rs.vehicleSeat,
            _remoteSeatPos
          );
          entry.pos.copy(_remoteSeatPos);
          entry.yaw = seatYaw;
        } else {
          const posFactor = 1 - Math.exp(-16 * dt);
          entry.pos.x = THREE.MathUtils.lerp(entry.pos.x, rs.x, posFactor);
          entry.pos.y = THREE.MathUtils.lerp(entry.pos.y, rs.y, posFactor);
          entry.pos.z = THREE.MathUtils.lerp(entry.pos.z, rs.z, posFactor);
          const yawDiff = Math.atan2(
            Math.sin(rs.yaw - entry.yaw),
            Math.cos(rs.yaw - entry.yaw)
          );
          entry.yaw += yawDiff * posFactor;
        }

        const remoteHoriz = rs.speedRatio * 12.8;
        entry.stridePhase += remoteHoriz * dt * (rs.sprinting ? 1.45 : 1.85);
        entry.handle.group.position.copy(entry.pos);
        entry.handle.group.rotation.y = entry.yaw;
        entry.handle.shadowMesh.position.set(
          entry.pos.x,
          Math.max(0.03, entry.pos.y - rs.airHeight + 0.03),
          entry.pos.z
        );

        updateExplorerAnimation(
          entry.handle,
          {
            speedRatio: rs.speedRatio,
            sprinting: rs.sprinting,
            grounded: rs.grounded,
            verticalVel: rs.verticalVel,
            airHeight: rs.airHeight,
            landingSquash: 0,
            stridePhase: entry.stridePhase,
            seated: rs.seated,
            ridingMoto: rs.ridingMoto,
            kickProgress: rs.kickProgress,
            jumpKickProgress: rs.jumpKickProgress,
            somersaultProgress: rs.somersaultProgress,
            holdingBall: rs.holdingBall,
            goldenAura: rs.goldenAura,
          },
          dt,
          elapsed
        );
      }

      // Gentle ambient animations
      for (let i = 0; i < animHandles.flags.length; i++) {
        const flag = animHandles.flags[i];
        flag.rotation.y = Math.sin(elapsed * 3.2 + i) * 0.14;
      }
      if (animHandles.craneArm) {
        animHandles.craneArm.rotation.y = Math.sin(elapsed * 0.35) * 0.65;
      }
      for (let i = 0; i < animHandles.clouds.length; i++) {
        const c = animHandles.clouds[i];
        c.mesh.position.x += c.speed * dt;
        if (c.mesh.position.x > 135) c.mesh.position.x = -125;
      }
      for (let i = 0; i < animHandles.cars.length; i++) {
        const car = animHandles.cars[i];
        if (car.hijacked) continue;
        if (car.axis === 'x') {
          car.mesh.position.x += car.speed * car.dir * dt;
          if (car.dir === 1 && car.mesh.position.x > car.max) car.mesh.position.x = car.min;
          if (car.dir === -1 && car.mesh.position.x < car.min) car.mesh.position.x = car.max;
        } else {
          car.mesh.position.z += car.speed * car.dir * dt;
          if (car.dir === 1 && car.mesh.position.z > car.max) car.mesh.position.z = car.min;
          if (car.dir === -1 && car.mesh.position.z < car.min) car.mesh.position.z = car.max;
        }
      }
      for (let i = 0; i < animHandles.waterfallDrops.length; i++) {
        const d = animHandles.waterfallDrops[i];
        d.mesh.position.y -= d.speed * dt;
        if (d.mesh.position.y < d.minY) {
          d.mesh.position.y = d.maxY;
        }
      }
      for (let i = 0; i < animHandles.waterfallSplashes.length; i++) {
        const sp = animHandles.waterfallSplashes[i];
        const pulse = 0.75 + Math.abs(Math.sin(elapsed * 4.8 + sp.phase)) * 0.65;
        sp.mesh.scale.setScalar(pulse);
      }

      // Giant Dome 1 Fans
      for (let i = 0; i < animHandles.fans.length; i++) {
        animHandles.fans[i].rotation.y += dt * (i % 2 === 0 ? 5.2 : 3.2);
      }

        for (let i = 0; i < animHandles.students.length; i++) {
          const s = animHandles.students[i];
          s.mesh.position.y = s.basePos.y + Math.abs(Math.sin(elapsed * 2.8 + s.phase)) * 0.12;
        }
        for (let i = 0; i < animHandles.workers.length; i++) {
          const w = animHandles.workers[i];
          if (w.mode === 'hammer') {
            const swing = Math.sin(elapsed * 7.2 + w.phase);
            w.armR.rotation.set(-0.95 + swing * 0.55, 0, 0);
            w.armL.rotation.set(-0.45, 0, 0.15);
            w.torso.rotation.x = 0.18 + swing * 0.08;
          } else if (w.mode === 'signal') {
            w.armL.rotation.set(-1.45 + Math.sin(elapsed * 4.0 + w.phase) * 0.45, 0, 0.35);
            w.armR.rotation.set(-1.45 + Math.cos(elapsed * 4.0 + w.phase) * 0.45, 0, -0.35);
            w.torso.rotation.x = 0.04;
          } else {
            const work = Math.sin(elapsed * 3.4 + w.phase);
            w.armL.rotation.set(-0.65 + work * 0.28, 0, 0.1);
            w.armR.rotation.set(-0.65 - work * 0.28, 0, -0.1);
            w.torso.rotation.x = 0.1 + Math.abs(work) * 0.1;
          }
        }
        for (let i = 0; i < animHandles.trackMovers.length; i++) {
          const m = animHandles.trackMovers[i];
          m.t = (m.t + m.speed * dt) % 1;
          m.curve.getPointAt(m.t, _trackPos);
          m.curve.getTangentAt(m.t, _trackTangent);
          m.mesh.position.set(
            _trackPos.x,
            m.baseY + (m.bounceAmp > 0 ? Math.abs(Math.sin(elapsed * 9.5 + i)) * m.bounceAmp : 0),
            _trackPos.z
          );
          m.mesh.rotation.y = Math.atan2(_trackTangent.x, _trackTangent.z);
        }

        // Active Sports Balls (Football, Basketballs, Volleyballs)
        for (let i = 0; i < animHandles.sportBalls.length; i++) {
          const b = animHandles.sportBalls[i];
          if (b.manualControl) continue;
          const wps = b.waypoints;
          const len = wps.length;
          b.progress = (b.progress + b.speed * dt) % len;
          const idx = Math.floor(b.progress);
          const nextIdx = (idx + 1) % len;
          const u = b.progress - idx;
          const a = wps[idx];
          const c = wps[nextIdx];

          const bx = a[0] + (c[0] - a[0]) * u;
          const bz = a[2] + (c[2] - a[2]) * u;
          const baseY = a[1] + (c[1] - a[1]) * u;
          let arcOffset = 4 * u * (1 - u) * b.arcHeight;
          if (b.mode === 'rally' && b.sport === 'basketball' && a[1] < 1.5 && c[1] < 1.5) {
            arcOffset = Math.abs(Math.sin(u * Math.PI * 2)) * (b.arcHeight * 0.55);
          }
          b.mesh.position.set(bx, baseY + arcOffset, bz);
          b.mesh.rotation.x += dt * 7.5;
          b.mesh.rotation.z += dt * 5.2;
        }

        // Active Sports Players (Football, Basketball, Volleyball) — patrol normally, chase & steal when player plays!
        for (let i = 0; i < animHandles.sportPlayers.length; i++) {
          const p = animHandles.sportPlayers[i];
          const patrolX = p.homePos.x + Math.sin(elapsed * p.speed + p.phase) * p.moveAmpX;
          const patrolZ = p.homePos.z + Math.cos(elapsed * p.speed * 0.85 + p.phase * 1.3) * p.moveAmpZ;
          const trackedBall = p.faceTarget ? ballByMesh.get(p.faceTarget) : undefined;
          const chasing = Boolean(p.sport && trackedBall?.manualControl && p.activePos && p.bounds);

          let px = patrolX;
          let pz = patrolZ;
          if (chasing && p.activePos && p.bounds && p.faceTarget) {
            let goalX = patrolX;
            let goalZ = patrolZ;
            if (p.pose === 'gk') {
              goalX = p.homePos.x;
              goalZ = THREE.MathUtils.clamp(p.faceTarget.position.z, -2.5, 2.5);
            } else {
              goalX = THREE.MathUtils.clamp(
                p.faceTarget.position.x + Math.cos(p.phase * 2.7) * 0.4,
                p.bounds.minX,
                p.bounds.maxX
              );
              goalZ = THREE.MathUtils.clamp(
                p.faceTarget.position.z + Math.sin(p.phase * 3.1) * 0.4,
                p.bounds.minZ,
                p.bounds.maxZ
              );
            }
            const dx = goalX - p.activePos.x;
            const dz = goalZ - p.activePos.z;
            const dist = Math.hypot(dx, dz);
            const chaseSpeed = p.sport === 'football' ? 7.6 : 6.2;
            const step = chaseSpeed * dt;
            if (dist > 0.05) {
              const s = Math.min(1, step / dist);
              p.activePos.x += dx * s;
              p.activePos.z += dz * s;
            }
            px = p.activePos.x;
            pz = p.activePos.z;
          } else if (p.activePos) {
            p.activePos.x = THREE.MathUtils.damp(p.activePos.x, patrolX, 5.0, dt);
            p.activePos.z = THREE.MathUtils.damp(p.activePos.z, patrolZ, 5.0, dt);
            px = p.activePos.x;
            pz = p.activePos.z;
          }

          const strideFreq = chasing ? 13.5 : 8.5;
          const stride = p.speed > 0.1 || chasing ? Math.abs(Math.sin(elapsed * strideFreq + p.phase)) * 0.08 : 0;
          const jumpWave = p.jumpAmp > 0 ? Math.max(0, Math.sin(elapsed * p.jumpSpeed + p.phase)) : 0;
          const jump = p.jumpAmp > 0 ? Math.pow(jumpWave, 6) * p.jumpAmp : 0;

          p.mesh.position.set(px, p.homePos.y + stride + jump, pz);
          if (p.faceTarget) {
            p.mesh.rotation.y = Math.atan2(p.faceTarget.position.x - px, p.faceTarget.position.z - pz);
          }

          const swing = Math.sin(elapsed * strideFreq + p.phase);
          p.legL.rotation.x = -swing * (chasing ? 0.65 : 0.42);
          p.legR.rotation.x = swing * (chasing ? 0.65 : 0.42);

          if (p.pose === 'gk') {
            p.armL.rotation.set(-0.3, 0, 0.72 + Math.sin(elapsed * 5 + p.phase) * 0.15);
            p.armR.rotation.set(-0.3, 0, -0.72 - Math.sin(elapsed * 5 + p.phase) * 0.15);
          } else if (p.pose === 'volley') {
            const raise = -0.85 - Math.pow(jumpWave, 4) * 1.55;
            p.armL.rotation.set(raise, 0, 0.18);
            p.armR.rotation.set(raise, 0, -0.18);
          } else if (p.pose === 'basket') {
            const reach = -1.15 + Math.sin(elapsed * 4.5 + p.phase) * 0.45 - Math.pow(jumpWave, 4) * 0.9;
            p.armL.rotation.set(reach, 0, 0.2);
            p.armR.rotation.set(reach - 0.2, 0, -0.2);
          } else {
            p.armL.rotation.set(swing * (chasing ? 0.75 : 0.55), 0, 0);
            p.armR.rotation.set(-swing * (chasing ? 0.75 : 0.55), 0, 0);
          }
        }

        // Cars pulling into West-wall garage bay (drive in -> pause parked -> reverse out)
        for (let i = 0; i < animHandles.parkingCars.length; i++) {
          const pc = animHandles.parkingCars[i];
          if (pc.hijacked) continue;
          const cycle = (elapsed + pc.phase) % pc.cycleSec;
          const half = pc.cycleSec * 0.5;
          let u = 0;
          if (cycle < half * 0.65) {
            const s = cycle / (half * 0.65);
            u = s * s * (3 - 2 * s);
          } else if (cycle < half * 1.35) {
            u = 1;
          } else {
            const s = (cycle - half * 1.35) / (pc.cycleSec - half * 1.35);
            u = 1 - s * s * (3 - 2 * s);
          }
          pc.curve.getPointAt(u, _trackPos);
          pc.curve.getTangentAt(u, _trackTangent);
          pc.mesh.position.copy(_trackPos);
          pc.mesh.rotation.y = Math.atan2(-_trackTangent.z, _trackTangent.x);
        }

        // Motorcycles riding from main road through Gate 2 into motorcycle garage
        for (let i = 0; i < animHandles.motorcycleMovers.length; i++) {
          const mc = animHandles.motorcycleMovers[i];
          if (mc.hijacked) continue;
          const cycle = (elapsed + mc.phase) % mc.cycleSec;
          const rideWindow = mc.cycleSec * 0.78;
          const raw = cycle < rideWindow ? cycle / rideWindow : 1;
          const u = raw * raw * (3 - 2 * raw);
          mc.curve.getPointAt(u, _trackPos);
          mc.curve.getTangentAt(u, _trackTangent);
          mc.mesh.position.copy(_trackPos);
          mc.mesh.rotation.y = Math.atan2(_trackTangent.x, _trackTangent.z);
        }

        // Floor 2 Industrial Building Thai Classical Music Ensemble (Ranad, Khong Wong, Drum, Flute)
        for (let i = 0; i < animHandles.thaiMusicians.length; i++) {
          const tm = animHandles.thaiMusicians[i];
          const beat = elapsed * 6.8 + tm.phase;
          if (tm.instrument === 'ranad') {
            const strike = Math.sin(beat * 1.35);
            tm.armL.rotation.set(-0.85 + strike * 0.42, 0, 0.12);
            tm.armR.rotation.set(-0.85 - strike * 0.42, 0, -0.12);
            tm.torso.rotation.z = Math.sin(beat * 0.35) * 0.08;
          } else if (tm.instrument === 'khong') {
            const sweep = Math.sin(beat * 0.9);
            tm.armL.rotation.set(-0.78 + Math.cos(beat) * 0.32, 0, 0.25 + sweep * 0.18);
            tm.armR.rotation.set(-0.78 - Math.cos(beat) * 0.32, 0, -0.25 + sweep * 0.18);
            tm.torso.rotation.y = sweep * 0.24;
          } else if (tm.instrument === 'drum') {
            const hit = Math.sin(beat * 1.1);
            tm.armL.rotation.set(-0.92 + hit * 0.48, 0, 0.18);
            tm.armR.rotation.set(-0.92 - hit * 0.48, 0, -0.18);
            tm.torso.rotation.x = 0.08 + Math.abs(hit) * 0.08;
          } else {
            const sway = Math.sin(beat * 0.42);
            tm.armL.rotation.set(-1.18, 0, 0.28 + sway * 0.06);
            tm.armR.rotation.set(-1.25, 0, -0.24 + sway * 0.06);
            tm.torso.rotation.z = sway * 0.1;
            tm.torso.rotation.x = Math.sin(beat * 0.8) * 0.05;
          }
        }

        // Indoor Building Actors (Dance studio, Art kids, Teachers, Office staff, Computer students)
        for (let i = 0; i < animHandles.indoorActors.length; i++) {
          const actor = animHandles.indoorActors[i];
          const t = elapsed * 4.5 + actor.phase;
          if (actor.mode === 'dance') {
            const wave = Math.sin(t * 0.72);
            actor.torso.rotation.z = wave * 0.14;
            actor.torso.rotation.y = Math.cos(t * 0.45) * 0.16;
            actor.armL.rotation.set(-1.35 + wave * 0.38, 0, 0.45 + wave * 0.28);
            actor.armR.rotation.set(-1.35 - wave * 0.38, 0, -0.45 + wave * 0.28);
          } else if (actor.mode === 'paint') {
            const stroke = Math.sin(t * 1.15);
            actor.armR.rotation.set(-0.95 + stroke * 0.35, 0, -0.15 + Math.cos(t * 0.7) * 0.2);
            actor.armL.rotation.set(-0.35, 0, 0.15);
            actor.torso.rotation.x = 0.08 + Math.abs(stroke) * 0.04;
          } else if (actor.mode === 'teach') {
            const gest = Math.sin(t * 0.8);
            actor.armR.rotation.set(-1.05 + gest * 0.45, 0, -0.22);
            actor.armL.rotation.set(-0.4, 0, 0.12);
            actor.torso.rotation.y = gest * 0.22;
          } else if (actor.mode === 'type') {
            const tap = Math.sin(t * 2.2);
            actor.armL.rotation.set(-0.72 + tap * 0.16, 0, 0.08);
            actor.armR.rotation.set(-0.72 - tap * 0.16, 0, -0.08);
            actor.torso.rotation.x = 0.08;
          } else {
            const work = Math.sin(t * 0.9);
            actor.armL.rotation.set(-0.62 + work * 0.14, 0, 0.1);
            actor.armR.rotation.set(-0.62 - work * 0.14, 0, -0.1);
            actor.torso.rotation.x = 0.06;
          }
        }

        // 77th Anniversary Front-Stage Live Concert Band & Sweeping Stage Spotlights
        const band = animHandles.concertBand;
        for (let i = 0; i < band.beamCones.length; i++) {
          const beam = band.beamCones[i];
          beam.mesh.rotation.z = beam.baseRotZ + Math.sin(elapsed * 1.45 + beam.phase) * 0.28;
          beam.mesh.rotation.x = beam.baseRotX + Math.cos(elapsed * 1.15 + beam.phase) * 0.16;
        }
        const lampBase =
          lightingModeRef.current === 'night'
            ? 2.2
            : lightingModeRef.current === 'evening'
              ? 1.5
              : 0.85;
        for (let i = 0; i < band.stageLamps.length; i++) {
          const sl = band.stageLamps[i];
          sl.mat.emissiveIntensity = lampBase + Math.sin(elapsed * 5.2 + sl.phase) * 0.45;
        }
        for (let i = 0; i < band.performers.length; i++) {
          const p = band.performers[i];
          const t = elapsed * 5.2 + p.phase;
          if (p.role === 'singer') {
            const sway = Math.sin(t * 0.55);
            p.torso.rotation.z = sway * 0.1;
            p.torso.rotation.y = Math.cos(t * 0.4) * 0.18;
            p.head.rotation.x = Math.sin(t * 1.1) * 0.08;
            p.armR.rotation.set(-1.32 + Math.sin(t * 0.9) * 0.14, 0, -0.15);
            p.armL.rotation.set(-0.65 + sway * 0.42, 0, 0.38 + sway * 0.22);
          } else if (p.role === 'guitar') {
            const strum = Math.sin(t * 2.1);
            p.torso.rotation.z = Math.sin(t * 0.55) * 0.09;
            p.head.rotation.x = Math.sin(t * 1.1) * 0.1;
            p.armR.rotation.set(-0.95 + strum * 0.34, 0, -0.16);
            p.armL.rotation.set(-1.05, 0.24, 0.26);
          } else if (p.role === 'bass') {
            const pluck = Math.sin(t * 1.6);
            p.torso.rotation.z = Math.sin(t * 0.5) * 0.08;
            p.head.rotation.x = Math.sin(t * 1.0) * 0.09;
            p.armR.rotation.set(-0.88 + pluck * 0.22, 0, -0.14);
            p.armL.rotation.set(-1.02, -0.22, -0.22);
          } else if (p.role === 'keyboard') {
            const tap = Math.sin(t * 2.4);
            p.torso.rotation.z = Math.sin(t * 0.6) * 0.09;
            p.armL.rotation.set(-1.02 + tap * 0.22, 0, 0.12);
            p.armR.rotation.set(-1.02 - tap * 0.22, 0, -0.12);
          } else if (p.role === 'drums') {
            const beat = Math.sin(t * 2.6);
            p.torso.rotation.x = 0.08 + Math.abs(beat) * 0.06;
            p.head.rotation.x = Math.sin(t * 1.3) * 0.1;
            p.armL.rotation.set(-1.0 + beat * 0.45, 0, 0.16);
            p.armR.rotation.set(-1.0 - beat * 0.45, 0, -0.16);
          } else {
            const groove = Math.sin(t * 0.65);
            p.torso.rotation.z = groove * 0.14;
            p.torso.rotation.x = 0.08 + Math.sin(t * 1.2) * 0.06;
            p.armL.rotation.set(-1.12, 0, 0.22);
            p.armR.rotation.set(-1.08, 0, -0.22);
          }
        }

        // 77th Anniversary Dome 1 Banquet Table Guests (seated chatting + actively walking into seats & sitting down)
        for (let i = 0; i < animHandles.domeGuests.length; i++) {
          const gNpc = animHandles.domeGuests[i];
          if (gNpc.mode === 'seated') {
            const chat = Math.sin(elapsed * 2.4 + gNpc.phase);
            const nod = Math.sin(elapsed * 3.6 + gNpc.phase * 1.3);
            gNpc.hips.position.y = 0.45;
            gNpc.legL.rotation.x = -1.32;
            gNpc.legR.rotation.x = -1.32;
            gNpc.torso.rotation.x = -0.04 + chat * 0.04;
            gNpc.torso.rotation.y = Math.sin(elapsed * 0.9 + gNpc.phase) * 0.14;
            gNpc.head.rotation.x = nod * 0.08;
            gNpc.head.rotation.y = Math.cos(elapsed * 1.1 + gNpc.phase) * 0.18;
            gNpc.armL.rotation.set(-0.62 + chat * 0.16, 0, 0.12);
            gNpc.armR.rotation.set(-0.68 - Math.sin(elapsed * 2.9 + gNpc.phase) * 0.2, 0, -0.14);
          } else {
            // Smooth cycle: 0..0.28 walk aisle -> 0.28..0.42 walk to chair -> 0.42..0.48 turn & sit -> 0.48..0.82 seated -> 0.82..0.88 stand -> 0.88..1.0 walk back
            const u = ((elapsed + gNpc.phase) % gNpc.cycleSec) / gNpc.cycleSec;
            let px = gNpc.startX;
            let pz = gNpc.startZ;
            let yaw = gNpc.seatYaw;
            let walking = false;
            let sitAlpha = 0;

            if (u < 0.24) {
              // Walk down central aisle to row aisle entrance
              const p = u / 0.24;
              px = THREE.MathUtils.lerp(gNpc.startX, 0, p);
              pz = THREE.MathUtils.lerp(gNpc.startZ, gNpc.aisleZ, p);
              yaw = Math.atan2(-gNpc.startX, gNpc.aisleZ - gNpc.startZ);
              walking = true;
            } else if (u < 0.42) {
              // Walk sideways along row aisle to chair X
              const p = (u - 0.24) / 0.18;
              px = THREE.MathUtils.lerp(0, gNpc.aisleX, p);
              pz = gNpc.aisleZ;
              yaw = gNpc.aisleX >= 0 ? Math.PI / 2 : -Math.PI / 2;
              walking = true;
            } else if (u < 0.49) {
              // Step straight into chair from open aisle
              const p = (u - 0.42) / 0.07;
              px = THREE.MathUtils.lerp(gNpc.aisleX, gNpc.seatX, p);
              pz = THREE.MathUtils.lerp(gNpc.aisleZ, gNpc.seatZ, p);
              yaw = Math.atan2(gNpc.seatX - gNpc.aisleX, gNpc.seatZ - gNpc.aisleZ);
              walking = true;
            } else if (u < 0.55) {
              // Turn to face table and lower onto chair cushion
              const p = (u - 0.49) / 0.06;
              px = gNpc.seatX;
              pz = gNpc.seatZ;
              yaw = gNpc.seatYaw;
              sitAlpha = p * p * (3 - 2 * p);
            } else if (u < 0.80) {
              // Comfortably seated chatting/eating at banquet table
              px = gNpc.seatX;
              pz = gNpc.seatZ;
              yaw = gNpc.seatYaw;
              sitAlpha = 1;
            } else if (u < 0.85) {
              // Stand back up
              const p = (u - 0.80) / 0.05;
              px = gNpc.seatX;
              pz = gNpc.seatZ;
              yaw = gNpc.seatYaw;
              sitAlpha = 1 - p * p * (3 - 2 * p);
            } else if (u < 0.91) {
              // Step back out into row aisle
              const p = (u - 0.85) / 0.06;
              px = THREE.MathUtils.lerp(gNpc.seatX, gNpc.aisleX, p);
              pz = THREE.MathUtils.lerp(gNpc.seatZ, gNpc.aisleZ, p);
              yaw = Math.atan2(gNpc.aisleX - gNpc.seatX, gNpc.aisleZ - gNpc.seatZ);
              walking = true;
            } else {
              // Walk back toward central aisle entrance
              const p = (u - 0.91) / 0.09;
              px = THREE.MathUtils.lerp(gNpc.aisleX, gNpc.startX, p);
              pz = THREE.MathUtils.lerp(gNpc.aisleZ, gNpc.startZ, p);
              yaw = Math.atan2(gNpc.startX - gNpc.aisleX, gNpc.startZ - gNpc.aisleZ);
              walking = true;
            }

            gNpc.group.position.set(px, gNpc.floorY, pz);
            gNpc.group.rotation.y = yaw;
            if (walking) {
              const stride = Math.sin(elapsed * 7.8 + gNpc.phase);
              gNpc.hips.position.y = 0.62 + Math.abs(Math.cos(elapsed * 7.8 + gNpc.phase)) * 0.04;
              gNpc.legL.rotation.x = stride * 0.55;
              gNpc.legR.rotation.x = -stride * 0.55;
              gNpc.armL.rotation.set(-stride * 0.45, 0, 0.1);
              gNpc.armR.rotation.set(stride * 0.45, 0, -0.1);
              gNpc.torso.rotation.set(0.06, stride * 0.06, 0);
              gNpc.head.rotation.set(0, 0, 0);
            } else {
              const chat = Math.sin(elapsed * 2.5 + gNpc.phase);
              gNpc.hips.position.y = THREE.MathUtils.lerp(0.62, 0.45, sitAlpha);
              gNpc.legL.rotation.x = THREE.MathUtils.lerp(0, -1.32, sitAlpha);
              gNpc.legR.rotation.x = THREE.MathUtils.lerp(0, -1.32, sitAlpha);
              gNpc.armL.rotation.set(THREE.MathUtils.lerp(0, -0.62 + chat * 0.14, sitAlpha), 0, 0.12);
              gNpc.armR.rotation.set(THREE.MathUtils.lerp(0, -0.66 - chat * 0.16, sitAlpha), 0, -0.12);
              gNpc.torso.rotation.set(-0.03 * sitAlpha, Math.sin(elapsed * 0.8 + gNpc.phase) * 0.12 * sitAlpha, 0);
              gNpc.head.rotation.set(Math.sin(elapsed * 3.1 + gNpc.phase) * 0.06 * sitAlpha, 0, 0);
            }
          }
        }

        // 8 Energetic 2026 NPC Dancers flanking Left & Right PA Speakers in front of the concert stage
        for (let i = 0; i < animHandles.stageDancers.length; i++) {
          const d = animHandles.stageDancers[i];
          applyDancePose(d, d.move, elapsed, d.phase, dt, 0.68);
        }

      if (!walkModeRef.current) {
        controls.update();
      }
      updateLabels();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      mpClient.dispose();
      for (const entry of remotePlayers.values()) {
        scene.remove(entry.handle.group);
        scene.remove(entry.handle.shadowMesh);
        entry.handle.dispose();
      }
      remotePlayers.clear();
      playerHandle.dispose();
      ejectedNpc.dispose();
      for (const gm of animHandles.nightGlowMeshes) {
        if ((gm as THREE.Mesh).isMesh) {
          (gm as THREE.Mesh).geometry.dispose();
        }
      }
      for (const bc of animHandles.concertBand.beamCones) {
        bc.mesh.geometry.dispose();
        bc.mat.dispose();
      }
      for (const sl of animHandles.concertBand.stageLamps) {
        sl.mat.dispose();
      }
      mats.disposeAll();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebglError, walkInputRef]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="h-full w-full" />

      {/* 3D Projected Floating Building Labels */}
      <div
        ref={labelContainerRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-label="ป้ายชื่ออาคาร 3 มิติ"
      >
        {CAMPUS_LOCATIONS.map((loc: CampusLocation) => {
          const isSelected = selectedId === loc.id;
          return (
            <button
              key={loc.id}
              ref={(el) => {
                labelElsRef.current[loc.id] = el;
              }}
              type="button"
              onClick={() => onSelectLocation(loc.id)}
              style={{ opacity: 0, left: 0, top: 0 }}
              className={`absolute flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400 ${
                isSelected
                  ? 'z-30 border-sky-400/80 bg-slate-950/95 text-sky-200 shadow-[0_8px_24px_rgba(56,189,248,0.25)]'
                  : 'z-20 border-white/15 bg-slate-950/88 text-slate-100 hover:border-sky-400/60 hover:bg-slate-900/95 hover:text-white'
              }`}
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-xs"
                style={{ backgroundColor: loc.accentColor }}
                aria-hidden="true"
              />
              <span>{loc.shortName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
