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
  dispose: () => void;
}

/**
 * Generates procedural board-formed architectural concrete textures
 * (albedo + bump) inspired by the dusk brutalist reference photo.
 */
export function createBoardFormedConcreteTextures(
  baseHex: string,
  options: { repeatX?: number; repeatY?: number; seed?: number; paving?: boolean } = {},
): ConcreteTextureSet {
  const { repeatX = 3, repeatY = 2, seed = 42, paving = false } = options;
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

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Broad subtle mineral mottling
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 110;
    const light = rand() > 0.5;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, light ? 'rgba(220,226,245,0.055)' : 'rgba(12,14,24,0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    const bGrad = bCtx.createRadialGradient(x, y, 2, x, y, r);
    bGrad.addColorStop(0, light ? 'rgba(170,170,170,0.08)' : 'rgba(90,90,90,0.08)');
    bGrad.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine aggregate grain
  for (let i = 0; i < 4200; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const alpha = 0.03 + rand() * 0.06;
    const shade = rand() > 0.5 ? 235 : 18;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 8},${alpha})`;
    ctx.fillRect(x, y, 1 + Math.floor(rand() * 2), 1 + Math.floor(rand() * 2));

    const bShade = rand() > 0.5 ? 165 : 95;
    bCtx.fillStyle = `rgba(${bShade},${bShade},${bShade},0.22)`;
    bCtx.fillRect(x, y, 2, 2);
  }

  if (paving) {
    // Large architectural paving slab seams (2x2 grid per tile)
    const step = size / 2;
    ctx.strokeStyle = 'rgba(14,16,28,0.42)';
    ctx.lineWidth = 3;
    bCtx.strokeStyle = 'rgba(25,25,25,0.85)';
    bCtx.lineWidth = 4;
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
    }
  } else {
    // Board-formed architectural concrete seams + recessed tie-rod dimples + subtle vertical rain streaks
    const panelH = size / 4;
    for (let row = 0; row < 4; row++) {
      const y = row * panelH;
      ctx.fillStyle = 'rgba(11,13,24,0.22)';
      ctx.fillRect(0, y, size, 2);
      ctx.fillStyle = 'rgba(210,218,240,0.06)';
      ctx.fillRect(0, y + 2, size, 1);

      bCtx.fillStyle = 'rgba(40,40,40,0.75)';
      bCtx.fillRect(0, y, size, 2);

      // Tie-rod holes
      for (let col = 0; col < 2; col++) {
        const tx = col * (size / 2) + size / 4;
        const ty = y + panelH * 0.5;
        ctx.fillStyle = 'rgba(10,12,22,0.36)';
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = 'rgba(30,30,30,0.8)';
        bCtx.beginPath();
        bCtx.arc(tx, ty, 3.5, 0, Math.PI * 2);
        bCtx.fill();
      }
    }

    // Subtle vertical weathering stains along upper concrete facade (as seen in reference photo)
    for (let s = 0; s < 14; s++) {
      const sx = rand() * size;
      const sw = 4 + rand() * 14;
      const sh = 60 + rand() * 190;
      const g = ctx.createLinearGradient(sx, 0, sx, sh);
      g.addColorStop(0, 'rgba(12,14,24,0.22)');
      g.addColorStop(1, 'rgba(12,14,24,0)');
      ctx.fillStyle = g;
      ctx.fillRect(sx, 0, sw, sh);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}
