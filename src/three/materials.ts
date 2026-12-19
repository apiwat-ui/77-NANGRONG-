import * as THREE from 'three';

export interface CampusMaterials {
  grassCampus: THREE.MeshStandardMaterial;
  grassOuter: THREE.MeshStandardMaterial;
  pavement: THREE.MeshStandardMaterial;
  plazaTile: THREE.MeshStandardMaterial;
  road: THREE.MeshStandardMaterial;
  curbRedWhite: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;

  // Buildings & roofs
  wallCream: THREE.MeshStandardMaterial;
  wallPeachBrick: THREE.MeshStandardMaterial;
  wallDarkBrick: THREE.MeshStandardMaterial;
  wallLightBlue: THREE.MeshStandardMaterial;
  wallWoodDark: THREE.MeshStandardMaterial;
  wallMatteBlack: THREE.MeshStandardMaterial;
  wallConcrete: THREE.MeshStandardMaterial;
  wallWhite: THREE.MeshStandardMaterial;
  wallLavender: THREE.MeshStandardMaterial;
  wallKhmerBrick: THREE.MeshStandardMaterial;

  roofOrangeTile: THREE.MeshStandardMaterial;
  roofMaroon: THREE.MeshStandardMaterial;
  roofSilverMetal: THREE.MeshStandardMaterial;
  roofBlueMetal: THREE.MeshStandardMaterial;
  roofLightBlueAwning: THREE.MeshStandardMaterial;
  roofDarkGrey: THREE.MeshStandardMaterial;
  roofTeal: THREE.MeshStandardMaterial;
  roofRedSala: THREE.MeshStandardMaterial;
  roofMatteBlack: THREE.MeshStandardMaterial;

  // Details
  windowGlass: THREE.MeshStandardMaterial;
  goldTrim: THREE.MeshStandardMaterial;
  steelBlue: THREE.MeshStandardMaterial;
  steelSilver: THREE.MeshStandardMaterial;
  heartRed: THREE.MeshStandardMaterial;
  safetyOrange: THREE.MeshStandardMaterial;
  soilBrown: THREE.MeshStandardMaterial;
  rockGrey: THREE.MeshStandardMaterial;
  waterfallStream: THREE.MeshStandardMaterial;
  waterfallFoam: THREE.MeshStandardMaterial;
  foliageDark: THREE.MeshStandardMaterial;
  foliageLight: THREE.MeshStandardMaterial;
  trunkWood: THREE.MeshStandardMaterial;

  // Procedural Canvas Textures
  footballPitchMat: THREE.MeshStandardMaterial;
  basketballCourtMat: THREE.MeshStandardMaterial;
  volleyballCourtMat: THREE.MeshStandardMaterial;
  schoolSignMat: THREE.MeshStandardMaterial;
  dome2FasciaMat: THREE.MeshStandardMaterial;
  bldg5SignMat: THREE.MeshStandardMaterial;
  cafeSignMat: THREE.MeshStandardMaterial;
  thaiFlagMat: THREE.MeshStandardMaterial;
  infirmaryCrossMat: THREE.MeshStandardMaterial;
  concreteRoadMat: THREE.MeshStandardMaterial;
  bldg5WaterfallMat: THREE.MeshStandardMaterial;
  prSignMat: THREE.MeshStandardMaterial;
  schoolLogoBadgeMat: THREE.MeshStandardMaterial;
  gate2SignMat: THREE.MeshStandardMaterial;
  tvScreenMat: THREE.MeshStandardMaterial;
  flowerRed: THREE.MeshStandardMaterial;
  flowerYellow: THREE.MeshStandardMaterial;
  flowerPink: THREE.MeshStandardMaterial;
  runningTrackMat: THREE.MeshStandardMaterial;
  cyclingTrackMat: THREE.MeshStandardMaterial;
  soccerBallMat: THREE.MeshStandardMaterial;
  basketballMat: THREE.MeshStandardMaterial;
  volleyballMat: THREE.MeshStandardMaterial;
  lgbtRestroomSignMat: THREE.MeshStandardMaterial;
  shopsSignMat: THREE.MeshStandardMaterial;
  chineseHouseSignMat: THREE.MeshStandardMaterial;
  teacherHouseSignMat: THREE.MeshStandardMaterial;
  sundewCafeSignMat: THREE.MeshStandardMaterial;
  sportsDayBannerMat: THREE.MeshStandardMaterial;
  bldg6ParkingSignMat: THREE.MeshStandardMaterial;
  ganaengRoundSignMat: THREE.MeshStandardMaterial;
  parentAssocSignMat: THREE.MeshStandardMaterial;
  tableTennisSignMat: THREE.MeshStandardMaterial;
  thaiMusicSignMat: THREE.MeshStandardMaterial;
  schoolBankSignMat: THREE.MeshStandardMaterial;
  astronomyWallMat: THREE.MeshStandardMaterial;
  dharmaWallMat: THREE.MeshStandardMaterial;
  ancientSiteWallMat: THREE.MeshStandardMaterial;
  cafeMenuTvMat: THREE.MeshStandardMaterial;
  pcMonitorMat: THREE.MeshStandardMaterial;
  chalkboardMat: THREE.MeshStandardMaterial;
  mirrorGlassMat: THREE.MeshStandardMaterial;
  pinkBankMat: THREE.MeshStandardMaterial;
  thaiPatternMat: THREE.MeshStandardMaterial;
  clearGalleryGlass: THREE.MeshStandardMaterial;
  blackGlossyGlass: THREE.MeshStandardMaterial;
  buildingShowcaseGlass: THREE.MeshStandardMaterial;
  bldg5ShowcaseGlass: THREE.MeshStandardMaterial;
  schoolBuildingLightMat: THREE.MeshStandardMaterial;
  bldg5LightMat: THREE.MeshStandardMaterial;
  schoolBuildingWindowMat: THREE.MeshStandardMaterial;
  building7WindowMat: THREE.MeshStandardMaterial;
  building7LightMat: THREE.MeshStandardMaterial;
  nightOffWindowMat: THREE.MeshStandardMaterial;
  nightOffLightMat: THREE.MeshStandardMaterial;
  nightOffWarmMat: THREE.MeshStandardMaterial;
  nightOffTvMat: THREE.MeshStandardMaterial;
  nightOffPcMat: THREE.MeshStandardMaterial;
  setShowcaseWindowsMode: (mode: 'day' | 'evening' | 'night') => void;
  movieScreenMat: THREE.MeshStandardMaterial;
  updateMovieScreen: (elapsed: number) => void;
  lampGlowMat: THREE.MeshStandardMaterial;
  buildingLightMat: THREE.MeshStandardMaterial;
  domeLightMat: THREE.MeshStandardMaterial;
  garageLightMat: THREE.MeshStandardMaterial;
  stadiumFloodMat: THREE.MeshStandardMaterial;
  cafeGlowMat: THREE.MeshStandardMaterial;
  streetLampMat: THREE.MeshStandardMaterial;
  parkLampMat: THREE.MeshStandardMaterial;
  lampOffMat: THREE.MeshStandardMaterial;
  haloWarmMat: THREE.MeshBasicMaterial;
  haloCoolMat: THREE.MeshBasicMaterial;
  cloudMat: THREE.MeshStandardMaterial;
  vendingWaterMat: THREE.MeshStandardMaterial;
  vendingColaMat: THREE.MeshStandardMaterial;
  vendingSnackMat: THREE.MeshStandardMaterial;
  reunion77SignMat: THREE.MeshStandardMaterial;
  banquetNumberAtlasMat: THREE.MeshStandardMaterial;
  polo77RedBodyMats: THREE.MeshStandardMaterial[];
  polo77RedFabricMat: THREE.MeshStandardMaterial;
  polo77RedCollarMat: THREE.MeshStandardMaterial;
  polo77RedFrontTex: THREE.CanvasTexture;
  polo77RedBackTex: THREE.CanvasTexture;
  polo77RedSideTex: THREE.CanvasTexture;
  polo77WhiteBodyMats: THREE.MeshStandardMaterial[];
  polo77WhiteFabricMat: THREE.MeshStandardMaterial;
  polo77WhiteCollarMat: THREE.MeshStandardMaterial;
  polo77WhiteFrontTex: THREE.CanvasTexture;
  polo77WhiteBackTex: THREE.CanvasTexture;
  polo77WhiteSideTex: THREE.CanvasTexture;

  getColorMat: (hex: number) => THREE.MeshStandardMaterial;
  disposeAll: () => void;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  maxAniso: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  return tex;
}

// Render text on an oversized scratch canvas, measure the actual painted glyph bounds,
// and blit horizontally centered on targetCenterX so Thai text never shifts left on mobile.
function drawPixelCenteredText(
  ctx: CanvasRenderingContext2D,
  targetW: number,
  targetH: number,
  text: string,
  targetCenterX: number,
  baselineY: number,
  font: string,
  fillStyle: string,
  paddingX = 16
) {
  const scratchW = Math.max(targetW * 2, 1024);
  const scratch = document.createElement('canvas');
  scratch.width = scratchW;
  scratch.height = targetH;
  const sCtx = scratch.getContext('2d');
  if (!sCtx) {
    ctx.save();
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.font = font;
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, targetCenterX, baselineY);
    ctx.restore();
    return;
  }

  sCtx.direction = 'ltr';
  sCtx.textAlign = 'center';
  sCtx.textBaseline = 'alphabetic';
  sCtx.font = font;
  sCtx.fillStyle = fillStyle;
  sCtx.fillText(text, scratchW / 2, baselineY);

  const img = sCtx.getImageData(0, 0, scratchW, targetH).data;
  let minX = scratchW;
  let maxX = -1;
  for (let y = 0; y < targetH; y++) {
    const rowOff = y * scratchW * 4;
    for (let x = 0; x < scratchW; x++) {
      if (img[rowOff + x * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }

  if (maxX < minX) {
    ctx.save();
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.font = font;
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, targetCenterX, baselineY);
    ctx.restore();
    return;
  }

  const glyphW = maxX - minX + 1;
  const maxAllowedW = Math.max(40, targetW - paddingX * 2);
  const scaleX = glyphW > maxAllowedW ? maxAllowedW / glyphW : 1;
  const drawW = glyphW * scaleX;
  const destX = targetCenterX - drawW / 2;
  ctx.drawImage(scratch, minX, 0, glyphW, targetH, destX, 0, drawW, targetH);
}

export function createCampusMaterials(renderer: THREE.WebGLRenderer): CampusMaterials {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const fontRedrawTasks: Array<() => void> = [];
  let isDisposed = false;

  const matCache = new Map<number, THREE.MeshStandardMaterial>();
  const regMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const regTex = (t: THREE.CanvasTexture): THREE.CanvasTexture => {
    textures.push(t);
    return t;
  };
  const makeFontAwareCanvasTexture = (
    width: number,
    height: number,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
  ): THREE.CanvasTexture => {
    const tex = regTex(makeCanvasTexture(width, height, draw, maxAniso));
    fontRedrawTasks.push(() => {
      if (isDisposed) return;
      const canvas = tex.image as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      draw(ctx, width, height);
      tex.needsUpdate = true;
    });
    return tex;
  };

  const getColorMat = (hex: number): THREE.MeshStandardMaterial => {
    let cached = matCache.get(hex);
    if (!cached) {
      cached = regMat(new THREE.MeshStandardMaterial({ color: hex, roughness: 0.65, flatShading: true }));
      matCache.set(hex, cached);
    }
    return cached;
  };

  const std = (opts: THREE.MeshStandardMaterialParameters) =>
    regMat(
      new THREE.MeshStandardMaterial({
        flatShading: true,
        ...opts,
      })
    );

  // Football pitch procedural texture
  const footballTex = regTex(
    makeCanvasTexture(
      1024,
      512,
      (ctx, w, h) => {
        const stripes = 12;
        for (let i = 0; i < stripes; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#4cb944' : '#58c94e';
          ctx.fillRect((w / stripes) * i, 0, w / stripes + 1, h);
        }
        // Subtle worn patches like real grass
        ctx.fillStyle = 'rgba(180, 150, 85, 0.16)';
        ctx.beginPath();
        ctx.ellipse(w * 0.13, h * 0.5, 45, 70, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.87, h * 0.5, 45, 70, 0, 0, Math.PI * 2);
        ctx.fill();

        // White field lines
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 6;
        const pad = 34;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        // Halfway line & center circle
        ctx.beginPath();
        ctx.moveTo(w / 2, pad);
        ctx.lineTo(w / 2, h - pad);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 68, 0, Math.PI * 2);
        ctx.stroke();
        // Penalty boxes
        ctx.strokeRect(pad, h / 2 - 110, 96, 220);
        ctx.strokeRect(w - pad - 96, h / 2 - 110, 96, 220);
        ctx.strokeRect(pad, h / 2 - 52, 38, 104);
        ctx.strokeRect(w - pad - 38, h / 2 - 52, 38, 104);
      },
      maxAniso
    )
  );

  // Basketball court texture
  const basketTex = regTex(
    makeCanvasTexture(
      512,
      256,
      (ctx, w, h) => {
        ctx.fillStyle = '#2b6cb0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#dd6b20';
        ctx.fillRect(28, 22, w - 56, h - 44);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 22, w - 56, h - 44);
        // Center line & circle
        ctx.beginPath();
        ctx.moveTo(w / 2, 22);
        ctx.lineTo(w / 2, h - 22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
        ctx.stroke();
        // Keys
        ctx.fillStyle = '#1e4e8c';
        ctx.fillRect(28, h / 2 - 34, 78, 68);
        ctx.strokeRect(28, h / 2 - 34, 78, 68);
        ctx.fillRect(w - 28 - 78, h / 2 - 34, 78, 68);
        ctx.strokeRect(w - 28 - 78, h / 2 - 34, 78, 68);
        // 3pt arcs
        ctx.beginPath();
        ctx.arc(46, h / 2, 76, -Math.PI * 0.43, Math.PI * 0.43);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w - 46, h / 2, 76, Math.PI * 0.57, Math.PI * 1.43);
        ctx.stroke();
      },
      maxAniso
    )
  );

  // Volleyball court texture
  const volleyTex = regTex(
    makeCanvasTexture(
      512,
      256,
      (ctx, w, h) => {
        ctx.fillStyle = '#2f855a';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ed8936';
        ctx.fillRect(36, 26, w - 72, h - 52);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.strokeRect(36, 26, w - 72, h - 52);
        // Attack lines & center line
        ctx.beginPath();
        ctx.moveTo(w / 2, 26);
        ctx.lineTo(w / 2, h - 26);
        ctx.moveTo(w / 2 - 70, 26);
        ctx.lineTo(w / 2 - 70, h - 26);
        ctx.moveTo(w / 2 + 70, 26);
        ctx.lineTo(w / 2 + 70, h - 26);
        ctx.stroke();
      },
      maxAniso
    )
  );

  // School sign texture (main front gate sign — exact pixel-centered text across desktop & mobile)
  const schoolSignTex = makeFontAwareCanvasTexture(512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#141923';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'โรงเรียนนางรอง',
      w / 2,
      92,
      'bold 54px "Noto Sans Thai", sans-serif',
      '#facc15',
      22
    );
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'NANGRONG SCHOOL',
      w / 2,
      138,
      '600 24px "Plus Jakarta Sans", sans-serif',
      '#fde68a',
      22
    );
  });

  // Dome 2 Fascia
  const dome2Tex = makeFontAwareCanvasTexture(1024, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, w, h);
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'โรงเรียนรางวัลพระราชทาน ประจำปีพุทธศักราช ๒๕๖๕',
      w / 2,
      78,
      'bold 42px "Noto Sans Thai", sans-serif',
      '#eff6ff',
      24
    );
  });

  // Building 5 sign (สีน้ำเงิน ตัวอักษรสีขาว — ชั้น 7 และด้านขวา)
  const bldg5Tex = makeFontAwareCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'โรงเรียนนางรอง',
      w / 2,
      82,
      'bold 52px "Noto Sans Thai", sans-serif',
      '#ffffff',
      20
    );
  });

  // Circular GANAENG Café sign texture (matching uploaded photos: cream disc, dark ring, dome cup, house & flowers)
  const ganaengRoundSignTex = regTex(
    makeCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        const cx = w / 2;
        const cy = h / 2;
        ctx.clearRect(0, 0, w, h);

        // Cream/warm-yellow circular plate
        ctx.beginPath();
        ctx.arc(cx, cy, 246, 0, Math.PI * 2);
        ctx.fillStyle = '#fde69a';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1e2026';
        ctx.stroke();

        // Inner crisp dark ring
        ctx.beginPath();
        ctx.arc(cx, cy, 224, 0, Math.PI * 2);
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#1e2026';
        ctx.stroke();

        // Left yellow flowers & green leaves
        const drawLeaf = (lx: number, ly: number, ang: number, rx: number, ry: number) => {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(ang);
          ctx.fillStyle = '#2f5d34';
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        };
        drawLeaf(98, 178, -0.5, 16, 8);
        drawLeaf(132, 162, 0.3, 16, 8);
        drawLeaf(100, 260, -0.4, 15, 7);
        for (const [fx, fy, fr] of [[116, 200, 22], [102, 232, 18]] as [number, number, number][]) {
          ctx.fillStyle = '#eab308';
          for (let p = 0; p < 5; p++) {
            const a = (p / 5) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(fx + Math.cos(a) * fr * 0.62, fy + Math.sin(a) * fr * 0.62, fr * 0.45, fr * 0.25, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#92400e';
          ctx.beginPath();
          ctx.arc(fx, fy, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Right cozy house roof & green leaves
        ctx.fillStyle = '#1e2026';
        ctx.beginPath();
        ctx.moveTo(308, 232);
        ctx.lineTo(344, 198);
        ctx.lineTo(380, 232);
        ctx.lineTo(372, 232);
        ctx.lineTo(372, 262);
        ctx.lineTo(316, 262);
        ctx.lineTo(316, 232);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fde69a';
        ctx.fillRect(336, 235, 16, 16);
        drawLeaf(392, 212, -0.6, 18, 8);
        drawLeaf(408, 234, 0.2, 15, 7);

        // Steam curls above house
        ctx.strokeStyle = '#1e2026';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(352, 188);
        ctx.quadraticCurveTo(340, 168, 355, 152);
        ctx.quadraticCurveTo(366, 140, 352, 124);
        ctx.stroke();

        // Center domed frappe cup with straw & arched window
        ctx.fillStyle = '#1e2026';
        // Cup body
        ctx.beginPath();
        ctx.moveTo(208, 182);
        ctx.lineTo(304, 182);
        ctx.lineTo(292, 268);
        ctx.lineTo(220, 268);
        ctx.closePath();
        ctx.fill();
        // Cream stripe inside cup
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(216, 196, 80, 12);
        // Arched window inside cup
        ctx.fillStyle = '#fde69a';
        ctx.beginPath();
        ctx.arc(248, 240, 14, Math.PI, 0);
        ctx.lineTo(262, 256);
        ctx.lineTo(234, 256);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1e2026';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(248, 226);
        ctx.lineTo(248, 256);
        ctx.moveTo(234, 242);
        ctx.lineTo(262, 242);
        ctx.stroke();

        // Dome lid & straw
        ctx.strokeStyle = '#1e2026';
        ctx.lineWidth = 7;
        ctx.fillStyle = '#fde69a';
        ctx.beginPath();
        ctx.arc(256, 180, 46, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Straw
        ctx.beginPath();
        ctx.moveTo(256, 134);
        ctx.lineTo(256, 102);
        ctx.lineTo(286, 94);
        ctx.stroke();

        // Bold "GANAENG" title + "Café" subtitle
        ctx.textAlign = 'center';
        ctx.lineJoin = 'round';
        ctx.font = '900 66px "Plus Jakarta Sans", sans-serif';
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1e2026';
        ctx.strokeText('GANAENG', cx, 326);
        ctx.fillStyle = '#fefce8';
        ctx.fillText('GANAENG', cx, 326);

        ctx.font = 'italic bold 44px "Plus Jakarta Sans", serif';
        ctx.fillStyle = '#1e2026';
        ctx.fillText('Café', cx + 38, 372);

        // 3 Coffee beans below
        for (const [bx, by, rot] of [[218, 404, 0.3], [254, 414, -0.2], [290, 402, 0.4]] as [number, number, number][]) {
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(rot);
          ctx.fillStyle = '#3f2a1d';
          ctx.beginPath();
          ctx.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      },
      maxAniso
    )
  );

  // Parent Association Conference Hall sign ("ห้องประชุมสมาคมผู้ปกครองนักเรียน")
  const parentAssocSignTex = regTex(
    makeCanvasTexture(
      640,
      144,
      (ctx, w, h) => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fef3c7';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px "Noto Sans Thai", sans-serif';
        ctx.fillText('ห้องประชุมสมาคมผู้ปกครองนักเรียน', w / 2, 74);
        ctx.fillStyle = '#93c5fd';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('PARENT ASSOCIATION CONFERENCE HALL', w / 2, 114);
      },
      maxAniso
    )
  );

  // Table Tennis Hall sign ("ศูนย์เทเบิลเทนนิส 5 สนาม")
  const tableTennisSignTex = regTex(
    makeCanvasTexture(
      512,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 40px "Noto Sans Thai", sans-serif';
        ctx.fillText('ศูนย์กีฬาเทเบิลเทนนิส (5 สนาม)', w / 2, 72);
        ctx.fillStyle = '#fde047';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('TABLE TENNIS ARENA · 5 COURTS', w / 2, 106);
      },
      maxAniso
    )
  );

  // Thai Music Room sign ("ห้องดนตรีไทย (ชั้น 2)")
  const thaiMusicSignTex = regTex(
    makeCanvasTexture(
      512,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fef3c7';
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px "Noto Sans Thai", sans-serif';
        ctx.fillText('ห้องดนตรีไทย (ชั้น 2)', w / 2, 74);
        ctx.fillStyle = '#fde68a';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('THAI CLASSICAL MUSIC ROOM', w / 2, 108);
      },
      maxAniso
    )
  );

  // Cafe Gun-Eng sign
  const cafeTex = regTex(
    makeCanvasTexture(
      512,
      160,
      (ctx, w, h) => {
        ctx.fillStyle = '#18181b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fef3c7';
        ctx.textAlign = 'center';
        ctx.font = 'bold 56px "Noto Sans Thai", sans-serif';
        ctx.fillText('คาเฟ่กั๋นเอ๋ง', w / 2, 92);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('GUN-ENG CAFE', w / 2, 132);
      },
      maxAniso
    )
  );

  // School Bank pink sign ("ธนาคารโรงเรียนนางรอง")
  const schoolBankSignTex = regTex(
    makeCanvasTexture(
      512,
      144,
      (ctx, w, h) => {
        ctx.fillStyle = '#ec4899';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#fbcfe8';
        ctx.lineWidth = 7;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px "Noto Sans Thai", sans-serif';
        ctx.fillText('ธนาคารโรงเรียนนางรอง', w / 2, 74);
        ctx.fillStyle = '#fef08a';
        ctx.font = '600 19px "Noto Sans Thai", sans-serif';
        ctx.fillText('บริการ ฝาก - ถอน เงินออมนักเรียน', w / 2, 114);
      },
      maxAniso
    )
  );

  // Astronomy Room starry cosmos mural
  const astronomyWallTex = regTex(
    makeCanvasTexture(
      512,
      256,
      (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#090d24');
        grad.addColorStop(0.55, '#1e1b4b');
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        // Stars
        for (let i = 0; i < 90; i++) {
          const sx = ((i * 97) % 490) + 11;
          const sy = ((i * 53) % 234) + 11;
          ctx.fillStyle = i % 5 === 0 ? '#fde047' : '#e0f2fe';
          ctx.beginPath();
          ctx.arc(sx, sy, i % 7 === 0 ? 2.4 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Milky way nebula glow & Saturn ring
        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.beginPath();
        ctx.ellipse(w * 0.35, h * 0.48, 120, 48, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.44, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(w * 0.72, h * 0.44, 52, 14, -0.28, 0, Math.PI * 2);
        ctx.stroke();
      },
      maxAniso
    )
  );

  // Dharma Room golden lotus & Dhamma wheel mural
  const dharmaWallTex = regTex(
    makeCanvasTexture(
      256,
      192,
      (ctx, w, h) => {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        // Dhamma wheel
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2 - 6, 44, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(w / 2, h / 2 - 6);
          ctx.lineTo(w / 2 + Math.cos(a) * 44, h / 2 - 6 + Math.sin(a) * 44);
          ctx.stroke();
        }
        ctx.fillStyle = '#92400e';
        ctx.textAlign = 'center';
        ctx.font = 'bold 22px "Noto Sans Thai", sans-serif';
        ctx.fillText('ห้องธรรมะ', w / 2, h - 16);
      },
      maxAniso
    )
  );

  // Ancient Heritage / Archaeology Room mural
  const ancientSiteWallTex = regTex(
    makeCanvasTexture(
      256,
      192,
      (ctx, w, h) => {
        ctx.fillStyle = '#f5e6d3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        // Prasat silhouette
        ctx.fillStyle = '#b45309';
        ctx.fillRect(w / 2 - 36, h / 2 - 6, 72, 48);
        ctx.beginPath();
        ctx.moveTo(w / 2 - 26, h / 2 - 6);
        ctx.lineTo(w / 2, h / 2 - 52);
        ctx.lineTo(w / 2 + 26, h / 2 - 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#7c2d12';
        ctx.textAlign = 'center';
        ctx.font = 'bold 22px "Noto Sans Thai", sans-serif';
        ctx.fillText('ห้องโบราณสถาน', w / 2, h - 16);
      },
      maxAniso
    )
  );

  // Cafe Menu / TV Screen
  const cafeMenuTvTex = regTex(
    makeCanvasTexture(
      256,
      160,
      (ctx, w, h) => {
        ctx.fillStyle = '#18181b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fde68a';
        ctx.textAlign = 'center';
        ctx.font = 'bold 24px "Noto Sans Thai", sans-serif';
        ctx.fillText('GANAENG CAFÉ', w / 2, 48);
        ctx.fillStyle = '#f59e0b';
        ctx.font = '600 18px "Noto Sans Thai", sans-serif';
        ctx.fillText('ESPRESSO · LATTE · MATCHA', w / 2, 92);
        ctx.fillStyle = '#e5e7eb';
        ctx.fillText('45.- / 50.- / 55.-', w / 2, 128);
      },
      maxAniso
    )
  );

  // Classroom PC screen
  const pcMonitorTex = regTex(
    makeCanvasTexture(
      128,
      96,
      (ctx, w, h) => {
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(10, 10, w - 20, h - 26);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(16, 18, 42, 14);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(16, 38, 72, 6);
        ctx.fillRect(16, 50, 56, 6);
      },
      maxAniso
    )
  );

  // Classroom Green Chalkboard / Whiteboard
  const chalkboardTex = regTex(
    makeCanvasTexture(
      256,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.fillRect(26, 28, 92, 6);
        ctx.fillRect(26, 48, 148, 5);
        ctx.fillRect(26, 68, 112, 5);
      },
      maxAniso
    )
  );

  // Cream & Gold Thai Lai Kanok / Prajamyam pattern texture for curved pavilions
  const thaiPatternTex = regTex(
    makeCanvasTexture(
      512,
      192,
      (ctx, w, h) => {
        ctx.fillStyle = '#fdf3e3';
        ctx.fillRect(0, 0, w, h);
        // Gold top & bottom borders
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        // Repeating Thai Prajamyam / Kanok diamond-lotus motifs
        const cols = 6;
        const step = (w - 48) / cols;
        const cy = h / 2;
        for (let i = 0; i < cols; i++) {
          const cx = 24 + step * (i + 0.5);
          // Outer diamond
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 42);
          ctx.lineTo(cx + 30, cy);
          ctx.lineTo(cx, cy + 42);
          ctx.lineTo(cx - 30, cy);
          ctx.closePath();
          ctx.fill();

          // Cream inner petal cutout
          ctx.fillStyle = '#fdf3e3';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 26);
          ctx.lineTo(cx + 18, cy);
          ctx.lineTo(cx, cy + 26);
          ctx.lineTo(cx - 18, cy);
          ctx.closePath();
          ctx.fill();

          // Gold center lotus jewel + swirling Kanok curls
          ctx.fillStyle = '#b45309';
          ctx.beginPath();
          ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cx - 26, cy - 32, 10, 0, Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx + 26, cy + 32, 10, Math.PI, Math.PI * 2);
          ctx.stroke();
        }
      },
      maxAniso
    )
  );

  // Thai Flag texture
  const flagTex = regTex(
    makeCanvasTexture(
      256,
      160,
      (ctx, w, h) => {
        const s = h / 6;
        ctx.fillStyle = '#a51931';
        ctx.fillRect(0, 0, w, s);
        ctx.fillRect(0, h - s, w, s);
        ctx.fillStyle = '#f4f5f8';
        ctx.fillRect(0, s, w, s);
        ctx.fillRect(0, h - s * 2, w, s);
        ctx.fillStyle = '#2d2a4a';
        ctx.fillRect(0, s * 2, w, s * 2);
      },
      maxAniso
    )
  );

  // Curb Red-White
  const curbTex = regTex(
    makeCanvasTexture(
      256,
      32,
      (ctx, w, h) => {
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#f8fafc';
          ctx.fillRect((w / 8) * i, 0, w / 8 + 1, h);
        }
      },
      maxAniso
    )
  );
  curbTex.wrapS = THREE.RepeatWrapping;
  curbTex.repeat.set(14, 1);

  // Infirmary Red Cross
  const infirmaryTex = regTex(
    makeCanvasTexture(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(w * 0.38, h * 0.16, w * 0.24, h * 0.68);
        ctx.fillRect(w * 0.16, h * 0.38, w * 0.68, h * 0.24);
      },
      maxAniso
    )
  );

  // Concrete road slab texture (light cool grey concrete with expansion joints)
  const concreteRoadTex = regTex(
    makeCanvasTexture(
      256,
      256,
      (ctx, w, h) => {
        ctx.fillStyle = '#cfd5de';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(0, 0, w, 6);
        ctx.fillRect(0, h - 6, w, 6);
        ctx.strokeStyle = 'rgba(100,116,139,0.35)';
        ctx.lineWidth = 3;
        for (let x = 64; x < w; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();
      },
      maxAniso
    )
  );
  concreteRoadTex.wrapS = THREE.RepeatWrapping;
  concreteRoadTex.wrapT = THREE.RepeatWrapping;
  concreteRoadTex.repeat.set(4, 1);

  // PR Building sign texture ("ประชาสัมพันธ์")
  const prSignTex = regTex(
    makeCanvasTexture(
      512,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 50px "Noto Sans Thai", sans-serif';
        ctx.fillText('ประชาสัมพันธ์', w / 2, 82);
      },
      maxAniso
    )
  );

  // Restroom Men / Women / LGBT sign texture
  const lgbtRestroomSignTex = regTex(
    makeCanvasTexture(
      640,
      140,
      (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        const stripes = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
        const sw = w / stripes.length;
        stripes.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(i * sw, h - 16, sw + 1, 16);
        });
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px "Noto Sans Thai", sans-serif';
        ctx.fillText('ห้องน้ำ  ชาย  ·  หญิง  ·  LGBT', w / 2, 78);
      },
      maxAniso
    )
  );

  // School Shops sign texture ("ร้านค้า")
  const shopsSignTex = regTex(
    makeCanvasTexture(
      512,
      140,
      (ctx, w, h) => {
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 56px "Noto Sans Thai", sans-serif';
        ctx.fillText('ร้านค้า', w / 2, 82);
        ctx.fillStyle = '#fef3c7';
        ctx.font = '600 22px "Noto Sans Thai", sans-serif';
        ctx.fillText('อาหาร · เครื่องดื่ม · อุปกรณ์การเรียน', w / 2, 118);
      },
      maxAniso
    )
  );

  // Chinese Teacher House sign texture ("บ้านพักครูจีน" — styled cleanly like teacher housing)
  const chineseHouseSignTex = regTex(
    makeCanvasTexture(
      512,
      140,
      (ctx, w, h) => {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 52px "Noto Sans Thai", sans-serif';
        ctx.fillText('บ้านพักครูจีน', w / 2, 90);
      },
      maxAniso
    )
  );

  // Teacher House sign texture ("บ้านพักครู")
  const teacherHouseSignTex = regTex(
    makeCanvasTexture(
      512,
      140,
      (ctx, w, h) => {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px "Noto Sans Thai", sans-serif';
        ctx.fillText('บ้านพักครู', w / 2, 90);
      },
      maxAniso
    )
  );

  // Sundew Cafe sign texture ("คาเฟ่ซันดิว")
  const sundewCafeSignTex = regTex(
    makeCanvasTexture(
      512,
      144,
      (ctx, w, h) => {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fef9c3';
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px "Noto Sans Thai", sans-serif';
        ctx.fillText('คาเฟ่ซันดิว', w / 2, 82);
        ctx.fillStyle = '#bbf7d0';
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('SUNDEW CAFE', w / 2, 120);
      },
      maxAniso
    )
  );

  // Sports Day Cheering Stand top banner ("กีฬาสีโรงเรียนนางรอง")
  const sportsDayBannerTex = regTex(
    makeCanvasTexture(
      512,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        const stripes = ['#dc2626', '#eab308', '#2563eb', '#16a34a', '#7c3aed', '#db2777'];
        const sw = w / stripes.length;
        stripes.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(i * sw, 0, sw + 1, 14);
          ctx.fillRect(i * sw, h - 14, sw + 1, 14);
        });
        ctx.fillStyle = '#fef08a';
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px "Noto Sans Thai", sans-serif';
        ctx.fillText('กีฬาสีโรงเรียนนางรอง', w / 2, 74);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('NANGRONG SPORTS DAY CHEER', w / 2, 102);
      },
      maxAniso
    )
  );

  // Building 6 Parking Garage sign texture ("P ที่จอดรถอาคาร 6")
  const bldg6ParkingSignTex = regTex(
    makeCanvasTexture(
      512,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#8f2d3e';
        ctx.fillRect(0, 0, w, 10);
        ctx.fillRect(0, h - 10, w, 10);
        // Blue P badge on left
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(20, 22, 84, 84);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 26, 76, 76);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 58px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('P', 62, 84);
        // Thai & English labels
        ctx.fillStyle = '#fef3c7';
        ctx.font = 'bold 38px "Noto Sans Thai", sans-serif';
        ctx.fillText('ที่จอดรถอาคาร 6', 302, 66);
        ctx.fillStyle = '#93c5fd';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('BUILDING 6 CAR PARK · STAFF & VISITOR', 302, 98);
      },
      maxAniso
    )
  );

  // Dark-grey waterfall wall with Nangrong School logo in the center
  const drawDarkGreyWallBase = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = '#374151';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let y = 32; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  };

  // Gate 2 sign texture ("โรงเรียนนางรอง" — exact pixel-centered text across desktop & mobile)
  const gate2SignTex = makeFontAwareCanvasTexture(512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#141923';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 7;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'โรงเรียนนางรอง',
      w / 2,
      82,
      'bold 54px "Noto Sans Thai", sans-serif',
      '#fde047',
      20
    );
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'NANGRONG SCHOOL · GATE 2',
      w / 2,
      120,
      '600 22px "Plus Jakarta Sans", sans-serif',
      '#e2e8f0',
      20
    );
  });

  // TV screen texture (CCTV / Scan monitor UI)
  const tvScreenTex = regTex(
    makeCanvasTexture(
      256,
      160,
      (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(8, 8, w / 2 - 12, h / 2 - 12);
        ctx.fillRect(w / 2 + 4, 8, w / 2 - 12, h / 2 - 12);
        ctx.fillRect(8, h / 2 + 4, w - 16, h / 2 - 12);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w / 2 - 12, h / 2 - 12);
        ctx.strokeRect(w / 2 + 4, 8, w / 2 - 12, h / 2 - 12);
        ctx.strokeStyle = '#22c55e';
        ctx.strokeRect(8, h / 2 + 4, w - 16, h / 2 - 12);
        ctx.fillStyle = '#bae6fd';
        ctx.font = 'bold 20px "Noto Sans Thai", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CCTV LIVE', w * 0.25, h * 0.31);
        ctx.fillText('SCAN OK', w * 0.75, h * 0.31);
      },
      maxAniso
    )
  );

  // Sports ball textures (Soccer, Basketball, Volleyball)
  const soccerBallTex = regTex(
    makeCanvasTexture(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#18181b';
        const spots: [number, number][] = [
          [32, 32], [96, 32], [64, 64], [32, 96], [96, 96],
        ];
        for (const [cx, cy] of spots) {
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
            const px = cx + Math.cos(a) * 16;
            const py = cy + Math.sin(a) * 16;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
      },
      maxAniso
    )
  );

  const basketballTex = regTex(
    makeCanvasTexture(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.moveTo(w / 2, 0);
        ctx.lineTo(w / 2, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, h / 2, w * 0.36, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w, h / 2, w * 0.36, Math.PI / 2, Math.PI * 1.5);
        ctx.stroke();
      },
      maxAniso
    )
  );

  const volleyballTex = regTex(
    makeCanvasTexture(
      128,
      128,
      (ctx, w, h) => {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, h * 0.67, w, h * 0.33);
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.34);
        ctx.lineTo(w, h * 0.34);
        ctx.moveTo(0, h * 0.67);
        ctx.lineTo(w, h * 0.67);
        ctx.stroke();
      },
      maxAniso
    )
  );

  // Transparent cropped school logo badge texture
  const schoolLogoBadgeTex = regTex(
    makeCanvasTexture(
      256,
      320,
      (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
      },
      maxAniso
    )
  );

  const bldg5WaterfallTex = regTex(
    makeCanvasTexture(512, 384, drawDarkGreyWallBase, maxAniso)
  );
  const logoImg = new Image();
  logoImg.onload = () => {
    // Auto-trim transparent padding around the school crest so it renders large & centered
    const probe = document.createElement('canvas');
    probe.width = logoImg.width;
    probe.height = logoImg.height;
    const pCtx = probe.getContext('2d')!;
    pCtx.drawImage(logoImg, 0, 0);
    const imgData = pCtx.getImageData(0, 0, probe.width, probe.height).data;
    let minX = probe.width;
    let minY = probe.height;
    let maxX = 0;
    let maxY = 0;
    for (let y = 0; y < probe.height; y += 4) {
      for (let x = 0; x < probe.width; x += 4) {
        if (imgData[(y * probe.width + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    const cropW = Math.max(1, maxX - minX);
    const cropH = Math.max(1, maxY - minY);

    // 1) Update Building 5 dark-grey waterfall plaque
    const canvas = bldg5WaterfallTex.image as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;
    drawDarkGreyWallBase(ctx, canvas.width, canvas.height);

    const targetH = canvas.height * 0.78;
    const targetW = targetH * (cropW / cropH);
    ctx.drawImage(
      logoImg,
      minX,
      minY,
      cropW,
      cropH,
      (canvas.width - targetW) / 2,
      (canvas.height - targetH) / 2,
      targetW,
      targetH
    );
    bldg5WaterfallTex.needsUpdate = true;

    // 2) Update transparent School Sign crest badge
    const badgeCanvas = schoolLogoBadgeTex.image as HTMLCanvasElement;
    const bCtx = badgeCanvas.getContext('2d')!;
    bCtx.clearRect(0, 0, badgeCanvas.width, badgeCanvas.height);
    const bTargetH = badgeCanvas.height * 0.92;
    const bTargetW = Math.min(badgeCanvas.width * 0.92, bTargetH * (cropW / cropH));
    bCtx.drawImage(
      logoImg,
      minX,
      minY,
      cropW,
      cropH,
      (badgeCanvas.width - bTargetW) / 2,
      (badgeCanvas.height - bTargetH) / 2,
      bTargetW,
      bTargetH
    );
    schoolLogoBadgeTex.needsUpdate = true;

    // 3) Stamp the official cropped Nangrong School crest onto the 77th Anniversary Red & White Polo shirts
    loadedCrest = { img: logoImg, minX, minY, cropW, cropH };
    stampPoloCrests?.();
  };
  let loadedCrest: { img: HTMLImageElement; minX: number; minY: number; cropW: number; cropH: number } | null = null;
  let stampPoloCrests: (() => void) | null = null;
  logoImg.src = '/assets/aistudio/____________________95e9c395.png';

  // =========================================================================
  // 77th Anniversary Nangrong-Amnuaywit Polo Shirts (Red & White official designs)
  // =========================================================================

  const drawFallbackCrest = (ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.56);
    ctx.lineTo(size * 0.42, size * 0.14);
    ctx.quadraticCurveTo(0, size * 0.62, -size * 0.42, size * 0.14);
    ctx.closePath();
    ctx.fillStyle = '#fef08a';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(2, size * 0.06);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, size * 0.04, size * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#b91c1c';
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.font = `bold ${Math.round(size * 0.24)}px "Noto Sans Thai", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('นร', 0, size * 0.05);
    ctx.restore();
  };

  const drawCrestAt = (ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) => {
    if (loadedCrest) {
      const { img, minX, minY, cropW, cropH } = loadedCrest;
      const th = size;
      const tw = th * (cropW / cropH);
      ctx.drawImage(img, minX, minY, cropW, cropH, cx - tw / 2, cy - th / 2, tw, th);
    } else {
      drawFallbackCrest(ctx, cx, cy, size);
    }
  };

  const drawFabricDiamondWeave = (ctx: CanvasRenderingContext2D, w: number, h: number, strokeStyle: string) => {
    ctx.save();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = -h; x < w + h; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + h, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawGoldSplashCluster = (
    ctx: CanvasRenderingContext2D,
    originX: number,
    originY: number,
    dirX: number,
    dirY: number,
    scale: number
  ) => {
    ctx.save();
    ctx.translate(originX, originY);
    const strokes = [
      [0, 0, 220, 24, 0.72],
      [18, 22, 185, 18, 0.74],
      [-10, 42, 165, 14, 0.71],
      [35, 6, 150, 12, 0.75],
      [5, 66, 130, 16, 0.73],
      [-18, 86, 110, 10, 0.69],
      [52, 34, 120, 11, 0.76],
      [24, 96, 95, 8, 0.72],
      [70, -10, 105, 13, 0.74],
      [-26, 20, 135, 9, 0.7],
    ];
    for (const [ox, oy, len, thick, angle] of strokes) {
      ctx.save();
      ctx.translate(ox * dirX * scale, oy * dirY * scale);
      ctx.rotate(dirX * dirY > 0 ? angle : -angle);
      const grad = ctx.createLinearGradient(0, 0, len * dirX * scale, 0);
      grad.addColorStop(0, '#facc15');
      grad.addColorStop(0.65, '#eab308');
      grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -thick * 0.55 * scale);
      ctx.lineTo(len * dirX * scale, -thick * 0.1 * scale);
      ctx.lineTo(len * dirX * 0.92 * scale, thick * 0.25 * scale);
      ctx.lineTo(len * dirX * 0.6 * scale, thick * 0.45 * scale);
      ctx.lineTo(0, thick * 0.55 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };

  // --- RED 77th ANNIVERSARY POLO (image_0badeac9.png) ---
  const drawPolo77RedFront = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#a8121a');
    bg.addColorStop(0.55, '#8f0d14');
    bg.addColorStop(1, '#70080e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(255, 190, 90, 0.06)');

    // Top-left (viewer left / wearer right shoulder) diagonal gold brush splash
    drawGoldSplashCluster(ctx, -18, 8, 1, 1, 1.05);
    // Bottom-right diagonal gold brush splash
    drawGoldSplashCluster(ctx, w + 18, h - 10, -1, -1, 0.95);

    // Subtle vertical outlined "NRA" on lower viewer-left front
    ctx.save();
    ctx.translate(w * 0.21, h * 0.72);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '900 104px system-ui, "Noto Sans Thai", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.strokeText('NRA', 0, 0);
    ctx.restore();

    // Yellow polo collar V-placket opening & gold buttons
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(w * 0.34, 0);
    ctx.lineTo(w * 0.66, 0);
    ctx.lineTo(w * 0.56, h * 0.14);
    ctx.lineTo(w * 0.5, h * 0.22);
    ctx.lineTo(w * 0.44, h * 0.14);
    ctx.closePath();
    ctx.fill();

    // Dark inner neckline V
    ctx.fillStyle = '#450a0a';
    ctx.beginPath();
    ctx.moveTo(w * 0.41, 0);
    ctx.lineTo(w * 0.59, 0);
    ctx.lineTo(w * 0.5, h * 0.11);
    ctx.closePath();
    ctx.fill();

    // Placket slit & buttons
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(w * 0.47, h * 0.1, w * 0.06, h * 0.12);
    for (const by of [h * 0.135, h * 0.185]) {
      ctx.beginPath();
      ctx.arc(w * 0.5, by, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fef9c3';
      ctx.fill();
    }

    // Official Nangrong School crest on wearer's left chest (viewer right)
    drawCrestAt(ctx, w * 0.72, h * 0.31, 96);
  };

  const drawPolo77RedBack = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#a8121a');
    bg.addColorStop(0.55, '#8f0d14');
    bg.addColorStop(1, '#70080e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(255, 190, 90, 0.06)');

    // Lower-left gold splash accent on back (matching back photo)
    drawGoldSplashCluster(ctx, -18, h - 10, 1, -1, 0.85);

    // Top yellow collar band & 3 vertical neck stripes (gold / white / gold-red)
    ctx.fillStyle = '#facc15';
    ctx.fillRect(w * 0.34, 0, w * 0.32, h * 0.04);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(w * 0.455, h * 0.04, w * 0.02, h * 0.11);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(w * 0.49, h * 0.04, w * 0.02, h * 0.11);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(w * 0.525, h * 0.04, w * 0.02, h * 0.11);

    // "สมศักดิ์ศรี สง่างาม"
    ctx.save();
    ctx.fillStyle = '#fef9c3';
    ctx.font = 'italic 700 40px "Noto Sans Thai", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('สมศักดิ์ศรี สง่างาม', w / 2, h * 0.25);

    // Big bold stylized "77" with warm gold-orange graphic fill
    ctx.font = 'italic 900 186px system-ui, "Noto Sans Thai", sans-serif';
    const numGrad = ctx.createLinearGradient(w * 0.2, h * 0.32, w * 0.8, h * 0.58);
    numGrad.addColorStop(0, '#ffffff');
    numGrad.addColorStop(0.5, '#fed7aa');
    numGrad.addColorStop(1, '#facc15');
    ctx.fillStyle = numGrad;
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#7f1d1d';
    ctx.strokeText('77', w / 2, h * 0.45);
    ctx.fillText('77', w / 2, h * 0.45);

    // "YEARS"
    ctx.fillStyle = '#facc15';
    ctx.font = '800 34px system-ui, sans-serif';
    ctx.fillText('Y E A R S', w / 2, h * 0.61);

    // "นามนางรอง" + sleek gold swoosh underline
    ctx.fillStyle = '#fef9c3';
    ctx.font = 'italic 700 48px "Noto Sans Thai", system-ui, sans-serif';
    ctx.fillText('นามนางรอง', w / 2, h * 0.72);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.26, h * 0.785);
    ctx.quadraticCurveTo(w * 0.5, h * 0.755, w * 0.74, h * 0.775);
    ctx.stroke();
    ctx.restore();
  };

  const drawPolo77RedSide = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#9c1018');
    bg.addColorStop(1, '#6f090f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(255, 190, 90, 0.05)');
    drawGoldSplashCluster(ctx, w * 0.1, h - 10, 1, -1, 0.55);
  };

  // --- WHITE 77th ANNIVERSARY POLO (image_b6bdf1ad.png) ---
  const drawWhiteGeometric77Lines = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const drawCorner = (flipX: number) => {
      ctx.save();
      ctx.translate(flipX > 0 ? 0 : w, h);
      ctx.scale(flipX, 1);

      // Bold crimson bottom diagonal stripe
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.24);
      ctx.lineTo(w * 0.22, 0);
      ctx.lineTo(w * 0.15, 0);
      ctx.lineTo(0, -h * 0.16);
      ctx.closePath();
      ctx.fill();

      // Gold companion diagonal stripe
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.3);
      ctx.lineTo(w * 0.28, 0);
      ctx.lineTo(w * 0.23, 0);
      ctx.lineTo(0, -h * 0.25);
      ctx.closePath();
      ctx.fill();

      // Crisp thin gold geometric "77" ribbon lines
      ctx.strokeStyle = '#d9a420';
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 4; i++) {
        const off = i * 10;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.36 - off);
        ctx.lineTo(w * 0.35 + off * 0.6, 0);
        ctx.stroke();
      }
      // Subtle stylized angled "7" peak line
      ctx.strokeStyle = 'rgba(217, 164, 32, 0.72)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(w * 0.02, -h * 0.52);
      ctx.lineTo(w * 0.16, -h * 0.44);
      ctx.lineTo(w * 0.04, -h * 0.22);
      ctx.stroke();
      ctx.restore();
    };
    drawCorner(1);
    drawCorner(-1);
  };

  const drawPolo77WhiteFront = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.6, '#f8fafc');
    bg.addColorStop(1, '#eef2f6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(148, 163, 184, 0.14)');

    drawWhiteGeometric77Lines(ctx, w, h);

    // Crimson red polo collar with gold & white thin edge trim
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(w * 0.34, 0);
    ctx.lineTo(w * 0.66, 0);
    ctx.lineTo(w * 0.56, h * 0.14);
    ctx.lineTo(w * 0.5, h * 0.22);
    ctx.lineTo(w * 0.44, h * 0.14);
    ctx.closePath();
    ctx.fill();

    // Gold thin collar edge stripe
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.355, 0);
    ctx.lineTo(w * 0.448, h * 0.13);
    ctx.moveTo(w * 0.645, 0);
    ctx.lineTo(w * 0.552, h * 0.13);
    ctx.stroke();

    // Inner white placket & buttons
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.moveTo(w * 0.42, 0);
    ctx.lineTo(w * 0.58, 0);
    ctx.lineTo(w * 0.5, h * 0.11);
    ctx.closePath();
    ctx.fill();
    for (const by of [h * 0.135, h * 0.185]) {
      ctx.beginPath();
      ctx.arc(w * 0.5, by, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }

    // Official Nangrong School crest on wearer's left chest (viewer right)
    drawCrestAt(ctx, w * 0.72, h * 0.31, 96);
  };

  const drawPolo77WhiteBack = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.6, '#f8fafc');
    bg.addColorStop(1, '#eef2f6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(148, 163, 184, 0.14)');

    drawWhiteGeometric77Lines(ctx, w, h);

    // Top crimson collar band & 3 vertical neck stripes (red / white / gold)
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(w * 0.34, 0, w * 0.32, h * 0.042);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(w * 0.46, h * 0.042, w * 0.022, h * 0.1);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(w * 0.489, h * 0.042, w * 0.022, h * 0.1);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(w * 0.518, h * 0.042, w * 0.022, h * 0.1);

    // "Nangrong / Amnuaywit" crimson script
    ctx.save();
    ctx.fillStyle = '#991b1b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 700 62px Georgia, "Times New Roman", serif';
    ctx.fillText('Nangrong', w / 2, h * 0.27);
    ctx.fillText('Amnuaywit', w / 2, h * 0.38);

    // "77 YEARS"
    ctx.font = '900 44px system-ui, "Noto Sans Thai", sans-serif';
    ctx.fillText('77 YEARS', w / 2, h * 0.5);

    // "MORE THAN A SCHOOL / A FOREVER FAMILY"
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.fillText('MORE THAN A SCHOOL', w / 2, h * 0.58);
    ctx.fillText('A FOREVER FAMILY', w / 2, h * 0.63);
    ctx.restore();
  };

  const drawPolo77WhiteSide = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#eef2f6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    drawFabricDiamondWeave(ctx, w, h, 'rgba(148, 163, 184, 0.12)');
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.8);
    ctx.lineTo(w, h);
    ctx.lineTo(w * 0.72, h);
    ctx.lineTo(0, h * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.73);
    ctx.lineTo(w, h * 0.94);
    ctx.lineTo(w, h * 0.98);
    ctx.lineTo(0, h * 0.79);
    ctx.closePath();
    ctx.fill();
  };

  const polo77RedFrontTex = makeFontAwareCanvasTexture(512, 512, drawPolo77RedFront);
  const polo77RedBackTex = makeFontAwareCanvasTexture(512, 512, drawPolo77RedBack);
  const polo77RedSideTex = regTex(makeCanvasTexture(256, 512, drawPolo77RedSide, maxAniso));

  const polo77WhiteFrontTex = makeFontAwareCanvasTexture(512, 512, drawPolo77WhiteFront);
  const polo77WhiteBackTex = makeFontAwareCanvasTexture(512, 512, drawPolo77WhiteBack);
  const polo77WhiteSideTex = regTex(makeCanvasTexture(256, 512, drawPolo77WhiteSide, maxAniso));

  stampPoloCrests = () => {
    const redCanvas = polo77RedFrontTex.image as HTMLCanvasElement;
    drawPolo77RedFront(redCanvas.getContext('2d')!, 512, 512);
    polo77RedFrontTex.needsUpdate = true;
    const whiteCanvas = polo77WhiteFrontTex.image as HTMLCanvasElement;
    drawPolo77WhiteFront(whiteCanvas.getContext('2d')!, 512, 512);
    polo77WhiteFrontTex.needsUpdate = true;
  };
  if (loadedCrest) stampPoloCrests();

  const polo77RedFabricMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x991118, roughness: 0.68, metalness: 0.02, flatShading: true })
  );
  const polo77RedCollarMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.62, metalness: 0.04, flatShading: true })
  );
  const polo77RedFrontMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77RedFrontTex, roughness: 0.66, metalness: 0.02 })
  );
  const polo77RedBackMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77RedBackTex, roughness: 0.66, metalness: 0.02 })
  );
  const polo77RedSideMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77RedSideTex, roughness: 0.66, metalness: 0.02 })
  );
  const polo77RedBodyMats: THREE.MeshStandardMaterial[] = [
    polo77RedSideMat,
    polo77RedSideMat,
    polo77RedFabricMat,
    polo77RedFabricMat,
    polo77RedFrontMat,
    polo77RedBackMat,
  ];

  const polo77WhiteFabricMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.64, metalness: 0.02, flatShading: true })
  );
  const polo77WhiteCollarMat = regMat(
    new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.62, metalness: 0.03, flatShading: true })
  );
  const polo77WhiteFrontMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77WhiteFrontTex, roughness: 0.62, metalness: 0.02 })
  );
  const polo77WhiteBackMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77WhiteBackTex, roughness: 0.62, metalness: 0.02 })
  );
  const polo77WhiteSideMat = regMat(
    new THREE.MeshStandardMaterial({ map: polo77WhiteSideTex, roughness: 0.62, metalness: 0.02 })
  );
  const polo77WhiteBodyMats: THREE.MeshStandardMaterial[] = [
    polo77WhiteSideMat,
    polo77WhiteSideMat,
    polo77WhiteFabricMat,
    polo77WhiteFabricMat,
    polo77WhiteFrontMat,
    polo77WhiteBackMat,
  ];

  // 77th Anniversary Reunion Center Stage Banner ("77 ปี โรงเรียนนางรอง-อำนวยวิทย์")
  const reunion77SignTex = makeFontAwareCanvasTexture(1024, 256, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#4c0519');
    bg.addColorStop(0.28, '#9f1239');
    bg.addColorStop(0.5, '#be123c');
    bg.addColorStop(0.72, '#9f1239');
    bg.addColorStop(1, '#4c0519');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial spotlight glow behind text
    const spot = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, w * 0.46);
    spot.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
    spot.addColorStop(0.6, 'rgba(244, 63, 94, 0.14)');
    spot.addColorStop(1, 'rgba(76, 5, 25, 0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);

    // Festive bokeh lights on left and right
    const bokehSpots: [number, number, number, string][] = [
      [78, 56, 18, 'rgba(253, 224, 71, 0.28)'],
      [120, 196, 22, 'rgba(251, 146, 60, 0.24)'],
      [w - 78, 56, 18, 'rgba(253, 224, 71, 0.28)'],
      [w - 120, 196, 22, 'rgba(251, 146, 60, 0.24)'],
      [152, 92, 10, 'rgba(255, 255, 255, 0.35)'],
      [w - 152, 92, 10, 'rgba(255, 255, 255, 0.35)'],
    ];
    for (const [bx, by, br, col] of bokehSpots) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ornate double gold frame
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Decorative corner diamonds
    for (const [cx, cy] of [
      [34, 34],
      [w - 34, 34],
      [34, h - 34],
      [w - 34, h - 34],
    ]) {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx + 10, cy);
      ctx.lineTo(cx, cy + 10);
      ctx.lineTo(cx - 10, cy);
      ctx.closePath();
      ctx.fill();
    }

    // Main title
    drawPixelCenteredText(
      ctx,
      w,
      h,
      '77 ปี โรงเรียนนางรอง-อำนวยวิทย์',
      w / 2,
      138,
      '700 58px "Noto Sans Thai", sans-serif',
      '#fef9c3',
      48
    );

    // Gold divider bar
    const divGrad = ctx.createLinearGradient(w * 0.2, 0, w * 0.8, 0);
    divGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
    divGrad.addColorStop(0.5, '#fbbf24');
    divGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(w * 0.2, 158, w * 0.6, 3);

    // Subtitle
    drawPixelCenteredText(
      ctx,
      w,
      h,
      'คืนสู่เหย้าศิษย์เก่า โรงเรียนนางรอง',
      w / 2,
      208,
      '700 28px "Noto Sans Thai", sans-serif',
      '#fde68a',
      64
    );
  });

  // 2048x2048 16x16 Texture Atlas for Banquet Table Numbers 1..220
  const banquetNumberAtlasTex = makeFontAwareCanvasTexture(2048, 2048, (ctx, w, h) => {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, h);

    const cellSize = 128;
    for (let num = 1; num <= 220; num++) {
      const idx = num - 1;
      const col = idx % 16;
      const row = Math.floor(idx / 16);
      const x = col * cellSize;
      const y = row * cellSize;

      // Crimson red card background with gold border
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(x + 4, y + 4, cellSize - 8, cellSize - 8);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 5;
      ctx.strokeRect(x + 7, y + 7, cellSize - 14, cellSize - 14);

      // Gold header strip for "โต๊ะ"
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(x + 10, y + 10, cellSize - 20, 28);

      ctx.save();
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 20px "Noto Sans Thai", sans-serif';
      ctx.fillText('โต๊ะ', x + cellSize / 2, y + 25);

      ctx.fillStyle = '#ffffff';
      const numFontSize = num >= 100 ? 44 : 54;
      ctx.font = `700 ${numFontSize}px "Plus Jakarta Sans", "Noto Sans Thai", sans-serif`;
      ctx.fillText(String(num), x + cellSize / 2, y + 80);
      ctx.restore();
    }
  });

  const banquetNumberAtlasMat = regMat(
    new THREE.MeshStandardMaterial({
      map: banquetNumberAtlasTex,
      emissive: 0xffffff,
      emissiveMap: banquetNumberAtlasTex,
      emissiveIntensity: 0.36,
      roughness: 0.42,
      metalness: 0.08,
    })
  );
  banquetNumberAtlasMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aAtlasOffset;')
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        #ifdef USE_MAP
          vMapUv = vMapUv * (1.0 / 16.0) + aAtlasOffset;
        #endif
        #ifdef USE_EMISSIVEMAP
          vEmissiveMapUv = vEmissiveMapUv * (1.0 / 16.0) + aAtlasOffset;
        #endif`
      );
  };
  banquetNumberAtlasMat.customProgramCacheKey = () => 'banquet-atlas-16x16';

  // Redraw sign textures once web fonts (Noto Sans Thai / Plus Jakarta Sans) finish loading on mobile
  if (typeof document !== 'undefined' && document.fonts) {
    Promise.allSettled([
      document.fonts.load('700 54px "Noto Sans Thai"'),
      document.fonts.load('700 52px "Noto Sans Thai"'),
      document.fonts.load('600 24px "Plus Jakarta Sans"'),
      document.fonts.load('600 22px "Plus Jakarta Sans"'),
      document.fonts.ready,
    ]).then(() => {
      if (isDisposed) return;
      for (const redraw of fontRedrawTasks) {
        redraw();
      }
    });
  }

  return {
    grassCampus: std({ color: 0x7fd163, roughness: 0.92, metalness: 0.0 }),
    grassOuter: std({ color: 0x97d678, roughness: 0.95, metalness: 0.0 }),
    pavement: std({ color: 0xddd7cb, roughness: 0.88, metalness: 0.0 }),
    plazaTile: std({ color: 0xeae5db, roughness: 0.82, metalness: 0.0 }),
    road: std({ color: 0x333b48, roughness: 0.86, metalness: 0.02 }),
    curbRedWhite: std({ map: curbTex, roughness: 0.75, metalness: 0.0 }),
    water: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.18,
        metalness: 0.12,
        flatShading: true,
      })
    ),

    wallCream: std({ color: 0xfdf3e3, roughness: 0.78, metalness: 0.02 }),
    wallPeachBrick: std({ color: 0xf5c9a9, roughness: 0.76, metalness: 0.02 }),
    wallDarkBrick: std({ color: 0xa63f2e, roughness: 0.8, metalness: 0.03 }),
    wallLightBlue: std({ color: 0xa5d8f3, roughness: 0.74, metalness: 0.03 }),
    wallWoodDark: std({ color: 0x9c6234, roughness: 0.82, metalness: 0.0 }),
    wallMatteBlack: std({ color: 0x22262f, roughness: 0.85, metalness: 0.08 }),
    wallConcrete: std({ color: 0xb8bec6, roughness: 0.88, metalness: 0.02 }),
    wallWhite: std({ color: 0xf8fafc, roughness: 0.75, metalness: 0.02 }),
    wallLavender: std({ color: 0xe6dff0, roughness: 0.76, metalness: 0.02 }),
    wallKhmerBrick: std({ color: 0xc2543d, roughness: 0.82, metalness: 0.03 }),

    roofOrangeTile: std({ color: 0xe06d44, roughness: 0.62, metalness: 0.06 }),
    roofMaroon: std({ color: 0x8f2d3e, roughness: 0.6, metalness: 0.06 }),
    roofSilverMetal: std({ color: 0xd1d9e4, roughness: 0.32, metalness: 0.52 }),
    roofBlueMetal: std({ color: 0x1d4ed8, roughness: 0.36, metalness: 0.25 }),
    roofLightBlueAwning: std({ color: 0x60a5fa, roughness: 0.42, metalness: 0.18 }),
    roofDarkGrey: std({ color: 0x525866, roughness: 0.68, metalness: 0.12 }),
    roofTeal: std({ color: 0x14b8a6, roughness: 0.45, metalness: 0.2 }),
    roofRedSala: std({ color: 0xb91c1c, roughness: 0.52, metalness: 0.08 }),
    roofMatteBlack: std({ color: 0x181b20, roughness: 0.72, metalness: 0.15 }),

    windowGlass: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.18,
        roughness: 0.15,
        metalness: 0.35,
      })
    ),
    goldTrim: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        roughness: 0.22,
        metalness: 0.78,
        flatShading: true,
      })
    ),
    steelBlue: std({ color: 0x2563eb, roughness: 0.38, metalness: 0.55 }),
    steelSilver: std({ color: 0x94a3b8, roughness: 0.3, metalness: 0.65 }),
    heartRed: std({ color: 0xe11d48, roughness: 0.32, metalness: 0.08 }),
    safetyOrange: std({ color: 0xf97316, roughness: 0.55, metalness: 0.05 }),
    soilBrown: std({ color: 0x7c5338, roughness: 0.94, metalness: 0.0 }),
    rockGrey: std({ color: 0x6b7280, roughness: 0.9, metalness: 0.04 }),
    waterfallStream: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.22,
        roughness: 0.12,
        metalness: 0.1,
        transparent: true,
        opacity: 0.88,
        flatShading: true,
      })
    ),
    waterfallFoam: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0xbae6fd,
        emissiveIntensity: 0.28,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    foliageDark: std({ color: 0x3f8f3b, roughness: 0.88, metalness: 0.0 }),
    foliageLight: std({ color: 0x68c14b, roughness: 0.86, metalness: 0.0 }),
    trunkWood: std({ color: 0x785032, roughness: 0.92, metalness: 0.0 }),

    footballPitchMat: std({ map: footballTex, roughness: 0.88, metalness: 0.0 }),
    basketballCourtMat: std({ map: basketTex, roughness: 0.6, metalness: 0.05 }),
    volleyballCourtMat: std({ map: volleyTex, roughness: 0.6, metalness: 0.05 }),
    schoolSignMat: std({ map: schoolSignTex, roughness: 0.45, metalness: 0.2 }),
    dome2FasciaMat: std({ map: dome2Tex, roughness: 0.45, metalness: 0.15 }),
    bldg5SignMat: std({ map: bldg5Tex, roughness: 0.7, metalness: 0.05 }),
    cafeSignMat: std({ map: cafeTex, roughness: 0.55, metalness: 0.1 }),
    thaiFlagMat: regMat(
      new THREE.MeshStandardMaterial({
        map: flagTex,
        side: THREE.DoubleSide,
        roughness: 0.7,
      })
    ),
    infirmaryCrossMat: std({ map: infirmaryTex, roughness: 0.5 }),
    concreteRoadMat: std({ map: concreteRoadTex, roughness: 0.88, metalness: 0.02 }),
    bldg5WaterfallMat: std({ map: bldg5WaterfallTex, roughness: 0.65, metalness: 0.05 }),
    prSignMat: std({ map: prSignTex, roughness: 0.5, metalness: 0.1 }),
    schoolLogoBadgeMat: regMat(
      new THREE.MeshStandardMaterial({
        map: schoolLogoBadgeTex,
        transparent: true,
        alphaTest: 0.15,
        side: THREE.DoubleSide,
        roughness: 0.45,
        metalness: 0.15,
      })
    ),
    gate2SignMat: std({ map: gate2SignTex, roughness: 0.45, metalness: 0.15 }),
    tvScreenMat: regMat(
      new THREE.MeshStandardMaterial({
        map: tvScreenTex,
        emissive: 0x0ea5e9,
        emissiveMap: tvScreenTex,
        emissiveIntensity: 0.35,
        roughness: 0.25,
      })
    ),
    flowerRed: std({ color: 0xf43f5e, roughness: 0.7 }),
    flowerYellow: std({ color: 0xfacc15, roughness: 0.7 }),
    flowerPink: std({ color: 0xf472b6, roughness: 0.7 }),
    runningTrackMat: std({ color: 0xd9534f, roughness: 0.85, metalness: 0.02 }),
    cyclingTrackMat: std({ color: 0x0d9488, roughness: 0.82, metalness: 0.03 }),
    soccerBallMat: std({ map: soccerBallTex, roughness: 0.45, metalness: 0.05 }),
    basketballMat: std({ map: basketballTex, roughness: 0.55, metalness: 0.02 }),
    volleyballMat: std({ map: volleyballTex, roughness: 0.45, metalness: 0.05 }),
    lgbtRestroomSignMat: std({ map: lgbtRestroomSignTex, roughness: 0.48, metalness: 0.08 }),
    shopsSignMat: std({ map: shopsSignTex, roughness: 0.45, metalness: 0.08 }),
    chineseHouseSignMat: std({ map: chineseHouseSignTex, roughness: 0.45, metalness: 0.12 }),
    teacherHouseSignMat: std({ map: teacherHouseSignTex, roughness: 0.48, metalness: 0.08 }),
    sundewCafeSignMat: std({ map: sundewCafeSignTex, roughness: 0.45, metalness: 0.1 }),
    sportsDayBannerMat: std({ map: sportsDayBannerTex, roughness: 0.45, metalness: 0.12 }),
    bldg6ParkingSignMat: std({ map: bldg6ParkingSignTex, roughness: 0.4, metalness: 0.15 }),
    ganaengRoundSignMat: std({ map: ganaengRoundSignTex, roughness: 0.4, metalness: 0.1 }),
    parentAssocSignMat: std({ map: parentAssocSignTex, roughness: 0.42, metalness: 0.12 }),
    tableTennisSignMat: std({ map: tableTennisSignTex, roughness: 0.4, metalness: 0.12 }),
    thaiMusicSignMat: std({ map: thaiMusicSignTex, roughness: 0.45, metalness: 0.15 }),
    schoolBankSignMat: std({ map: schoolBankSignTex, roughness: 0.42, metalness: 0.08 }),
    astronomyWallMat: regMat(
      new THREE.MeshStandardMaterial({
        map: astronomyWallTex,
        emissive: 0x1e1b4b,
        emissiveMap: astronomyWallTex,
        emissiveIntensity: 0.45,
        roughness: 0.4,
      })
    ),
    dharmaWallMat: std({ map: dharmaWallTex, roughness: 0.5 }),
    ancientSiteWallMat: std({ map: ancientSiteWallTex, roughness: 0.55 }),
    cafeMenuTvMat: regMat(
      new THREE.MeshStandardMaterial({
        map: cafeMenuTvTex,
        emissive: 0xd97706,
        emissiveMap: cafeMenuTvTex,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      })
    ),
    pcMonitorMat: regMat(
      new THREE.MeshStandardMaterial({
        map: pcMonitorTex,
        emissive: 0x38bdf8,
        emissiveMap: pcMonitorTex,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      })
    ),
    chalkboardMat: std({ map: chalkboardTex, roughness: 0.72 }),
    mirrorGlassMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.06,
        metalness: 0.92,
      })
    ),
    pinkBankMat: std({ color: 0xec4899, roughness: 0.45, metalness: 0.05 }),
    thaiPatternMat: std({ map: thaiPatternTex, roughness: 0.48, metalness: 0.25 }),
    clearGalleryGlass: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.24,
        roughness: 0.12,
        metalness: 0.25,
        depthWrite: false,
      })
    ),
    blackGlossyGlass: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x090d16,
        transparent: true,
        opacity: 0.34,
        roughness: 0.05,
        metalness: 0.82,
        depthWrite: false,
      })
    ),
    buildingShowcaseGlass: (() => {
      const closedBlindTex = regTex(
        makeCanvasTexture(
          256,
          256,
          (ctx, w, h) => {
            // Warm interior-lit closed blinds / frosted curtains gradient (Night)
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, '#fffbeb');
            grad.addColorStop(0.32, '#fef08a');
            grad.addColorStop(0.78, '#fcd34d');
            grad.addColorStop(1, '#f59e0b');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = 'rgba(146, 64, 14, 0.16)';
            for (let y = 8; y < h; y += 14) {
              ctx.fillRect(0, y, w, 3);
            }

            for (const lx of [w * 0.25, w * 0.75]) {
              const glow = ctx.createRadialGradient(lx, h * 0.22, 6, lx, h * 0.28, w * 0.34);
              glow.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
              glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
              ctx.fillStyle = glow;
              ctx.fillRect(0, 0, w, h);
            }

            ctx.fillStyle = 'rgba(120, 53, 15, 0.2)';
            ctx.fillRect(w * 0.5 - 2, 0, 4, h);
          },
          maxAniso
        )
      );
      closedBlindTex.wrapS = THREE.RepeatWrapping;
      closedBlindTex.repeat.set(4, 1);

      const closedUnlitBlindTex = regTex(
        makeCanvasTexture(
          256,
          256,
          (ctx, w, h) => {
            // Closed dusk/unlit window blinds (Evening: lights OFF inside Buildings 1-6)
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, '#64748b');
            grad.addColorStop(0.5, '#475569');
            grad.addColorStop(1, '#334155');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
            for (let y = 8; y < h; y += 14) {
              ctx.fillRect(0, y, w, 3);
            }

            ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
            ctx.fillRect(w * 0.5 - 2, 0, 4, h);
          },
          maxAniso
        )
      );
      closedUnlitBlindTex.wrapS = THREE.RepeatWrapping;
      closedUnlitBlindTex.repeat.set(4, 1);

      const mat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.24,
          roughness: 0.14,
          metalness: 0.22,
          depthWrite: false,
        })
      );
      mat.userData.closedBlindTex = closedBlindTex;
      mat.userData.closedUnlitBlindTex = closedUnlitBlindTex;
      return mat;
    })(),
    bldg5ShowcaseGlass: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.24,
        roughness: 0.14,
        metalness: 0.22,
        depthWrite: false,
      })
    ),
    schoolBuildingLightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        emissive: 0xfef08a,
        emissiveIntensity: 0.08,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    bldg5LightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        emissive: 0xfef08a,
        emissiveIntensity: 0.08,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    schoolBuildingWindowMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x264b70,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.15,
        roughness: 0.28,
        metalness: 0.35,
        flatShading: true,
      })
    ),
    building7WindowMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.14,
        roughness: 0.15,
        metalness: 0.35,
      })
    ),
    building7LightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfffbeb,
        emissive: 0xfef08a,
        emissiveIntensity: 0.06,
        roughness: 0.2,
        flatShading: true,
      })
    ),
    nightOffWindowMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.14,
        roughness: 0.15,
        metalness: 0.35,
      })
    ),
    nightOffLightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfffbeb,
        emissive: 0xfef08a,
        emissiveIntensity: 0.06,
        roughness: 0.2,
        flatShading: true,
      })
    ),
    nightOffWarmMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xffedd5,
        emissive: 0xfb923c,
        emissiveIntensity: 0.08,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    nightOffTvMat: regMat(
      new THREE.MeshStandardMaterial({
        map: tvScreenTex,
        emissive: 0x0ea5e9,
        emissiveMap: tvScreenTex,
        emissiveIntensity: 0.3,
        roughness: 0.25,
      })
    ),
    nightOffPcMat: regMat(
      new THREE.MeshStandardMaterial({
        map: pcMonitorTex,
        emissive: 0x38bdf8,
        emissiveMap: pcMonitorTex,
        emissiveIntensity: 0.35,
        roughness: 0.25,
      })
    ),
    setShowcaseWindowsMode: function (mode: 'day' | 'evening' | 'night') {
      const m = this.buildingShowcaseGlass;
      const m5 = this.bldg5ShowcaseGlass;
      const blindTex = m.userData.closedBlindTex as THREE.CanvasTexture;
      const unlitBlindTex = m.userData.closedUnlitBlindTex as THREE.CanvasTexture;
      const lMat = this.schoolBuildingLightMat;
      const l5Mat = this.bldg5LightMat;
      const wMat = this.schoolBuildingWindowMat;
      const b7Win = this.building7WindowMat;
      const b7Light = this.building7LightMat;
      const noWin = this.nightOffWindowMat;
      const noLight = this.nightOffLightMat;
      const noWarm = this.nightOffWarmMat;
      const noTv = this.nightOffTvMat;
      const noPc = this.nightOffPcMat;

      const applyPair = (
        glass: THREE.MeshStandardMaterial,
        light: THREE.MeshStandardMaterial,
        litInNight: boolean
      ) => {
        if (mode === 'day') {
          glass.map = null;
          glass.emissiveMap = null;
          glass.color.setHex(0xbae6fd);
          glass.emissive.setHex(0x000000);
          glass.emissiveIntensity = 0;
          glass.transparent = true;
          glass.opacity = 0.24;
          glass.roughness = 0.12;
          glass.metalness = 0.25;
          glass.depthWrite = false;

          light.color.setHex(0xe2e8f0);
          light.emissive.setHex(0xfef08a);
          light.emissiveIntensity = 0.08;
        } else if (mode === 'evening') {
          glass.map = blindTex;
          glass.emissiveMap = blindTex;
          glass.color.setHex(0xfde68a);
          glass.emissive.setHex(0xfde047);
          glass.emissiveIntensity = 0.44;
          glass.transparent = false;
          glass.opacity = 1.0;
          glass.roughness = 0.6;
          glass.metalness = 0.05;
          glass.depthWrite = true;

          light.color.setHex(0xfffbeb);
          light.emissive.setHex(0xfef08a);
          light.emissiveIntensity = 0.84;
        } else if (litInNight) {
          glass.map = blindTex;
          glass.emissiveMap = blindTex;
          glass.color.setHex(0xfef9c3);
          glass.emissive.setHex(0xfde047);
          glass.emissiveIntensity = 1.48;
          glass.transparent = false;
          glass.opacity = 1.0;
          glass.roughness = 0.55;
          glass.metalness = 0.04;
          glass.depthWrite = true;

          light.color.setHex(0xfffbeb);
          light.emissive.setHex(0xfef08a);
          light.emissiveIntensity = 2.8;
        } else {
          // Night mode lights OFF (Buildings 1, 2, 3, 4, 6)
          glass.map = unlitBlindTex;
          glass.emissiveMap = null;
          glass.color.setHex(0x475569);
          glass.emissive.setHex(0x000000);
          glass.emissiveIntensity = 0;
          glass.transparent = false;
          glass.opacity = 1.0;
          glass.roughness = 0.72;
          glass.metalness = 0.04;
          glass.depthWrite = true;

          light.color.setHex(0x334155);
          light.emissive.setHex(0x000000);
          light.emissiveIntensity = 0;
        }
        glass.needsUpdate = true;
        light.needsUpdate = true;
      };

      applyPair(m, lMat, false);
      applyPair(m5, l5Mat, false);

      if (mode === 'day') {
        wMat.color.setHex(0x264b70);
        wMat.emissive.setHex(0x1e3a8a);
        wMat.emissiveIntensity = 0.14;

        for (const winM of [b7Win, noWin]) {
          winM.color.setHex(0x3b82f6);
          winM.emissive.setHex(0x1e3a8a);
          winM.emissiveIntensity = 0.14;
        }
        for (const lightM of [b7Light, noLight]) {
          lightM.color.setHex(0xfffbeb);
          lightM.emissive.setHex(0xfef08a);
          lightM.emissiveIntensity = 0.06;
        }
        noWarm.color.setHex(0xffedd5);
        noWarm.emissive.setHex(0xfb923c);
        noWarm.emissiveIntensity = 0.08;
        noTv.color.setHex(0xffffff);
        noTv.emissiveIntensity = 0.3;
        noPc.color.setHex(0xffffff);
        noPc.emissiveIntensity = 0.35;
      } else if (mode === 'evening') {
        wMat.color.setHex(0xfef08a);
        wMat.emissive.setHex(0xf59e0b);
        wMat.emissiveIntensity = 0.45;

        for (const winM of [b7Win, noWin]) {
          winM.color.setHex(0x3b82f6);
          winM.emissive.setHex(0xf59e0b);
          winM.emissiveIntensity = 0.65;
        }
        for (const lightM of [b7Light, noLight]) {
          lightM.color.setHex(0xfffbeb);
          lightM.emissive.setHex(0xfef08a);
          lightM.emissiveIntensity = 1.2;
        }
        noWarm.color.setHex(0xffedd5);
        noWarm.emissive.setHex(0xfb923c);
        noWarm.emissiveIntensity = 1.1;
        noTv.color.setHex(0xffffff);
        noTv.emissiveIntensity = 0.55;
        noPc.color.setHex(0xffffff);
        noPc.emissiveIntensity = 0.5;
      } else {
        // Night mode lights OFF for Building 5 lobby, Building 7, and all requested dark buildings/rooms
        wMat.color.setHex(0x1e293b);
        wMat.emissive.setHex(0x000000);
        wMat.emissiveIntensity = 0;

        for (const winM of [b7Win, noWin]) {
          winM.color.setHex(0x1e293b);
          winM.emissive.setHex(0x000000);
          winM.emissiveIntensity = 0;
        }
        for (const lightM of [b7Light, noLight]) {
          lightM.color.setHex(0x334155);
          lightM.emissive.setHex(0x000000);
          lightM.emissiveIntensity = 0;
        }
        noWarm.color.setHex(0x475569);
        noWarm.emissive.setHex(0x000000);
        noWarm.emissiveIntensity = 0;
        noTv.color.setHex(0x1e293b);
        noTv.emissiveIntensity = 0;
        noPc.color.setHex(0x1e293b);
        noPc.emissiveIntensity = 0;
      }
      wMat.needsUpdate = true;
      b7Win.needsUpdate = true;
      b7Light.needsUpdate = true;
      noWin.needsUpdate = true;
      noLight.needsUpdate = true;
      noWarm.needsUpdate = true;
      noTv.needsUpdate = true;
      noPc.needsUpdate = true;
    },
    lampGlowMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.12,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    buildingLightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfffbeb,
        emissive: 0xfef08a,
        emissiveIntensity: 0.08,
        roughness: 0.2,
        flatShading: true,
      })
    ),
    domeLightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.1,
        roughness: 0.18,
        flatShading: true,
      })
    ),
    garageLightMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.1,
        roughness: 0.18,
        flatShading: true,
      })
    ),
    stadiumFloodMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.1,
        roughness: 0.18,
        flatShading: true,
      })
    ),
    cafeGlowMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xffedd5,
        emissive: 0xfb923c,
        emissiveIntensity: 0.1,
        roughness: 0.25,
        flatShading: true,
      })
    ),
    streetLampMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef9c3,
        emissive: 0xfde047,
        emissiveIntensity: 0.12,
        roughness: 0.22,
        flatShading: true,
      })
    ),
    parkLampMat: regMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef9c3,
        emissive: 0xfde047,
        emissiveIntensity: 0.12,
        roughness: 0.22,
        flatShading: true,
      })
    ),
    lampOffMat: std({ color: 0x1e293b, roughness: 0.7, metalness: 0.1 }),
    haloWarmMat: regMat(
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    ),
    haloCoolMat: regMat(
      new THREE.MeshBasicMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    ),
    cloudMat: std({ color: 0xffffff, roughness: 0.9 }),

    vendingWaterMat: regMat(
      new THREE.MeshStandardMaterial({
        map: makeFontAwareCanvasTexture(256, 512, (ctx, w, h) => {
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#0284c7');
          bg.addColorStop(0.28, '#e0f2fe');
          bg.addColorStop(1, '#bae6fd');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = '#0369a1';
          ctx.fillRect(14, 16, w - 28, 62);
          drawPixelCenteredText(ctx, w, 90, 'ตู้กดน้ำดื่ม', w / 2, 56, 'bold 28px "Noto Sans Thai", sans-serif', '#ffffff', 18);

          // Showcase water bottles inside fridge glass
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(22, 92, w - 44, 236);
          ctx.fillStyle = '#0ea5e9';
          ctx.fillRect(28, 98, w - 56, 224);
          for (let row = 0; row < 3; row++) {
            const ry = 114 + row * 72;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(28, ry + 54, w - 56, 6);
            for (let col = 0; col < 4; col++) {
              const bx = 46 + col * 48;
              ctx.fillStyle = '#f8fafc';
              ctx.fillRect(bx, ry + 8, 22, 42);
              ctx.fillStyle = '#38bdf8';
              ctx.fillRect(bx + 2, ry + 20, 18, 16);
              ctx.fillStyle = '#0284c7';
              ctx.fillRect(bx + 5, ry, 12, 8);
            }
          }
          // Dispenser slot + coin panel
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(28, 355, w - 56, 98);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(42, 370, 96, 18);
        }),
        roughness: 0.35,
      })
    ),

    vendingColaMat: regMat(
      new THREE.MeshStandardMaterial({
        map: makeFontAwareCanvasTexture(256, 512, (ctx, w, h) => {
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#dc2626');
          bg.addColorStop(0.55, '#b91c1c');
          bg.addColorStop(1, '#7f1d1d');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Dynamic white wave ribbon
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(12, 95);
          ctx.bezierCurveTo(w * 0.35, 55, w * 0.65, 130, w - 12, 82);
          ctx.stroke();

          drawPixelCenteredText(ctx, w, 90, 'โค้ก · COLA', w / 2, 54, 'bold 30px "Noto Sans Thai", sans-serif', '#ffffff', 16);

          // Red/chilled glass display of red cans & bottles
          ctx.fillStyle = '#18181b';
          ctx.fillRect(22, 118, w - 44, 212);
          ctx.fillStyle = '#27272a';
          ctx.fillRect(28, 124, w - 56, 200);
          for (let row = 0; row < 3; row++) {
            const ry = 138 + row * 64;
            ctx.fillStyle = '#52525b';
            ctx.fillRect(28, ry + 48, w - 56, 5);
            for (let col = 0; col < 4; col++) {
              const cx = 44 + col * 48;
              ctx.fillStyle = row === 2 ? '#16a34a' : '#ef4444';
              ctx.fillRect(cx, ry + 8, 22, 38);
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(cx + 2, ry + 18, 18, 7);
            }
          }
          // Dispense chute & illuminated button
          ctx.fillStyle = '#09090b';
          ctx.fillRect(30, 360, w - 60, 92);
          ctx.fillStyle = '#f87171';
          ctx.fillRect(w - 64, 340, 26, 14);
        }),
        roughness: 0.3,
      })
    ),

    vendingSnackMat: regMat(
      new THREE.MeshStandardMaterial({
        map: makeFontAwareCanvasTexture(256, 512, (ctx, w, h) => {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(14, 16, w - 28, 56);
          drawPixelCenteredText(ctx, w, 80, 'ตู้กดขนม', w / 2, 54, 'bold 28px "Noto Sans Thai", sans-serif', '#0f172a', 16);

          // Glass showcase of colorful snack packs
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(20, 86, w - 82, 265);
          const snackCols = ['#f43f5e', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#fb923c'];
          for (let row = 0; row < 4; row++) {
            const ry = 98 + row * 62;
            ctx.fillStyle = '#475569';
            ctx.fillRect(20, ry + 48, w - 82, 5);
            for (let col = 0; col < 3; col++) {
              const sx = 32 + col * 48;
              ctx.fillStyle = snackCols[(row * 3 + col) % snackCols.length];
              ctx.fillRect(sx, ry + 6, 30, 38);
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(sx + 5, ry + 16, 20, 10);
            }
          }
          // Right keypad
          ctx.fillStyle = '#334155';
          ctx.fillRect(w - 54, 120, 36, 125);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(w - 48, 128, 24, 18);
          // Bottom pickup flap
          ctx.fillStyle = '#020617';
          ctx.fillRect(24, 376, w - 48, 86);
        }),
        roughness: 0.35,
      })
    ),

    ...(() => {
      const mCanvas = document.createElement('canvas');
      mCanvas.width = 512;
      mCanvas.height = 256;
      const mCtx = mCanvas.getContext('2d')!;
      const movieTex = regTex(new THREE.CanvasTexture(mCanvas));
      movieTex.colorSpace = THREE.SRGBColorSpace;
      movieTex.anisotropy = maxAniso;

      const drawMovieFrame = (elapsed: number) => {
        const w = mCanvas.width;
        const h = mCanvas.height;
        const cycle = 21.0;
        const tCycle = ((elapsed % cycle) + cycle) % cycle;
        const sceneIdx = Math.floor(tCycle / 7.0); // 0: Sci-Fi, 1: Ocean Sunset, 2: Thai Festival Fireworks
        const localT = (tCycle % 7.0) / 7.0;

        mCtx.clearRect(0, 0, w, h);

        if (sceneIdx === 0) {
          // Scene 1: Cosmic Space Adventure
          const bg = mCtx.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0, '#070b24');
          bg.addColorStop(0.55, '#1e1b4b');
          bg.addColorStop(1, '#312e81');
          mCtx.fillStyle = bg;
          mCtx.fillRect(0, 0, w, h);

          // Nebula glow
          const neb = mCtx.createRadialGradient(w * 0.72, h * 0.42, 10, w * 0.72, h * 0.42, 150);
          neb.addColorStop(0, 'rgba(236, 72, 153, 0.48)');
          neb.addColorStop(0.5, 'rgba(56, 189, 248, 0.25)');
          neb.addColorStop(1, 'rgba(15, 23, 42, 0)');
          mCtx.fillStyle = neb;
          mCtx.fillRect(0, 0, w, h);

          // Drifting stars
          for (let i = 0; i < 42; i++) {
            const sx = ((i * 73 + elapsed * (32 + (i % 4) * 14)) % (w + 20)) - 10;
            const sy = 26 + ((i * 47) % (h - 52));
            const r = 1 + (i % 3) * 0.7;
            mCtx.fillStyle = i % 5 === 0 ? '#bae6fd' : '#ffffff';
            mCtx.beginPath();
            mCtx.arc(w - sx, sy, r, 0, Math.PI * 2);
            mCtx.fill();
          }

          // Ringed Planet
          const px = w * 0.74 - localT * 36;
          const py = h * 0.46;
          const pGrad = mCtx.createRadialGradient(px - 10, py - 10, 4, px, py, 34);
          pGrad.addColorStop(0, '#fef08a');
          pGrad.addColorStop(0.55, '#f59e0b');
          pGrad.addColorStop(1, '#9a3412');
          mCtx.fillStyle = pGrad;
          mCtx.beginPath();
          mCtx.arc(px, py, 32, 0, Math.PI * 2);
          mCtx.fill();

          mCtx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
          mCtx.lineWidth = 4;
          mCtx.beginPath();
          mCtx.ellipse(px, py, 56, 13, -0.28, 0, Math.PI * 2);
          mCtx.stroke();

          // Hero Spaceship banking across screen
          const shipX = -40 + localT * (w + 100);
          const shipY = h * 0.56 + Math.sin(elapsed * 3.1) * 18;
          // Thruster trail
          const trailGrad = mCtx.createLinearGradient(shipX - 90, shipY, shipX, shipY);
          trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          trailGrad.addColorStop(1, 'rgba(56, 189, 248, 0.95)');
          mCtx.strokeStyle = trailGrad;
          mCtx.lineWidth = 6;
          mCtx.beginPath();
          mCtx.moveTo(shipX - 95, shipY);
          mCtx.lineTo(shipX - 10, shipY);
          mCtx.stroke();

          mCtx.fillStyle = '#f8fafc';
          mCtx.beginPath();
          mCtx.moveTo(shipX + 26, shipY);
          mCtx.lineTo(shipX - 18, shipY - 12);
          mCtx.lineTo(shipX - 10, shipY);
          mCtx.lineTo(shipX - 18, shipY + 12);
          mCtx.closePath();
          mCtx.fill();
          mCtx.fillStyle = '#38bdf8';
          mCtx.beginPath();
          mCtx.ellipse(shipX + 2, shipY, 9, 4, 0, 0, Math.PI * 2);
          mCtx.fill();
        } else if (sceneIdx === 1) {
          // Scene 2: Golden Ocean Sunset Adventure
          const sky = mCtx.createLinearGradient(0, 0, 0, h * 0.68);
          sky.addColorStop(0, '#4c1d95');
          sky.addColorStop(0.45, '#e11d48');
          sky.addColorStop(0.85, '#f97316');
          sky.addColorStop(1, '#fde047');
          mCtx.fillStyle = sky;
          mCtx.fillRect(0, 0, w, h * 0.68);

          // Glowing Setting Sun
          const sunX = w * 0.5;
          const sunY = h * 0.58 + Math.sin(localT * Math.PI) * -10;
          const sunGlow = mCtx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 72);
          sunGlow.addColorStop(0, '#fffbeb');
          sunGlow.addColorStop(0.45, '#fde047');
          sunGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
          mCtx.fillStyle = sunGlow;
          mCtx.beginPath();
          mCtx.arc(sunX, sunY, 72, 0, Math.PI * 2);
          mCtx.fill();

          // Ocean Waves
          const sea = mCtx.createLinearGradient(0, h * 0.6, 0, h);
          sea.addColorStop(0, '#0284c7');
          sea.addColorStop(1, '#082f49');
          mCtx.fillStyle = sea;
          mCtx.fillRect(0, h * 0.6, w, h * 0.4);

          for (let row = 0; row < 4; row++) {
            const wy = h * 0.64 + row * 18;
            mCtx.strokeStyle = row % 2 === 0 ? 'rgba(253, 224, 71, 0.55)' : 'rgba(125, 211, 252, 0.45)';
            mCtx.lineWidth = 3;
            mCtx.beginPath();
            for (let x = 0; x <= w; x += 16) {
              const yOff = Math.sin(x * 0.04 + elapsed * (2.6 + row * 0.4) + row) * 4;
              if (x === 0) mCtx.moveTo(x, wy + yOff);
              else mCtx.lineTo(x, wy + yOff);
            }
            mCtx.stroke();
          }

          // Gliding Adventure Ship
          const boatX = w * 0.15 + localT * w * 0.7;
          const boatY = h * 0.66 + Math.sin(elapsed * 3.0) * 3;
          mCtx.fillStyle = '#0f172a';
          mCtx.beginPath();
          mCtx.moveTo(boatX - 28, boatY);
          mCtx.lineTo(boatX + 30, boatY);
          mCtx.lineTo(boatX + 20, boatY + 13);
          mCtx.lineTo(boatX - 20, boatY + 13);
          mCtx.closePath();
          mCtx.fill();
          mCtx.fillStyle = '#fef3c7';
          mCtx.beginPath();
          mCtx.moveTo(boatX - 2, boatY - 2);
          mCtx.lineTo(boatX - 2, boatY - 38);
          mCtx.lineTo(boatX + 24, boatY - 8);
          mCtx.closePath();
          mCtx.fill();
        } else {
          // Scene 3: Royal Festival Fireworks Finale
          const night = mCtx.createLinearGradient(0, 0, 0, h);
          night.addColorStop(0, '#020617');
          night.addColorStop(0.7, '#0f172a');
          night.addColorStop(1, '#1e1b4b');
          mCtx.fillStyle = night;
          mCtx.fillRect(0, 0, w, h);

          // Sweeping stage spotlights
          for (const [sx, hue] of [
            [w * 0.2, 'rgba(56, 189, 248, 0.22)'],
            [w * 0.8, 'rgba(251, 191, 36, 0.22)'],
          ] as [number, string][]) {
            const ang = Math.sin(elapsed * 1.9 + sx) * 0.35;
            mCtx.fillStyle = hue;
            mCtx.beginPath();
            mCtx.moveTo(sx, h);
            mCtx.lineTo(sx + Math.sin(ang) * 200 - 45, 0);
            mCtx.lineTo(sx + Math.sin(ang) * 200 + 45, 0);
            mCtx.closePath();
            mCtx.fill();
          }

          // Animated Fireworks Bursts
          const bursts: [number, number, string, number][] = [
            [w * 0.26, h * 0.34, '#fbbf24', 0],
            [w * 0.54, h * 0.28, '#f43f5e', 0.33],
            [w * 0.78, h * 0.38, '#38bdf8', 0.66],
          ];
          for (const [bx, by, col, off] of bursts) {
            const age = (elapsed * 0.65 + off) % 1;
            const rad = 8 + age * 52;
            mCtx.globalAlpha = Math.max(0, 1 - age * 0.9);
            mCtx.strokeStyle = col;
            mCtx.fillStyle = col;
            for (let k = 0; k < 12; k++) {
              const a = (k / 12) * Math.PI * 2;
              mCtx.lineWidth = 2.5;
              mCtx.beginPath();
              mCtx.moveTo(bx + Math.cos(a) * (rad * 0.45), by + Math.sin(a) * (rad * 0.45));
              mCtx.lineTo(bx + Math.cos(a) * rad, by + Math.sin(a) * rad);
              mCtx.stroke();
              mCtx.beginPath();
              mCtx.arc(bx + Math.cos(a) * rad, by + Math.sin(a) * rad, 2.4, 0, Math.PI * 2);
              mCtx.fill();
            }
            mCtx.globalAlpha = 1;
          }

          // Golden Pavilion Silhouette at horizon
          mCtx.fillStyle = '#090d16';
          mCtx.fillRect(0, h - 54, w, 54);
          mCtx.fillStyle = '#f59e0b';
          mCtx.beginPath();
          mCtx.moveTo(w * 0.5, h - 102);
          mCtx.lineTo(w * 0.5 - 46, h - 54);
          mCtx.lineTo(w * 0.5 + 46, h - 54);
          mCtx.closePath();
          mCtx.fill();
        }

        // Cinema 21:9 letterbox bars & crisp NOW SHOWING tag
        mCtx.fillStyle = '#020617';
        mCtx.fillRect(0, 0, w, 20);
        mCtx.fillRect(0, h - 20, w, 20);

        mCtx.fillStyle = 'rgba(244, 63, 94, 0.92)';
        mCtx.fillRect(14, 4, 86, 12);
        mCtx.fillStyle = '#ffffff';
        mCtx.font = 'bold 9px sans-serif';
        mCtx.textAlign = 'center';
        mCtx.textBaseline = 'middle';
        mCtx.fillText('▶ NOW SHOWING', 57, 10);

        mCtx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        mCtx.textAlign = 'right';
        mCtx.font = 'bold 9px sans-serif';
        mCtx.fillText('โรงภาพยนตร์หอประชุมการเวก · LED 4K', w - 12, h - 10);

        // Subtle crossfade at scene boundaries
        const edge = Math.min(localT, 1 - localT);
        if (edge < 0.06) {
          mCtx.fillStyle = `rgba(2, 6, 23, ${((0.06 - edge) / 0.06) * 0.72})`;
          mCtx.fillRect(0, 0, w, h);
        }

        movieTex.needsUpdate = true;
      };

      drawMovieFrame(0);

      const movieScreenMat = regMat(
        new THREE.MeshStandardMaterial({
          map: movieTex,
          emissive: 0xffffff,
          emissiveMap: movieTex,
          emissiveIntensity: 1.75,
          roughness: 0.22,
          metalness: 0.08,
        })
      );

      return {
        movieScreenMat,
        updateMovieScreen: drawMovieFrame,
      };
    })(),

    reunion77SignMat: regMat(
      new THREE.MeshStandardMaterial({
        map: reunion77SignTex,
        emissive: 0xffffff,
        emissiveMap: reunion77SignTex,
        emissiveIntensity: 0.72,
        roughness: 0.35,
        metalness: 0.12,
      })
    ),
    banquetNumberAtlasMat,
    polo77RedBodyMats,
    polo77RedFabricMat,
    polo77RedCollarMat,
    polo77RedFrontTex,
    polo77RedBackTex,
    polo77RedSideTex,
    polo77WhiteBodyMats,
    polo77WhiteFabricMat,
    polo77WhiteCollarMat,
    polo77WhiteFrontTex,
    polo77WhiteBackTex,
    polo77WhiteSideTex,

    getColorMat,
    disposeAll: () => {
      isDisposed = true;
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
