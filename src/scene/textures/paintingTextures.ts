import { useEffect, useState } from 'react';
import * as THREE from 'three';
import type { Artwork, ProceduralPreset } from '../../data/artworks';

export interface PaintingTextureBundle {
  map: THREE.Texture;
  bumpMap: THREE.Texture | null;
  dispose: () => void;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paintCanvasGrain(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, alpha = 0.05) {
  const rand = mulberry32(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1;
  for (let y = 0; y < h; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = '#0A0A0E';
  for (let x = 0; x < w; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let i = 0; i < 360; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,240,0.2)' : 'rgba(15,12,18,0.16)';
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 2);
  }
  ctx.restore();
}

/**
 * 1. AINA ONABOLU — Early 20th-Century Naturalistic Portrait
 * Academic oil chiaroscuro, refined tonal modelling, ivory wing collar & tailored suit.
 */
function paintAinaOnabolu(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(101);
  const cx = w * 0.5;

  // Classic warm academic studio oil ground
  const bg = ctx.createRadialGradient(cx * 0.92, h * 0.36, w * 0.06, cx, h * 0.45, w * 0.78);
  bg.addColorStop(0.0, '#785A42');
  bg.addColorStop(0.45, '#463225');
  bg.addColorStop(1.0, '#1C130E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle oil glazing strokes
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(170, 130, 92, 0.08)' : 'rgba(18, 12, 8, 0.1)';
    ctx.fillRect(rand() * w, rand() * h, 30 + rand() * 120, 12 + rand() * 44);
  }

  // Tailored Early 20th-Century Dark Wool Jacket & Shoulders
  ctx.fillStyle = '#15151C';
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h);
  ctx.quadraticCurveTo(w * 0.14, h * 0.68, w * 0.35, h * 0.62);
  ctx.lineTo(w * 0.65, h * 0.62);
  ctx.quadraticCurveTo(w * 0.86, h * 0.68, w * 0.92, h);
  ctx.closePath();
  ctx.fill();

  // Structured lapels catching soft studio light
  ctx.fillStyle = '#222430';
  ctx.beginPath();
  ctx.moveTo(w * 0.36, h * 0.63);
  ctx.lineTo(w * 0.48, h * 0.84);
  ctx.lineTo(w * 0.31, h * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.64, h * 0.63);
  ctx.lineTo(w * 0.52, h * 0.84);
  ctx.lineTo(w * 0.69, h * 0.78);
  ctx.closePath();
  ctx.fill();

  // Crisp starched ivory shirtfront & Edwardian wing collar
  ctx.fillStyle = '#F2ECE0';
  ctx.beginPath();
  ctx.moveTo(w * 0.41, h * 0.61);
  ctx.lineTo(w * 0.59, h * 0.61);
  ctx.lineTo(cx, h * 0.84);
  ctx.closePath();
  ctx.fill();

  // Burgundy-gold silk cravat / tie
  ctx.fillStyle = '#7D2922';
  ctx.beginPath();
  ctx.moveTo(cx - 18, h * 0.65);
  ctx.lineTo(cx + 18, h * 0.65);
  ctx.lineTo(cx + 26, h * 0.81);
  ctx.lineTo(cx, h * 0.86);
  ctx.lineTo(cx - 26, h * 0.81);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#D6A654';
  ctx.beginPath();
  ctx.arc(cx, h * 0.71, 6, 0, Math.PI * 2);
  ctx.fill();

  // Neck in warm modelled umber
  const skin = ctx.createLinearGradient(cx - w * 0.16, h * 0.25, cx + w * 0.16, h * 0.58);
  skin.addColorStop(0.0, '#784830');
  skin.addColorStop(0.45, '#4F2B1B');
  skin.addColorStop(1.0, '#29140C');

  ctx.fillStyle = skin;
  ctx.fillRect(cx - w * 0.085, h * 0.50, w * 0.17, h * 0.13);

  // Naturalistic Head Oval & Rembrandt Lighting
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.39, w * 0.168, h * 0.155, 0, 0, Math.PI * 2);
  ctx.fillStyle = skin;
  ctx.fill();

  // Sculpted closely-cropped hair crown
  ctx.fillStyle = '#191210';
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.285, w * 0.162, h * 0.075, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Soft naturalistic cheekbone & brow light modelling
  const light = ctx.createRadialGradient(cx - w * 0.06, h * 0.37, 8, cx - w * 0.04, h * 0.39, w * 0.14);
  light.addColorStop(0, 'rgba(210, 146, 102, 0.56)');
  light.addColorStop(1, 'rgba(79, 43, 27, 0)');
  ctx.fillStyle = light;
  ctx.fillRect(cx - w * 0.2, h * 0.22, w * 0.38, h * 0.34);

  // Serene naturalistic eyes, nose bridge & composed mouth
  const eyeY = h * 0.375;
  for (const side of [-1, 1]) {
    const ex = cx + side * w * 0.062;
    ctx.fillStyle = '#EFE7DB';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, w * 0.025, h * 0.0095, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#180E0A';
    ctx.beginPath();
    ctx.arc(ex, eyeY, h * 0.0085, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 2, eyeY - 2, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Thin round gold pince-nez / spectacles catching glint
  ctx.strokeStyle = 'rgba(225, 186, 114, 0.78)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx - w * 0.062, eyeY, w * 0.04, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + w * 0.062, eyeY, w * 0.04, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.022, eyeY);
  ctx.lineTo(cx + w * 0.022, eyeY);
  ctx.stroke();

  // Subtle moustache & dignified mouth
  ctx.fillStyle = '#24140E';
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.455, w * 0.052, h * 0.014, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fine inner museum oil varnish vignette
  paintCanvasGrain(ctx, w, h, 1011, 0.065);
}

/**
 * 2. UCHE OKEKE — Ana Mmuo (Land of the Dead) Series, early 1960s
 * Zaria Art Society ink drawing rooted in lyrical Igbo uli linework & mythology.
 */
function paintUcheOkeke(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(202);

  // Warm handmade cream rag paper ground
  const paper = ctx.createLinearGradient(0, 0, w, h);
  paper.addColorStop(0.0, '#F7F1E3');
  paper.addColorStop(0.5, '#F0E6D2');
  paper.addColorStop(1.0, '#E7DAC0');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  // Subtle sepia ink wash clouds suggesting mythic spirit realm (Ana Mmuo)
  for (let i = 0; i < 18; i++) {
    const gx = w * (0.15 + rand() * 0.7);
    const gy = h * (0.18 + rand() * 0.64);
    const gr = 60 + rand() * 140;
    const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, gr);
    g.addColorStop(0, 'rgba(92, 66, 44, 0.14)');
    g.addColorStop(1, 'rgba(92, 66, 44, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.strokeStyle = '#181412';
  ctx.fillStyle = '#181412';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Sweeping sinuous Igbo uli spirit-mask silhouettes across the horizontal sheet
  const spirits = [
    { x: 0.22, y: 0.56, scale: 1.0 },
    { x: 0.50, y: 0.48, scale: 1.24 },
    { x: 0.77, y: 0.54, scale: 0.96 },
  ];

  for (const sp of spirits) {
    const sx = sp.x * w;
    const sy = sp.y * h;
    const sc = sp.scale;

    // Elongated rhythmic calligraphic torso & mask crest
    ctx.lineWidth = 6 * sc;
    ctx.beginPath();
    ctx.moveTo(sx - 68 * sc, sy + 185 * sc);
    ctx.bezierCurveTo(sx - 92 * sc, sy + 40 * sc, sx - 25 * sc, sy - 110 * sc, sx + 8 * sc, sy - 175 * sc);
    ctx.bezierCurveTo(sx + 68 * sc, sy - 110 * sc, sx + 96 * sc, sy + 30 * sc, sx + 48 * sc, sy + 185 * sc);
    ctx.stroke();

    // Bold black tapered uli crescents (onwa) & diamond negative spaces
    ctx.beginPath();
    ctx.arc(sx, sy - 54 * sc, 42 * sc, 0.25 * Math.PI, 1.75 * Math.PI);
    ctx.lineWidth = 9 * sc;
    ctx.stroke();

    // Inner pierced eyes & ritual cheek lines
    ctx.fillStyle = '#181412';
    ctx.beginPath();
    ctx.ellipse(sx - 16 * sc, sy - 60 * sc, 11 * sc, 5 * sc, -0.18, 0, Math.PI * 2);
    ctx.ellipse(sx + 18 * sc, sy - 60 * sc, 11 * sc, 5 * sc, 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Concentric agwolagwo (coiled python) uli spirals
    ctx.lineWidth = 3.2 * sc;
    ctx.beginPath();
    for (let t = 0; t < 36; t++) {
      const ang = t * 0.45;
      const r = t * 1.55 * sc;
      const px = sx + Math.cos(ang) * r;
      const py = sy + 44 * sc + Math.sin(ang) * r;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Flowing rhythmic horizontal uli vine & dot constellations linking the figures
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.06, h * 0.78);
  ctx.bezierCurveTo(w * 0.28, h * 0.64, w * 0.46, h * 0.88, w * 0.68, h * 0.70);
  ctx.bezierCurveTo(w * 0.80, h * 0.60, w * 0.88, h * 0.76, w * 0.94, h * 0.66);
  ctx.stroke();

  // Expressive fine pen cross-hatching & uli dots
  for (let i = 0; i < 55; i++) {
    const dx = w * (0.08 + rand() * 0.84);
    const dy = h * (0.12 + rand() * 0.76);
    ctx.fillStyle = '#1C1714';
    ctx.beginPath();
    ctx.arc(dx, dy, 2.2 + rand() * 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  paintCanvasGrain(ctx, w, h, 2022, 0.055);
}

/**
 * 3. YUSUF GRILLO — Musicians & Mother-and-Child in serene blue and green geometric planes
 * Calm, recognizable stained-glass indigo, cobalt, and viridian architectural harmony.
 */
function paintYusufGrillo(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(303);

  // Calm geometric stained-glass background planes in deep indigo, cobalt & viridian teal
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#102652');
  bg.addColorStop(0.48, '#1B4B7A');
  bg.addColorStop(1.0, '#1C646B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Architectural faceted blue-green color-block planes
  const planes = [
    { pts: [[0, 0], [0.46, 0], [0.34, 0.56], [0, 0.44]], c: 'rgba(26, 78, 134, 0.62)' },
    { pts: [[0.46, 0], [1, 0], [1, 0.42], [0.62, 0.52]], c: 'rgba(34, 118, 126, 0.54)' },
    { pts: [[0, 0.44], [0.34, 0.56], [0.28, 1], [0, 1]], c: 'rgba(14, 34, 78, 0.66)' },
    { pts: [[0.62, 0.52], [1, 0.42], [1, 1], [0.54, 1]], c: 'rgba(20, 62, 104, 0.64)' },
    { pts: [[0.34, 0.16], [0.68, 0.12], [0.62, 0.62], [0.32, 0.68]], c: 'rgba(92, 174, 178, 0.28)' },
  ];
  for (const p of planes) {
    ctx.fillStyle = p.c;
    ctx.beginPath();
    p.pts.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px * w, py * h);
      else ctx.lineTo(px * w, py * h);
    });
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(170, 224, 232, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Left Elongated Sculptural Mother-and-Child Silhouette (Grillo geometric serenity)
  const mx = w * 0.36;
  ctx.fillStyle = '#2B7A94';
  ctx.beginPath();
  ctx.moveTo(mx - w * 0.17, h * 0.96);
  ctx.lineTo(mx - w * 0.11, h * 0.36);
  ctx.lineTo(mx + w * 0.11, h * 0.36);
  ctx.lineTo(mx + w * 0.18, h * 0.96);
  ctx.closePath();
  ctx.fill();

  // Luminous cerulean-turquoise wrapper facet
  ctx.fillStyle = '#5BB4B8';
  ctx.beginPath();
  ctx.moveTo(mx - w * 0.11, h * 0.48);
  ctx.lineTo(mx + w * 0.08, h * 0.42);
  ctx.lineTo(mx + w * 0.15, h * 0.96);
  ctx.lineTo(mx - w * 0.04, h * 0.96);
  ctx.closePath();
  ctx.fill();

  // Elongated sculpted Yoruba head & cobalt gele crown
  ctx.fillStyle = '#0D1E42';
  ctx.beginPath();
  ctx.ellipse(mx, h * 0.29, w * 0.068, h * 0.072, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3A8FC2';
  ctx.beginPath();
  ctx.moveTo(mx - w * 0.11, h * 0.25);
  ctx.lineTo(mx + w * 0.02, h * 0.14);
  ctx.lineTo(mx + w * 0.13, h * 0.24);
  ctx.lineTo(mx + w * 0.06, h * 0.29);
  ctx.lineTo(mx - w * 0.08, h * 0.29);
  ctx.closePath();
  ctx.fill();

  // Cradled child silhouette nestled in luminous pale seafoam light
  ctx.fillStyle = '#132752';
  ctx.beginPath();
  ctx.ellipse(mx + w * 0.07, h * 0.51, w * 0.048, h * 0.045, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8ED4CE';
  ctx.beginPath();
  ctx.moveTo(mx - w * 0.06, h * 0.56);
  ctx.lineTo(mx + w * 0.12, h * 0.54);
  ctx.lineTo(mx + w * 0.08, h * 0.74);
  ctx.lineTo(mx - w * 0.08, h * 0.72);
  ctx.closePath();
  ctx.fill();

  // Right Elongated Talking-Drum (Gangan) Musician
  const dx = w * 0.72;
  ctx.fillStyle = '#1B4B85';
  ctx.beginPath();
  ctx.moveTo(dx - w * 0.12, h * 0.96);
  ctx.lineTo(dx - w * 0.09, h * 0.34);
  ctx.lineTo(dx + w * 0.10, h * 0.34);
  ctx.lineTo(dx + w * 0.14, h * 0.96);
  ctx.closePath();
  ctx.fill();

  // Sculpted musician head & tall Yoruba fila cap
  ctx.fillStyle = '#0D1C3D';
  ctx.beginPath();
  ctx.ellipse(dx, h * 0.26, w * 0.058, h * 0.064, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7CC6C2';
  ctx.beginPath();
  ctx.moveTo(dx - w * 0.06, h * 0.21);
  ctx.lineTo(dx + w * 0.09, h * 0.13);
  ctx.lineTo(dx + w * 0.08, h * 0.23);
  ctx.closePath();
  ctx.fill();

  // Hourglass Gangan Talking Drum in luminous pale cyan & gold-ochre rim
  ctx.fillStyle = '#A8E2DC';
  ctx.beginPath();
  ctx.moveTo(dx - w * 0.14, h * 0.52);
  ctx.lineTo(dx - w * 0.04, h * 0.56);
  ctx.lineTo(dx - w * 0.09, h * 0.62);
  ctx.lineTo(dx - w * 0.04, h * 0.68);
  ctx.lineTo(dx - w * 0.14, h * 0.72);
  ctx.lineTo(dx - w * 0.11, h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#E6EEF5';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Crisp stained-glass lead lines uniting geometric serenity
  ctx.strokeStyle = 'rgba(11, 22, 48, 0.72)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const lx = w * (0.1 + i * 0.12);
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx + (rand() - 0.5) * 40, h);
    ctx.stroke();
  }

  paintCanvasGrain(ctx, w, h, 3033, 0.055);
}

/**
 * 4. BRUCE ONOBRAKPEYA — Sahelian Masquerades (Deep-Etched Plastograph Series)
 * Rich embossed epoxy-plate printmaking texture, deep burnt sienna, gold ochre & cobalt.
 */
function paintBruceOnobrakpeya(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(404);

  // Embossed dark bronze-umber printmaking ground
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#2B1B14');
  bg.addColorStop(0.5, '#4A281A');
  bg.addColorStop(1.0, '#1D1412');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Five tall vertical engraved plastograph panels (Sahelian Masquerades)
  const panelCount = 5;
  const pad = w * 0.04;
  const gap = w * 0.018;
  const pw = (w - pad * 2 - gap * (panelCount - 1)) / panelCount;
  const colors = ['#D48A2E', '#1F568D', '#B84228', '#D9A63B', '#276B6B'];

  for (let i = 0; i < panelCount; i++) {
    const x = pad + i * (pw + gap);
    const y = h * 0.07;
    const ph = h * 0.86;

    // Textured deep-etched color block
    ctx.fillStyle = colors[i];
    ctx.fillRect(x, y, pw, ph);

    // Incised plastograph horizontal & diagonal engraving striations
    ctx.strokeStyle = 'rgba(20, 12, 8, 0.42)';
    ctx.lineWidth = 2;
    for (let sy = y + 10; sy < y + ph - 10; sy += 12) {
      ctx.beginPath();
      ctx.moveTo(x + 6, sy);
      ctx.lineTo(x + pw - 6, sy + (i % 2 === 0 ? 4 : -4));
      ctx.stroke();
    }

    // Towering Stylized Sahelian Masquerade Totem Silhouette inside panel
    const cx = x + pw * 0.5;
    ctx.fillStyle = '#18110E';
    ctx.strokeStyle = '#F7DF9C';
    ctx.lineWidth = 3.5;

    // Ceremonial Crescent Horn Headdress
    ctx.beginPath();
    ctx.arc(cx, y + ph * 0.16, pw * 0.32, 0.15 * Math.PI, 0.85 * Math.PI, false);
    ctx.stroke();

    // Embossed diamond mask face
    ctx.beginPath();
    ctx.moveTo(cx, y + ph * 0.18);
    ctx.lineTo(cx + pw * 0.30, y + ph * 0.32);
    ctx.lineTo(cx, y + ph * 0.46);
    ctx.lineTo(cx - pw * 0.30, y + ph * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing incised eyes
    ctx.fillStyle = '#F9D876';
    ctx.beginPath();
    ctx.arc(cx - pw * 0.10, y + ph * 0.31, 6, 0, Math.PI * 2);
    ctx.arc(cx + pw * 0.10, y + ph * 0.31, 6, 0, Math.PI * 2);
    ctx.fill();

    // Layered raffia & beaded ceremonial robe registers
    for (let r = 0; r < 5; r++) {
      const ry = y + ph * (0.50 + r * 0.082);
      ctx.fillStyle = r % 2 === 0 ? '#E8B84B' : '#9E2F1E';
      ctx.fillRect(x + pw * 0.14, ry, pw * 0.72, ph * 0.052);
      ctx.strokeStyle = '#1A110C';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + pw * 0.14, ry, pw * 0.72, ph * 0.052);
    }
  }

  // Embossed copper-foil relief speckles
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 224, 148, 0.32)' : 'rgba(20, 12, 10, 0.25)';
    ctx.fillRect(rand() * w, rand() * h, 3 + rand() * 8, 2 + rand() * 5);
  }

  paintCanvasGrain(ctx, w, h, 4044, 0.075);
}

/**
 * 5. BEN ENWONWU — Tutu (Portrait of Princess Adetutu Ademiluyi), Early 1970s
 * NORTH SANCTUARY CENTERPIECE: Regal serenity, luminous indigo & warm ochre light,
 * sculpted royal gele headwrap, draped blue-gold iro wrapper, quiet sculptural poise.
 */
function paintBenEnwonwuTutu(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(505);
  const cx = w * 0.5;

  // Luminous atmospheric studio background (warm golden-ochre halo fading into deep lapis shadow)
  const bg = ctx.createRadialGradient(cx * 0.92, h * 0.38, w * 0.06, cx, h * 0.44, w * 0.76);
  bg.addColorStop(0.0, '#E8C582');
  bg.addColorStop(0.32, '#B6894A');
  bg.addColorStop(0.68, '#3B486B');
  bg.addColorStop(1.0, '#1B223C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Expressive painterly oil atmosphere behind figure
  for (let i = 0; i < 95; i++) {
    ctx.fillStyle = rand() > 0.45 ? 'rgba(242, 206, 134, 0.13)' : 'rgba(28, 42, 86, 0.16)';
    ctx.fillRect(rand() * w, rand() * h, 24 + rand() * 110, 10 + rand() * 38);
  }

  // Flowing Royal Lapis-Blue & Gold Patterned Wrapper (Iro & Buba)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h);
  ctx.quadraticCurveTo(w * 0.14, h * 0.67, w * 0.34, h * 0.62);
  ctx.lineTo(w * 0.67, h * 0.63);
  ctx.quadraticCurveTo(w * 0.86, h * 0.69, w * 0.92, h);
  ctx.closePath();
  const wrapperGrad = ctx.createLinearGradient(w * 0.12, h * 0.62, w * 0.88, h);
  wrapperGrad.addColorStop(0.0, '#2B5EA8');
  wrapperGrad.addColorStop(0.45, '#193C7A');
  wrapperGrad.addColorStop(1.0, '#0F244F');
  ctx.fillStyle = wrapperGrad;
  ctx.fill();
  ctx.clip();

  // Subtle woven Aso-Oke & indigo-gold horizontal shimmer pleats
  for (let y = h * 0.63; y < h; y += 16) {
    ctx.strokeStyle = y % 32 === 0 ? 'rgba(244, 206, 118, 0.45)' : 'rgba(130, 182, 242, 0.32)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(cx, y + 18, w, y - 6);
    ctx.stroke();
  }
  ctx.restore();

  // Slender Elongated Royal Neck & Sculpted Shoulders (Enwonwu's graceful verticality)
  const skinGrad = ctx.createLinearGradient(cx - w * 0.15, h * 0.28, cx + w * 0.16, h * 0.68);
  skinGrad.addColorStop(0.0, '#8C4E2E');
  skinGrad.addColorStop(0.45, '#592B18');
  skinGrad.addColorStop(1.0, '#2B130B');

  ctx.fillStyle = skinGrad;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.068, h * 0.49);
  ctx.lineTo(cx + w * 0.068, h * 0.49);
  ctx.lineTo(cx + w * 0.125, h * 0.67);
  ctx.quadraticCurveTo(cx, h * 0.72, cx - w * 0.125, h * 0.67);
  ctx.closePath();
  ctx.fill();

  // Delicate coral-and-gold royal Ife necklace
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    const bx = cx + (t - 0.5) * w * 0.21;
    const by = h * 0.60 + Math.sin(t * Math.PI) * h * 0.036;
    ctx.fillStyle = i % 3 === 0 ? '#F2C65B' : '#C93A24';
    ctx.beginPath();
    ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Serene Oval Three-Quarter Royal Face
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.415, w * 0.145, h * 0.132, -0.03, 0, Math.PI * 2);
  ctx.fillStyle = skinGrad;
  ctx.fill();

  // Warm golden key light caressing forehead, bridge of nose & left cheekbone
  const faceGlow = ctx.createRadialGradient(cx - w * 0.055, h * 0.40, 6, cx - w * 0.04, h * 0.41, w * 0.13);
  faceGlow.addColorStop(0, 'rgba(232, 162, 104, 0.56)');
  faceGlow.addColorStop(1, 'rgba(89, 43, 24, 0)');
  ctx.fillStyle = faceGlow;
  ctx.fillRect(cx - w * 0.2, h * 0.26, w * 0.36, h * 0.32);

  // Poised serene almond eyes (gentle timeless gaze)
  const eyeY = h * 0.405;
  for (const side of [-1, 1]) {
    const ex = cx + side * w * 0.055;
    ctx.fillStyle = '#F7F0E4';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, w * 0.025, h * 0.0085, side * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#180B08';
    ctx.beginPath();
    ctx.arc(ex, eyeY + 1, h * 0.0075, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#160A07';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ex - side * w * 0.032, eyeY - h * 0.018);
    ctx.quadraticCurveTo(ex, eyeY - h * 0.028, ex + side * w * 0.032, eyeY - h * 0.016);
    ctx.stroke();
  }

  // Graceful nose & composed lips
  ctx.strokeStyle = 'rgba(235, 172, 118, 0.58)';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 2, h * 0.365);
  ctx.lineTo(cx - 3, h * 0.44);
  ctx.stroke();

  ctx.fillStyle = '#7D2C24';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.042, h * 0.482);
  ctx.quadraticCurveTo(cx, h * 0.468, cx + w * 0.042, h * 0.482);
  ctx.quadraticCurveTo(cx, h * 0.506, cx - w * 0.042, h * 0.482);
  ctx.fill();

  // Iconic Sculpted Royal Indigo & Cerulean Gele Crown
  const folds = [
    { x: cx, y: h * 0.21, rx: w * 0.24, ry: h * 0.12, rot: -0.06, c: '#1E4C94' },
    { x: cx - w * 0.12, y: h * 0.25, rx: w * 0.20, ry: h * 0.088, rot: -0.32, c: '#2D6CC4' },
    { x: cx + w * 0.13, y: h * 0.24, rx: w * 0.21, ry: h * 0.095, rot: 0.28, c: '#163872' },
    { x: cx, y: h * 0.295, rx: w * 0.19, ry: h * 0.052, rot: 0, c: '#2356A8' },
  ];
  for (const f of folds) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.fillStyle = f.c;
    ctx.beginPath();
    ctx.ellipse(0, 0, f.rx, f.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 210, 124, 0.65)';
    ctx.lineWidth = 2.5;
    for (let s = -1; s <= 1; s++) {
      ctx.beginPath();
      ctx.ellipse(0, s * 11, f.rx * 0.88, f.ry * 0.24, 0, 0, Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  paintCanvasGrain(ctx, w, h, 5055, 0.055);
}

/**
 * 6. OBIORA UDECHUKWU — Our Earth Wails (Nsukka Uli Ink & Wash Series)
 * Incisive expressive calligraphic linework, poetic emptiness, terracotta earth lament.
 */
function paintObioraUdechukwu(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(606);

  // Crisp off-white archival rag paper
  ctx.fillStyle = '#FAF6EE';
  ctx.fillRect(0, 0, w, h);

  // Stark weeping terracotta-and-charcoal horizon band at bottom third
  const earthWash = ctx.createLinearGradient(0, h * 0.62, 0, h);
  earthWash.addColorStop(0.0, 'rgba(182, 82, 46, 0.0)');
  earthWash.addColorStop(0.32, 'rgba(166, 74, 42, 0.34)');
  earthWash.addColorStop(0.75, 'rgba(54, 42, 38, 0.45)');
  earthWash.addColorStop(1.0, 'rgba(28, 22, 22, 0.68)');
  ctx.fillStyle = earthWash;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // Expressive fluid black ink Nsukka figures & wind-swept lamenting arcs
  ctx.strokeStyle = '#121318';
  ctx.lineCap = 'round';

  const groupX = [0.24, 0.34, 0.43, 0.62, 0.72];
  groupX.forEach((gxNorm, idx) => {
    const gx = gxNorm * w;
    const topY = h * (0.24 + (idx % 2) * 0.06);

    // Tall weeping brush stroke torso
    ctx.lineWidth = 7 - (idx % 2) * 2;
    ctx.beginPath();
    ctx.moveTo(gx, h * 0.82);
    ctx.bezierCurveTo(gx - 28, h * 0.62, gx + 22, h * 0.42, gx - 6, topY + 26);
    ctx.stroke();

    // Raised lyrical arms in mourning cadence
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(gx - 8, topY + 56);
    ctx.quadraticCurveTo(gx - 42, topY + 10, gx - 24, topY - 22);
    ctx.moveTo(gx + 6, topY + 58);
    ctx.quadraticCurveTo(gx + 40, topY + 16, gx + 26, topY - 14);
    ctx.stroke();

    // Minimalist oval ink head
    ctx.fillStyle = '#121318';
    ctx.beginPath();
    ctx.ellipse(gx - 4, topY + 14, 13, 18, -0.1, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dramatic calligraphic uli sky sweep & solar disc echo
  ctx.strokeStyle = '#121318';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.22);
  ctx.bezierCurveTo(w * 0.32, h * 0.08, w * 0.64, h * 0.28, w * 0.92, h * 0.15);
  ctx.stroke();

  // Red-ochre cracked earth emblem (uli sun/teardrop)
  ctx.strokeStyle = '#B8422E';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.28, 36, 0, Math.PI * 2);
  ctx.stroke();
  for (let r = 0; r < 8; r++) {
    const a = (r / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.82 + Math.cos(a) * 44, h * 0.28 + Math.sin(a) * 44);
    ctx.lineTo(w * 0.82 + Math.cos(a) * 58, h * 0.28 + Math.sin(a) * 58);
    ctx.stroke();
  }

  // Fine ink splatter accents along lower margin
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = 'rgba(18, 19, 24, 0.55)';
    ctx.beginPath();
    ctx.arc(w * (0.08 + rand() * 0.84), h * (0.64 + rand() * 0.30), 1.5 + rand() * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  paintCanvasGrain(ctx, w, h, 6066, 0.045);
}

/**
 * 7. TWINS SEVEN-SEVEN — Yoruba Mythological Cosmology (Osogbo School)
 * Dense, exuberant, jewel-toned ink & gouache folklore contrasting with calmer works.
 */
function paintTwinsSevenSeven(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(707);

  // Vibrant jewel-toned tapestry ground
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#1B2D5C');
  bg.addColorStop(0.35, '#8F2422');
  bg.addColorStop(0.7, '#D48C24');
  bg.addColorStop(1.0, '#14594A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Dense Osogbo stippled & checkered cosmic pattern field filling every corner
  const tile = 32;
  const jewel = ['#E84A27', '#F3BE3A', '#1B8C78', '#2A55B8', '#D93B6A', '#F7E7C0'];
  for (let y = 0; y < h; y += tile) {
    for (let x = 0; x < w; x += tile) {
      ctx.fillStyle = jewel[Math.floor(rand() * jewel.length)];
      ctx.globalAlpha = 0.26;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(16, 12, 18, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x + tile * 0.5, y + tile * 0.5, 6 + rand() * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Three Mythological Crowned Forest Deities & Sacred Birds in dense black ink + bright gouache
  const deities = [
    { cx: w * 0.24, cy: h * 0.54, r: w * 0.14, color: '#F3B834' },
    { cx: w * 0.52, cy: h * 0.48, r: w * 0.17, color: '#E84A27' },
    { cx: w * 0.78, cy: h * 0.54, r: w * 0.13, color: '#22A38C' },
  ];

  for (const d of deities) {
    // Radiating feather/bead aura
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      ctx.strokeStyle = k % 2 === 0 ? '#FCE394' : '#161218';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(d.cx + Math.cos(a) * d.r * 0.7, d.cy + Math.sin(a) * d.r * 0.7);
      ctx.lineTo(d.cx + Math.cos(a) * d.r * 1.28, d.cy + Math.sin(a) * d.r * 1.28);
      ctx.stroke();
    }

    // Intricate mythic face / spirit vessel
    ctx.fillStyle = d.color;
    ctx.strokeStyle = '#141016';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(d.cx, d.cy, d.r * 0.72, d.r * 0.92, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall beaded Yoruba Oba crown above spirit
    ctx.fillStyle = '#2552B0';
    ctx.beginPath();
    ctx.moveTo(d.cx - d.r * 0.55, d.cy - d.r * 0.65);
    ctx.lineTo(d.cx, d.cy - d.r * 1.55);
    ctx.lineTo(d.cx + d.r * 0.55, d.cy - d.r * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Multi-ring hypnotic mythic eyes & ink hatchwork
    for (const s of [-1, 1]) {
      const ex = d.cx + s * d.r * 0.28;
      const ey = d.cy - d.r * 0.14;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, ey, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#141016';
      ctx.beginPath();
      ctx.arc(ex, ey, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine white dot beadwork rings
    for (let b = 0; b < 14; b++) {
      const a = (b / 14) * Math.PI * 2;
      ctx.fillStyle = '#FFF8E2';
      ctx.beginPath();
      ctx.arc(d.cx + Math.cos(a) * d.r * 0.55, d.cy + Math.sin(a) * d.r * 0.7, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Intricate zigzag rhythmic border
  ctx.strokeStyle = '#FCE6A2';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = '#141016';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  paintCanvasGrain(ctx, w, h, 7077, 0.05);
}

/**
 * 8. NIKE DAVIES-OKUNDAYE — Adire & Batik Textile Composition
 * Deep fermented Yoruba indigo Adire Eleko + warm golden-ochre hot-wax batik motifs.
 */
function paintNikeDaviesOkundaye(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(808);

  // Rich multi-dipped indigo textile ground
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0.0, '#102352');
  base.addColorStop(0.45, '#19397C');
  base.addColorStop(1.0, '#0E1F48');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Warm wax-resist batik crackle veins in golden ochre
  ctx.strokeStyle = 'rgba(235, 182, 76, 0.25)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 42; i++) {
    let px = rand() * w;
    let py = rand() * h;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (let s = 0; s < 5; s++) {
      px += (rand() - 0.5) * 90;
      py += (rand() - 0.5) * 90;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Adire Eleko 4 x 4 architectural registers with warm ochre batik medallions
  const pad = w * 0.05;
  const cols = 4;
  const rows = 4;
  const cellW = (w - pad * 2) / cols;
  const cellH = (h - pad * 2) / rows;
  const chalk = '#F8F2E4';
  const batikGold = '#EBB244';

  ctx.strokeStyle = chalk;
  ctx.lineWidth = 4;
  ctx.strokeRect(pad * 0.55, pad * 0.55, w - pad * 1.1, h - pad * 1.1);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * cellW;
      const y = pad + r * cellH;
      const cx = x + cellW * 0.5;
      const cy = y + cellH * 0.5;

      ctx.strokeStyle = chalk;
      ctx.lineWidth = 2.8;
      ctx.strokeRect(x + 4, y + 4, cellW - 8, cellH - 8);

      const motif = (r + c) % 3;
      if (motif === 0) {
        // Golden Batik Sunburst Rosette
        ctx.fillStyle = 'rgba(235, 178, 68, 0.24)';
        ctx.beginPath();
        ctx.arc(cx, cy, cellW * 0.36, 0, Math.PI * 2);
        ctx.fill();
        for (let a = 0; a < 12; a++) {
          const ang = (a / 12) * Math.PI * 2;
          ctx.strokeStyle = a % 2 === 0 ? batikGold : chalk;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * 14, cy + Math.sin(ang) * 14);
          ctx.lineTo(cx + Math.cos(ang) * cellW * 0.38, cy + Math.sin(ang) * cellW * 0.38);
          ctx.stroke();
        }
        ctx.strokeStyle = chalk;
        ctx.beginPath();
        ctx.arc(cx, cy, cellW * 0.22, 0, Math.PI * 2);
        ctx.stroke();
      } else if (motif === 1) {
        // Cowrie-Shell Diamond Lattice (Owo Eyo)
        for (let k = 0; k < 3; k++) {
          const s = cellW * 0.4 * (1 - k * 0.28);
          ctx.strokeStyle = k === 1 ? batikGold : chalk;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx, cy - s);
          ctx.lineTo(cx + s, cy);
          ctx.lineTo(cx, cy + s);
          ctx.lineTo(cx - s, cy);
          ctx.closePath();
          ctx.stroke();
        }
      } else {
        // Rhythmic Yoruba Comb & Zigzag Wave
        for (let l = 0; l < 6; l++) {
          const ly = y + 22 + (l / 5) * (cellH - 44);
          ctx.beginPath();
          for (let s = 0; s <= 8; s++) {
            const sx = x + 14 + (s / 8) * (cellW - 28);
            const sy = ly + (s % 2 === 0 ? -6 : 6);
            if (s === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.strokeStyle = l % 2 === 0 ? chalk : batikGold;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
      }
    }
  }

  paintCanvasGrain(ctx, w, h, 8088, 0.08);
}

/**
 * 9. NJIDEKA AKUNYILI CROSBY — Nwantinti (Layered Domestic Interior Collage Study)
 * Quiet contemporary domestic space, floral textiles, subtle sepia photo-transfer layers,
 * warm sage & terracotta pastel washes.
 */
function paintNjidekaAkunyiliCrosby(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(909);

  // Two-tone serene contemporary interior wall (soft dusty sage upper + warm cream plaster lower)
  ctx.fillStyle = '#B8C6B8';
  ctx.fillRect(0, 0, w, h * 0.56);
  ctx.fillStyle = '#E8DFD1';
  ctx.fillRect(0, h * 0.56, w, h * 0.44);

  // Architectural doorway / sunlit window frame on left letting warm afternoon light across wall
  ctx.fillStyle = '#F7F1E2';
  ctx.fillRect(w * 0.07, h * 0.10, w * 0.24, h * 0.42);
  ctx.strokeStyle = '#6E5A48';
  ctx.lineWidth = 6;
  ctx.strokeRect(w * 0.07, h * 0.10, w * 0.24, h * 0.42);
  ctx.beginPath();
  ctx.moveTo(w * 0.19, h * 0.10);
  ctx.lineTo(w * 0.19, h * 0.52);
  ctx.moveTo(w * 0.07, h * 0.31);
  ctx.lineTo(w * 0.31, h * 0.31);
  ctx.stroke();

  // Subtle layered sepia/grey photo-transfer collage tiles embedded across wall & floor (signature aesthetic!)
  for (let i = 0; i < 48; i++) {
    const tx = rand() * (w - 90);
    const ty = rand() * (h - 70);
    const tw = 46 + rand() * 68;
    const th = 34 + rand() * 52;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(116, 94, 78, 0.15)' : 'rgba(62, 74, 82, 0.13)';
    ctx.fillRect(tx, ty, tw, th);
    ctx.strokeStyle = 'rgba(92, 76, 66, 0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(tx, ty, tw, th);
    // Tiny tonal photo-transfer architectural/portrait silhouettes inside each transfer tile
    ctx.fillStyle = 'rgba(72, 58, 48, 0.14)';
    ctx.fillRect(tx + 8, ty + 8, tw * 0.42, th * 0.55);
  }

  // Patterned Nigerian Wax-Print / Floral Tablecloth in foreground
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w * 0.26, h);
  ctx.lineTo(w * 0.34, h * 0.64);
  ctx.lineTo(w * 0.94, h * 0.64);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = '#C95638';
  ctx.fill();
  ctx.clip();

  // Floral & circular commemorative cloth motifs on table
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const fx = w * 0.32 + col * (w * 0.11);
      const fy = h * 0.67 + row * (h * 0.08);
      ctx.fillStyle = '#F2C86B';
      ctx.beginPath();
      ctx.arc(fx, fy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1D4D6E';
      ctx.beginPath();
      ctx.arc(fx, fy, 9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Quiet seated figure in warm terracotta-ochre dress at the dining table
  const fx = w * 0.56;
  ctx.fillStyle = '#D98E3A';
  ctx.beginPath();
  ctx.moveTo(fx - w * 0.12, h * 0.65);
  ctx.quadraticCurveTo(fx - w * 0.10, h * 0.42, fx - w * 0.02, h * 0.39);
  ctx.lineTo(fx + w * 0.06, h * 0.39);
  ctx.quadraticCurveTo(fx + w * 0.13, h * 0.44, fx + w * 0.14, h * 0.65);
  ctx.closePath();
  ctx.fill();

  // Calm poised head & sculpted braided silhouette in deep warm umber
  ctx.fillStyle = '#3B2016';
  ctx.beginPath();
  ctx.ellipse(fx + w * 0.01, h * 0.31, w * 0.056, h * 0.068, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1A110E';
  ctx.beginPath();
  ctx.ellipse(fx + w * 0.032, h * 0.275, w * 0.055, h * 0.052, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Porcelain teacup & indoor tropical palm leaves framing upper right
  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(w * 0.72, h * 0.58, 32, 26);
  ctx.strokeStyle = '#2B5E42';
  ctx.fillStyle = '#2B5E42';
  for (let l = 0; l < 6; l++) {
    ctx.save();
    ctx.translate(w * 0.88, h * 0.44);
    ctx.rotate(-0.8 + l * 0.28);
    ctx.beginPath();
    ctx.ellipse(0, -68, 16, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  paintCanvasGrain(ctx, w, h, 9099, 0.055);
}

/**
 * 10. NOK CULTURE — Elongated Terracotta Head with Pierced Triangular Eyes (c. 500 BCE – 200 CE)
 * Museum sculptural plate for the 2D Stage & Gallery Grid representing the separate 3D Nok Room.
 */
function paintNokTerracottaPlate(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rand = mulberry32(1010);
  const cx = w * 0.5;

  // Warm museum sanctuary travertine wall glow behind terracotta sculpture
  const bg = ctx.createRadialGradient(cx, h * 0.42, w * 0.05, cx, h * 0.45, w * 0.72);
  bg.addColorStop(0.0, '#EFE7D8');
  bg.addColorStop(0.55, '#D2C5B0');
  bg.addColorStop(1.0, '#998B78');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle museum stone plinth at bottom
  ctx.fillStyle = '#E6DFD2';
  ctx.fillRect(cx - w * 0.24, h * 0.84, w * 0.48, h * 0.16);
  ctx.fillStyle = '#C9BFAE';
  ctx.fillRect(cx - w * 0.24, h * 0.84, w * 0.48, 8);

  // Fired Nok Terracotta Clay Gradient
  const clay = ctx.createLinearGradient(cx - w * 0.2, h * 0.14, cx + w * 0.22, h * 0.82);
  clay.addColorStop(0.0, '#D47B4E');
  clay.addColorStop(0.45, '#B25230');
  clay.addColorStop(0.82, '#7D341C');
  clay.addColorStop(1.0, '#4E1F10');

  // Sculpted cylindrical neck with ancient Nok beaded rings
  ctx.fillStyle = clay;
  ctx.fillRect(cx - w * 0.10, h * 0.65, w * 0.20, h * 0.19);
  for (let b = 0; b < 4; b++) {
    ctx.strokeStyle = b % 2 === 0 ? '#E39464' : '#572212';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.115, h * (0.71 + b * 0.032));
    ctx.quadraticCurveTo(cx, h * (0.73 + b * 0.032), cx + w * 0.115, h * (0.71 + b * 0.032));
    ctx.stroke();
  }

  // Signature Elongated Nok Terracotta Head
  ctx.fillStyle = clay;
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.46, w * 0.185, h * 0.245, 0, 0, Math.PI * 2);
  ctx.fill();

  // Elaborate Tiered Sculpted Nok Coiffure Buns & Ridged Crest
  const buns = [
    [cx - w * 0.16, h * 0.25, 36],
    [cx - w * 0.06, h * 0.19, 40],
    [cx + w * 0.06, h * 0.19, 40],
    [cx + w * 0.16, h * 0.25, 36],
    [cx, h * 0.15, 38],
  ];
  for (const [bx, by, br] of buns) {
    ctx.fillStyle = clay;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#592313';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Pierced coiffure pin hole
    ctx.fillStyle = '#33120A';
    ctx.beginPath();
    ctx.arc(bx, by, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Signature Nok Sweeping Arched Brow Ridges & Pierced Triangular Eyes
  for (const side of [-1, 1]) {
    const ex = cx + side * w * 0.072;
    const ey = h * 0.43;

    // Sculpted arched eyebrow ridge
    ctx.strokeStyle = '#E69A6B';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(ex, ey + 8, w * 0.068, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Characteristic Triangular / D-shaped Nok Eye with Deep Pierced Pupil
    ctx.fillStyle = '#5E2414';
    ctx.beginPath();
    ctx.moveTo(ex - w * 0.056, ey - 8);
    ctx.lineTo(ex + w * 0.056, ey - 8);
    ctx.lineTo(ex, ey + 28);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#E29264';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Deep circular pierced pupil aperture
    ctx.fillStyle = '#1E0B06';
    ctx.beginPath();
    ctx.arc(ex, ey + 6, 9.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Broad Sculpted Nose with Pierced Nostrils & Parted Lips
  ctx.fillStyle = '#C96C42';
  ctx.beginPath();
  ctx.moveTo(cx - 10, h * 0.42);
  ctx.lineTo(cx + 10, h * 0.42);
  ctx.lineTo(cx + 28, h * 0.54);
  ctx.lineTo(cx - 28, h * 0.54);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#240D07';
  ctx.beginPath();
  ctx.arc(cx - 14, h * 0.535, 5, 0, Math.PI * 2);
  ctx.arc(cx + 14, h * 0.535, 5, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted pierced mouth
  ctx.fillStyle = '#D97E52';
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.60, w * 0.072, h * 0.025, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#260E08';
  ctx.fillRect(cx - w * 0.045, h * 0.596, w * 0.09, 6);

  // Coarse ancient terracotta grog mineral texture speckles
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(246, 200, 155, 0.24)' : 'rgba(42, 16, 8, 0.24)';
    ctx.fillRect(cx - w * 0.22 + rand() * w * 0.44, h * 0.12 + rand() * h * 0.72, 2 + rand() * 3, 2 + rand() * 3);
  }

  paintCanvasGrain(ctx, w, h, 10101, 0.05);
}

function createImpastoBumpCanvas(w: number, h: number, seed: number, strongRelief = false): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(256, Math.floor(w / 2));
  canvas.height = Math.max(256, Math.floor(h / 2));
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(seed + 900);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const count = strongRelief ? 1100 : 650;
  for (let i = 0; i < count; i++) {
    const v = Math.floor(strongRelief ? 80 + rand() * 110 : 108 + rand() * 48);
    ctx.fillStyle = `rgba(${v}, ${v}, ${v}, ${strongRelief ? 0.34 : 0.22})`;
    ctx.fillRect(rand() * canvas.width, rand() * canvas.height, 6 + rand() * 44, 2 + rand() * 14);
  }
  return canvas;
}

function renderPresetToCanvas(preset: ProceduralPreset, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  switch (preset) {
    case 'aina-onabolu':
      paintAinaOnabolu(ctx, width, height);
      break;
    case 'uche-okeke':
      paintUcheOkeke(ctx, width, height);
      break;
    case 'yusuf-grillo':
      paintYusufGrillo(ctx, width, height);
      break;
    case 'bruce-onobrakpeya':
      paintBruceOnobrakpeya(ctx, width, height);
      break;
    case 'ben-enwonwu-tutu':
      paintBenEnwonwuTutu(ctx, width, height);
      break;
    case 'obiora-udechukwu':
      paintObioraUdechukwu(ctx, width, height);
      break;
    case 'twins-seven-seven':
      paintTwinsSevenSeven(ctx, width, height);
      break;
    case 'nike-davies-okundaye':
      paintNikeDaviesOkundaye(ctx, width, height);
      break;
    case 'njideka-akunyili-crosby':
      paintNjidekaAkunyiliCrosby(ctx, width, height);
      break;
    case 'nok-terracotta':
      paintNokTerracottaPlate(ctx, width, height);
      break;
  }
  return canvas;
}

const previewCache = new Map<string, string>();

export function getArtworkPreviewUrl(artwork: Artwork): string {
  if (artwork.imageSrc) return artwork.imageSrc;
  const cached = previewCache.get(artwork.id);
  if (cached) return cached;

  const [worldW, worldH] = artwork.worldSize;
  const aspect = worldW / worldH;
  const targetW = aspect >= 1 ? 760 : Math.round(760 * aspect);
  const targetH = aspect >= 1 ? Math.round(760 / aspect) : 760;

  const canvas = renderPresetToCanvas(artwork.proceduralPreset, targetW, targetH);
  const url = canvas.toDataURL('image/jpeg', 0.9);
  previewCache.set(artwork.id, url);
  return url;
}

export function usePaintingTextures(
  artwork: Artwork,
  maxAnisotropy: number,
): PaintingTextureBundle | null {
  const [bundle, setBundle] = useState<PaintingTextureBundle | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeBundle: PaintingTextureBundle | null = null;

    if (artwork.imageSrc) {
      const loader = new THREE.TextureLoader();
      loader.load(
        artwork.imageSrc,
        (tex) => {
          if (cancelled) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAnisotropy;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.needsUpdate = true;

          // Build a luminance-derived canvas/wood-relief bump map from the loaded plate
          let bumpTex: THREE.CanvasTexture | null = null;
          try {
            const img = tex.image as HTMLImageElement | undefined;
            if (img && img.width > 0 && img.height > 0) {
              const bw = 384;
              const bh = Math.max(128, Math.round((bw * img.height) / img.width));
              const bCanvas = document.createElement('canvas');
              bCanvas.width = bw;
              bCanvas.height = bh;
              const bCtx = bCanvas.getContext('2d');
              if (bCtx) {
                bCtx.drawImage(img, 0, 0, bw, bh);
                const imgData = bCtx.getImageData(0, 0, bw, bh);
                const d = imgData.data;
                for (let i = 0; i < d.length; i += 4) {
                  const lum = Math.round(d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114);
                  d[i] = lum;
                  d[i + 1] = lum;
                  d[i + 2] = lum;
                }
                bCtx.putImageData(imgData, 0, 0);
                bumpTex = new THREE.CanvasTexture(bCanvas);
                bumpTex.colorSpace = THREE.NoColorSpace;
                bumpTex.anisotropy = Math.min(4, maxAnisotropy);
                bumpTex.needsUpdate = true;
              }
            }
          } catch {
            bumpTex = null;
          }

          activeBundle = {
            map: tex,
            bumpMap: bumpTex,
            dispose: () => {
              tex.dispose();
              bumpTex?.dispose();
            },
          };
          setBundle(activeBundle);
        },
        undefined,
        () => {
          if (!cancelled) {
            activeBundle = buildProceduralBundle(artwork, maxAnisotropy);
            setBundle(activeBundle);
          }
        },
      );
    } else {
      activeBundle = buildProceduralBundle(artwork, maxAnisotropy);
      setBundle(activeBundle);
    }

    return () => {
      cancelled = true;
      activeBundle?.dispose();
    };
  }, [artwork, maxAnisotropy]);

  return bundle;
}

function buildProceduralBundle(artwork: Artwork, maxAnisotropy: number): PaintingTextureBundle {
  const [worldW, worldH] = artwork.worldSize;
  const aspect = worldW / worldH;
  const maxDim = 1024;
  const w = aspect >= 1 ? maxDim : Math.round(maxDim * aspect);
  const h = aspect >= 1 ? Math.round(maxDim / aspect) : maxDim;

  const diffuseCanvas = renderPresetToCanvas(artwork.proceduralPreset, w, h);
  const strongRelief =
    artwork.proceduralPreset === 'bruce-onobrakpeya' ||
    artwork.proceduralPreset === 'twins-seven-seven';
  const bumpCanvas = createImpastoBumpCanvas(w, h, artwork.index * 71, strongRelief);

  const map = new THREE.CanvasTexture(diffuseCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = Math.min(4, maxAnisotropy);
  bumpMap.needsUpdate = true;

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}
