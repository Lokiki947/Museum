import * as THREE from 'three';

/**
 * Generates a tileable subtle ripple bump/normal-like height texture
 * for the exterior dusk reflecting pool.
 */
export function createWaterRippleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const image = ctx.createImageData(size, size);
  const data = image.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      // Seamless periodic sum of soft horizontal wind ripples
      const wave =
        Math.sin(v * 6 + Math.sin(u * 2) * 0.8) * 0.45 +
        Math.sin(v * 11 - u * 3) * 0.25 +
        Math.cos(u * 4 + v * 3) * 0.2 +
        Math.sin(v * 19 + u * 5) * 0.1;
      const val = Math.floor(128 + wave * 58);
      const idx = (y * size + x) * 4;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 3);
  return texture;
}
