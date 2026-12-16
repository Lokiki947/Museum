import * as THREE from 'three';

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ConcreteTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface CarvedPortalFriezeSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Converts a greyscale heightfield canvas into a true tangent-space normal map
 * using a 3x3 Sobel filter (matching realistic architectural PBR stone/masonry relief).
 */
export function buildNormalMapFromHeightCanvas(
  heightCanvas: HTMLCanvasElement,
  strength = 2.2,
): HTMLCanvasElement {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d')!;
  const srcData = srcCtx.getImageData(0, 0, w, h).data;

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = w;
  normalCanvas.height = h;
  const dstCtx = normalCanvas.getContext('2d')!;
  const dstImage = dstCtx.createImageData(w, h);
  const dst = dstImage.data;

  const sample = (x: number, y: number): number => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return srcData[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;

      let nx = -dx;
      let ny = -dy;
      let nz = 1.0;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  dstCtx.putImageData(dstImage, 0, 0);
  return normalCanvas;
}

/**
 * Generates full PBR architectural stone / board-formed concrete textures
 * (albedo + bump + Sobel tangent-space normalMap + roughness variation map).
 */
export function createBoardFormedConcreteTextures(
  baseHex: string,
  options: {
    repeatX?: number;
    repeatY?: number;
    seed?: number;
    paving?: boolean;
    normalStrength?: number;
    roughnessBase?: number;
  } = {},
): ConcreteTextureSet {
  const {
    repeatX = 3,
    repeatY = 2,
    seed = 42,
    paving = false,
    normalStrength = paving ? 2.4 : 2.1,
    roughnessBase = paving ? 0.42 : 0.84,
  } = options;
  const size = 512;
  const rand = mulberry32(seed);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const rBase = Math.round(THREE.MathUtils.clamp(roughnessBase, 0.12, 0.96) * 255);
  rCtx.fillStyle = `rgb(${rBase},${rBase},${rBase})`;
  rCtx.fillRect(0, 0, size, size);

  // Broad mineral mottling & organic stone veining
  for (let i = 0; i < 110; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 28 + rand() * 118;
    const light = rand() > 0.5;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, light ? 'rgba(232,230,224,0.065)' : 'rgba(14,15,22,0.085)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    const bGrad = bCtx.createRadialGradient(x, y, 2, x, y, r);
    bGrad.addColorStop(0, light ? 'rgba(168,168,168,0.11)' : 'rgba(92,92,92,0.11)');
    bGrad.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x - r, y - r, r * 2, r * 2);

    const rShift = light ? Math.max(25, rBase - 28) : Math.min(248, rBase + 26);
    const rGrad = rCtx.createRadialGradient(x, y, 2, x, y, r);
    rGrad.addColorStop(0, `rgba(${rShift},${rShift},${rShift},0.35)`);
    rGrad.addColorStop(1, `rgba(${rBase},${rBase},${rBase},0)`);
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine mineral & honed limestone aggregate
  for (let i = 0; i < 4800; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const alpha = 0.03 + rand() * 0.06;
    const shade = rand() > 0.5 ? 236 : 20;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 4},${alpha})`;
    ctx.fillRect(x, y, 1 + Math.floor(rand() * 2), 1 + Math.floor(rand() * 2));

    const bShade = rand() > 0.5 ? 166 : 94;
    bCtx.fillStyle = `rgba(${bShade},${bShade},${bShade},0.22)`;
    bCtx.fillRect(x, y, 2, 2);
  }

  if (paving) {
    // Large architectural stone slabs (2x2 ashlar grid per tile with beveled recessed joints)
    const step = size / 2;
    ctx.strokeStyle = 'rgba(12,14,22,0.46)';
    ctx.lineWidth = 3;
    bCtx.strokeStyle = 'rgba(18,18,18,0.92)';
    bCtx.lineWidth = 5;
    rCtx.strokeStyle = 'rgb(245,245,245)';
    rCtx.lineWidth = 5;

    for (let pos = 0; pos <= size; pos += step) {
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(pos, 0);
      bCtx.lineTo(pos, size);
      bCtx.stroke();
      bCtx.beginPath();
      bCtx.moveTo(0, pos);
      bCtx.lineTo(size, pos);
      bCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(pos, 0);
      rCtx.lineTo(pos, size);
      rCtx.stroke();
      rCtx.beginPath();
      rCtx.moveTo(0, pos);
      rCtx.lineTo(size, pos);
      rCtx.stroke();
    }
  } else {
    // Board-formed architectural masonry seams + recessed tie-rod dimples + subtle vertical weathering
    const panelH = size / 4;
    for (let row = 0; row < 4; row++) {
      const y = row * panelH;
      ctx.fillStyle = 'rgba(11,13,22,0.24)';
      ctx.fillRect(0, y, size, 2);
      ctx.fillStyle = 'rgba(225,222,216,0.08)';
      ctx.fillRect(0, y + 2, size, 1);

      bCtx.fillStyle = 'rgba(28,28,28,0.85)';
      bCtx.fillRect(0, y, size, 3);
      bCtx.fillStyle = 'rgba(175,175,175,0.4)';
      bCtx.fillRect(0, y + 3, size, 1);

      // Subtle vertical joint offset per course (ashlar stone rhythm)
      const vx = ((row % 2) * (size / 2) + size / 4) % size;
      ctx.fillStyle = 'rgba(11,13,22,0.14)';
      ctx.fillRect(vx, y, 2, panelH);
      bCtx.fillStyle = 'rgba(42,42,42,0.65)';
      bCtx.fillRect(vx, y, 2, panelH);

      // Recessed architectural tie-rod dimples
      for (let col = 0; col < 2; col++) {
        const tx = col * (size / 2) + size / 4;
        const ty = y + panelH * 0.5;
        ctx.fillStyle = 'rgba(10,12,20,0.34)';
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = 'rgba(20,20,20,0.88)';
        bCtx.beginPath();
        bCtx.arc(tx, ty, 3.8, 0, Math.PI * 2);
        bCtx.fill();
      }
    }

    for (let s = 0; s < 14; s++) {
      const sx = rand() * size;
      const sw = 4 + rand() * 14;
      const sh = 60 + rand() * 190;
      const g = ctx.createLinearGradient(sx, 0, sx, sh);
      g.addColorStop(0, 'rgba(12,14,22,0.18)');
      g.addColorStop(1, 'rgba(12,14,22,0)');
      ctx.fillStyle = g;
      ctx.fillRect(sx, 0, sw, sh);
    }
  }

  const normalCanvas = buildNormalMapFromHeightCanvas(bumpCanvas, normalStrength);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeatX, repeatY);
  normalMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = 4;

  return {
    map,
    bumpMap,
    normalMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Carved sandstone & gilded bronze Nigerian/Benin architectural relief texture set
 * (albedo + Sobel normalMap + roughness + metalness) for monumental gallery portals & friezes.
 */
export function createCarvedPortalFriezeTextures(repeatX = 3, repeatY = 1): CarvedPortalFriezeSet {
  const w = 512;
  const h = 256;
  const rand = mulberry32(808);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = w;
  heightCanvas.height = h;
  const hCtx = heightCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;

  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = w;
  metalCanvas.height = h;
  const mCtx = metalCanvas.getContext('2d')!;

  // Warm limestone / travertine ground
  ctx.fillStyle = '#C9B99F';
  ctx.fillRect(0, 0, w, h);

  hCtx.fillStyle = '#787878';
  hCtx.fillRect(0, 0, w, h);

  rCtx.fillStyle = '#D4D4D4';
  rCtx.fillRect(0, 0, w, h);

  mCtx.fillStyle = '#121212';
  mCtx.fillRect(0, 0, w, h);

  // Subtle carved stone grain
  for (let i = 0; i < 2400; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const v = rand() > 0.5 ? 225 : 42;
    ctx.fillStyle = `rgba(${v},${v - 6},${v - 14},0.06)`;
    ctx.fillRect(x, y, 2, 2);
    const hv = rand() > 0.5 ? 148 : 96;
    hCtx.fillStyle = `rgba(${hv},${hv},${hv},0.2)`;
    hCtx.fillRect(x, y, 2, 2);
  }

  // Deep recessed upper & lower frieze borders
  const drawBorderBand = (y: number, bandH: number) => {
    ctx.fillStyle = '#8F703E';
    ctx.fillRect(0, y, w, bandH);
    hCtx.fillStyle = '#ECECEC';
    hCtx.fillRect(0, y, w, bandH);
    rCtx.fillStyle = '#525252';
    rCtx.fillRect(0, y, w, bandH);
    mCtx.fillStyle = '#D8D8D8';
    mCtx.fillRect(0, y, w, bandH);
  };
  drawBorderBand(14, 14);
  drawBorderBand(h - 28, 14);

  // Interlocking Benin-inspired guilloché / chevron bronze relief motif
  const cellW = 64;
  for (let cx = 0; cx < w; cx += cellW) {
    const midX = cx + cellW / 2;
    const midY = h / 2;

    // Carved shadow recess diamond
    ctx.fillStyle = '#5C4F3E';
    hCtx.fillStyle = '#242424';
    ctx.beginPath();
    ctx.moveTo(midX, 44);
    ctx.lineTo(cx + cellW - 6, midY);
    ctx.lineTo(midX, h - 44);
    ctx.lineTo(cx + 6, midY);
    ctx.closePath();
    ctx.fill();

    hCtx.beginPath();
    hCtx.moveTo(midX, 44);
    hCtx.lineTo(cx + cellW - 6, midY);
    hCtx.lineTo(midX, h - 44);
    hCtx.lineTo(cx + 6, midY);
    hCtx.closePath();
    hCtx.fill();

    // Raised gilded bronze inner emblem
    const strokeRelief = (target: CanvasRenderingContext2D, style: string, lw: number) => {
      target.strokeStyle = style;
      target.lineWidth = lw;
      target.beginPath();
      target.moveTo(midX, 56);
      target.lineTo(cx + cellW - 14, midY);
      target.lineTo(midX, h - 56);
      target.lineTo(cx + 14, midY);
      target.closePath();
      target.stroke();

      target.beginPath();
      target.arc(midX, midY, 13, 0, Math.PI * 2);
      target.stroke();
    };

    strokeRelief(ctx, '#C69C53', 5);
    strokeRelief(hCtx, '#F5F5F5', 6);
    strokeRelief(rCtx, '#424242', 6);
    strokeRelief(mCtx, '#E8E8E8', 6);
  }

  const normalCanvas = buildNormalMapFromHeightCanvas(heightCanvas, 3.6);

  const configure = (tex: THREE.CanvasTexture, isSrgb: boolean) => {
    tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    return tex;
  };

  const map = configure(new THREE.CanvasTexture(colorCanvas), true);
  const normalMap = configure(new THREE.CanvasTexture(normalCanvas), false);
  const roughnessMap = configure(new THREE.CanvasTexture(roughCanvas), false);
  const metalnessMap = configure(new THREE.CanvasTexture(metalCanvas), false);

  return {
    map,
    normalMap,
    roughnessMap,
    metalnessMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
      metalnessMap.dispose();
    },
  };
}
