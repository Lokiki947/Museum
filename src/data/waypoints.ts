import * as THREE from 'three';
import type { ArtworkId } from './artworks';

export type WaypointId = 'home' | 'lobby' | ArtworkId;

export interface WaypointDef {
  id: WaypointId;
  shortLabel: string;
  label: string;
  hash: string;
  /** Target scroll progress s in [0, 1] when jumping directly to this stop */
  targetScroll: number;
  /** Inclusive scroll range for active stop highlighting */
  range: [number, number];
  announcement: string;
}

export const WAYPOINTS: WaypointDef[] = [
  {
    id: 'home',
    shortLabel: 'Plaza',
    label: 'Exterior Plaza',
    hash: '#home',
    targetScroll: 0.0,
    range: [0.0, 0.08],
    announcement: 'Exterior Plaza, Alder Lagos — Museum of Nigerian Art at dusk.',
  },
  {
    id: 'lobby',
    shortLabel: 'Lobby',
    label: 'Entrance Lobby',
    hash: '#lobby',
    targetScroll: 0.12,
    range: [0.08, 0.17],
    announcement: 'Entered the Entrance Lobby leading into the Main Gallery Hall.',
  },
  {
    id: 'painting-1',
    shortLabel: '01',
    label: 'Aina Onabolu',
    hash: '#painting-1',
    targetScroll: 0.21,
    range: [0.17, 0.25],
    announcement: 'West Gallery. Work 1 of 10: Early 20th-Century Naturalistic Portrait by Aina Onabolu.',
  },
  {
    id: 'painting-2',
    shortLabel: '02',
    label: 'Ankara Na-Nma',
    hash: '#painting-2',
    targetScroll: 0.295,
    range: [0.25, 0.335],
    announcement: 'West Gallery. Work 2 of 10: Ankara Na-Nma by Clement Mmaduako Nwafor.',
  },
  {
    id: 'painting-3',
    shortLabel: '03',
    label: 'Polo Players',
    hash: '#painting-3',
    targetScroll: 0.38,
    range: [0.335, 0.42],
    announcement: 'West Gallery. Work 3 of 10: Polo Players by Sam Ebohon.',
  },
  {
    id: 'painting-4',
    shortLabel: '04',
    label: 'Compound Leaf',
    hash: '#painting-4',
    targetScroll: 0.465,
    range: [0.42, 0.505],
    announcement: 'West Gallery. Work 4 of 10: Compound Leaf by Toyin Ojih Odutola.',
  },
  {
    id: 'painting-5',
    shortLabel: '05',
    label: 'Ben Enwonwu · Tutu',
    hash: '#painting-5',
    targetScroll: 0.555,
    range: [0.505, 0.595],
    announcement: 'North Sanctuary Centerpiece. Work 5 of 10: Tutu (Portrait of Princess Adetutu Ademiluyi) by Ben Enwonwu.',
  },
  {
    id: 'painting-6',
    shortLabel: '06',
    label: 'Bush Babes',
    hash: '#painting-6',
    targetScroll: 0.64,
    range: [0.595, 0.68],
    announcement: 'East Gallery. Work 6 of 10: Bush Babes by Njideka Akunyili Crosby.',
  },
  {
    id: 'painting-7',
    shortLabel: '07',
    label: 'The Last Supper',
    hash: '#painting-7',
    targetScroll: 0.725,
    range: [0.68, 0.765],
    announcement: 'East Gallery. Work 7 of 10: The Last Supper engraved wood relief triptych by Bruce Onobrakpeya.',
  },
  {
    id: 'painting-8',
    shortLabel: '08',
    label: 'Something Split & New',
    hash: '#painting-8',
    targetScroll: 0.81,
    range: [0.765, 0.85],
    announcement: 'East Gallery. Work 8 of 10: Something Split and New by Njideka Akunyili Crosby.',
  },
  {
    id: 'painting-9',
    shortLabel: '09',
    label: 'Last Supper Print',
    hash: '#painting-9',
    targetScroll: 0.89,
    range: [0.85, 0.93],
    announcement: 'East Gallery. Work 9 of 10: The Last Supper triptych print study by Bruce Onobrakpeya.',
  },
  {
    id: 'painting-10',
    shortLabel: 'Sculptures',
    label: 'Heritage Sculptures',
    hash: '#painting-10',
    targetScroll: 0.972,
    range: [0.93, 1.01],
    announcement: 'Nigerian Traditional Sculptures Sanctuary. Room 10 of 10: Nok, Ife, Benin, Igbo-Ukwu, Ijo, and Yoruba heritage vitrines.',
  },
];

export interface HoldZone {
  paintingId: ArtworkId;
  scrollStart: number;
  scrollEnd: number;
  captionInStart: number;
  captionOutEnd: number;
  trackT: number;
}

export const HOLD_ZONES: HoldZone[] = [
  { paintingId: 'painting-1',  scrollStart: 0.185, scrollEnd: 0.235, captionInStart: 0.187, captionOutEnd: 0.233, trackT: 0.26 },
  { paintingId: 'painting-2',  scrollStart: 0.270, scrollEnd: 0.320, captionInStart: 0.272, captionOutEnd: 0.318, trackT: 0.34 },
  { paintingId: 'painting-3',  scrollStart: 0.355, scrollEnd: 0.405, captionInStart: 0.357, captionOutEnd: 0.403, trackT: 0.42 },
  { paintingId: 'painting-4',  scrollStart: 0.440, scrollEnd: 0.490, captionInStart: 0.442, captionOutEnd: 0.488, trackT: 0.50 },
  { paintingId: 'painting-5',  scrollStart: 0.528, scrollEnd: 0.582, captionInStart: 0.530, captionOutEnd: 0.580, trackT: 0.58 },
  { paintingId: 'painting-6',  scrollStart: 0.615, scrollEnd: 0.665, captionInStart: 0.617, captionOutEnd: 0.663, trackT: 0.66 },
  { paintingId: 'painting-7',  scrollStart: 0.700, scrollEnd: 0.750, captionInStart: 0.702, captionOutEnd: 0.748, trackT: 0.74 },
  { paintingId: 'painting-8',  scrollStart: 0.785, scrollEnd: 0.835, captionInStart: 0.787, captionOutEnd: 0.833, trackT: 0.82 },
  { paintingId: 'painting-9',  scrollStart: 0.865, scrollEnd: 0.915, captionInStart: 0.867, captionOutEnd: 0.913, trackT: 0.90 },
  { paintingId: 'painting-10', scrollStart: 0.948, scrollEnd: 1.000, captionInStart: 0.950, captionOutEnd: 1.000, trackT: 1.00 },
];

interface Segment {
  s0: number;
  s1: number;
  t0: number;
  t1: number;
}

const TRACK_SEGMENTS: Segment[] = [
  { s0: 0.000, s1: 0.185, t0: 0.00, t1: 0.26 },
  { s0: 0.185, s1: 0.235, t0: 0.26, t1: 0.26 }, // HOLD 01
  { s0: 0.235, s1: 0.270, t0: 0.26, t1: 0.34 },
  { s0: 0.270, s1: 0.320, t0: 0.34, t1: 0.34 }, // HOLD 02
  { s0: 0.320, s1: 0.355, t0: 0.34, t1: 0.42 },
  { s0: 0.355, s1: 0.405, t0: 0.42, t1: 0.42 }, // HOLD 03
  { s0: 0.405, s1: 0.440, t0: 0.42, t1: 0.50 },
  { s0: 0.440, s1: 0.490, t0: 0.50, t1: 0.50 }, // HOLD 04
  { s0: 0.490, s1: 0.528, t0: 0.50, t1: 0.58 },
  { s0: 0.528, s1: 0.582, t0: 0.58, t1: 0.58 }, // HOLD 05 (Tutu centerpiece)
  { s0: 0.582, s1: 0.615, t0: 0.58, t1: 0.66 },
  { s0: 0.615, s1: 0.665, t0: 0.66, t1: 0.66 }, // HOLD 06
  { s0: 0.665, s1: 0.700, t0: 0.66, t1: 0.74 },
  { s0: 0.700, s1: 0.750, t0: 0.74, t1: 0.74 }, // HOLD 07
  { s0: 0.750, s1: 0.785, t0: 0.74, t1: 0.82 },
  { s0: 0.785, s1: 0.835, t0: 0.82, t1: 0.82 }, // HOLD 08
  { s0: 0.835, s1: 0.865, t0: 0.82, t1: 0.90 },
  { s0: 0.865, s1: 0.915, t0: 0.90, t1: 0.90 }, // HOLD 09
  { s0: 0.915, s1: 0.948, t0: 0.90, t1: 1.00 }, // Glide through East Portal into Nok Room
  { s0: 0.948, s1: 1.000, t0: 1.00, t1: 1.00 }, // HOLD 10 (Nok Terracotta Sculpture Room)
];

export function remapScrollToTrack(s: number): number {
  const clamped = Math.max(0, Math.min(1, s));
  for (let i = 0; i < TRACK_SEGMENTS.length; i++) {
    const seg = TRACK_SEGMENTS[i];
    if (clamped <= seg.s1 || i === TRACK_SEGMENTS.length - 1) {
      if (seg.s1 === seg.s0) return seg.t1;
      const local = (clamped - seg.s0) / (seg.s1 - seg.s0);
      return seg.t0 + (seg.t1 - seg.t0) * local;
    }
  }
  return 1;
}

export function getActivePaintingForScroll(s: number): ArtworkId | null {
  for (const zone of HOLD_ZONES) {
    if (s >= zone.captionInStart && s <= zone.captionOutEnd) {
      return zone.paintingId;
    }
  }
  return null;
}

export function getActiveWaypointForScroll(s: number): WaypointId {
  for (const wp of WAYPOINTS) {
    if (s >= wp.range[0] && s < wp.range[1]) {
      return wp.id;
    }
  }
  return 'painting-10';
}

/**
 * Full 10-work 3D gallery circuit CatmullRomCurve3:
 * Exterior Plaza -> Glass Portal -> Luminous Lobby -> Main Gallery Hall
 * -> West Wall (01 Onabolu, 02 Okeke, 03 Grillo, 04 Onobrakpeya)
 * -> North Sanctuary Centerpiece (05 Enwonwu 'Tutu')
 * -> East Wall (06 Udechukwu, 07 Twins Seven-Seven, 08 Nike Davies-Okundaye, 09 Akunyili Crosby)
 * -> Bronze Threshold Portal -> Dedicated Nok Culture Terracotta Sculpture Room (10).
 */
export function createCameraCurves() {
  const positionPoints = [
    new THREE.Vector3(-2.6, 1.95, 27.2),   // 0: Exterior Hero
    new THREE.Vector3(-4.0, 1.80, 20.2),   // 1: Approaching planters & overhang
    new THREE.Vector3(-4.5, 1.72, 12.2),   // 2: Glass entrance portal
    new THREE.Vector3(-4.0, 1.74, 5.2),    // 3: Vestibule into bright atrium lobby
    new THREE.Vector3(-0.8, 1.85, -1.6),   // 4: Lobby approaching gallery threshold
    new THREE.Vector3(-1.6, 2.05, -8.5),   // 5: Wide establishing reveal of bright gallery hall
    new THREE.Vector3(-4.95, 2.18, -13.0), // 6: HOLD 01 (Aina Onabolu)
    new THREE.Vector3(-5.05, 2.18, -16.5), // 7: Transit 01 -> 02
    new THREE.Vector3(-5.15, 2.18, -20.0), // 8: HOLD 02 (Uche Okeke)
    new THREE.Vector3(-5.05, 2.18, -23.5), // 9: Transit 02 -> 03
    new THREE.Vector3(-4.90, 2.18, -27.0), // 10: HOLD 03 (Yusuf Grillo)
    new THREE.Vector3(-5.05, 2.18, -30.5), // 11: Transit 03 -> 04
    new THREE.Vector3(-5.10, 2.18, -34.0), // 12: HOLD 04 (Bruce Onobrakpeya)
    new THREE.Vector3(-2.60, 2.30, -32.2), // 13: Graceful arc turning to North Sanctuary
    new THREE.Vector3(0.00, 2.40, -31.8),  // 14: HOLD 05 (Ben Enwonwu — Tutu centerpiece)
    new THREE.Vector3(2.80, 2.30, -32.2),  // 15: Graceful arc turning to East Gallery
    new THREE.Vector3(5.10, 2.18, -34.0),  // 16: HOLD 06 (Obiora Udechukwu)
    new THREE.Vector3(5.05, 2.18, -30.5),  // 17: Transit 06 -> 07
    new THREE.Vector3(5.05, 2.18, -27.0),  // 18: HOLD 07 (Twins Seven-Seven)
    new THREE.Vector3(5.05, 2.18, -23.5),  // 19: Transit 07 -> 08
    new THREE.Vector3(5.05, 2.18, -20.0),  // 20: HOLD 08 (Nike Davies-Okundaye)
    new THREE.Vector3(5.05, 2.18, -16.5),  // 21: Transit 08 -> 09
    new THREE.Vector3(5.05, 2.18, -13.0),  // 22: HOLD 09 (Njideka Akunyili Crosby)
    new THREE.Vector3(7.40, 1.98, -8.2),   // 23: Approaching Nok Room bronze doorway (z = -8.2)
    new THREE.Vector3(10.6, 1.92, -8.2),   // 24: Crossing into Nok Culture Sculpture Room
    new THREE.Vector3(13.2, 1.88, -8.2),   // 25: HOLD 10 (Nok Terracotta Sculpture Room)
  ];

  const lookAtPoints = [
    new THREE.Vector3(1.8, 3.1, 11.4),     // 0: Cantilever, warm soffit & reflecting pool
    new THREE.Vector3(-4.1, 2.15, 10.0),   // 1: Unobstructed glass entrance portal with planters to right
    new THREE.Vector3(-4.4, 1.9, 2.0),     // 2: Straight into lobby
    new THREE.Vector3(-0.6, 2.2, -6.5),    // 3: Grand bronze gallery threshold
    new THREE.Vector3(0.0, 2.45, -34.0),   // 4: Sightline down hall to Tutu centerpiece
    new THREE.Vector3(-2.8, 2.25, -24.0),  // 5: Wide gallery view
    new THREE.Vector3(-9.72, 2.22, -13.0), // 6: HOLD 01 dead-center
    new THREE.Vector3(-9.72, 2.22, -16.5), // 7: Transit
    new THREE.Vector3(-9.72, 2.22, -20.0), // 8: HOLD 02 dead-center
    new THREE.Vector3(-9.72, 2.22, -23.5), // 9: Transit
    new THREE.Vector3(-9.72, 2.22, -27.0), // 10: HOLD 03 dead-center
    new THREE.Vector3(-9.72, 2.22, -30.5), // 11: Transit
    new THREE.Vector3(-9.72, 2.22, -34.0), // 12: HOLD 04 dead-center
    new THREE.Vector3(-5.0, 2.42, -36.5),  // 13: Turn toward North wall
    new THREE.Vector3(0.0, 2.46, -37.62),  // 14: HOLD 05 dead-center (Tutu)
    new THREE.Vector3(5.0, 2.36, -36.0),   // 15: Turn toward East wall
    new THREE.Vector3(9.72, 2.22, -34.0),  // 16: HOLD 06 dead-center
    new THREE.Vector3(9.72, 2.22, -30.5),  // 17: Transit
    new THREE.Vector3(9.72, 2.22, -27.0),  // 18: HOLD 07 dead-center
    new THREE.Vector3(9.72, 2.22, -23.5),  // 19: Transit
    new THREE.Vector3(9.72, 2.22, -20.0),  // 20: HOLD 08 dead-center
    new THREE.Vector3(9.72, 2.22, -16.5),  // 21: Transit
    new THREE.Vector3(9.72, 2.22, -13.0),  // 22: HOLD 09 dead-center
    new THREE.Vector3(14.0, 1.85, -8.2),   // 23: Looking through doorway into Nok Room
    new THREE.Vector3(16.8, 1.72, -8.2),   // 24: Entering Nok Sanctuary
    new THREE.Vector3(16.8, 1.66, -8.2),   // 25: HOLD 10 dead-center on Nok Terracotta Head
  ];

  // Exact alignment with HOLD_ZONES trackT values:
  // Holds at indices: 6(0.26), 8(0.34), 10(0.42), 12(0.50), 14(0.58), 16(0.66), 18(0.74), 20(0.82), 22(0.90), 25(1.00)
  const keyTimes = [
    0.00, 0.045, 0.09, 0.135, 0.18, 0.22,
    0.26, 0.30, 0.34, 0.38, 0.42, 0.46, 0.50,
    0.54, 0.58, 0.62, 0.66, 0.70, 0.74, 0.78,
    0.82, 0.86, 0.90, 0.935, 0.97, 1.00,
  ];

  const posCurve = new THREE.CatmullRomCurve3(positionPoints, false, 'centripetal', 0.5);
  const lookCurve = new THREE.CatmullRomCurve3(lookAtPoints, false, 'centripetal', 0.5);

  const mapTrackToCurveU = (trackT: number): number => {
    const t = Math.max(0, Math.min(1, trackT));
    const n = keyTimes.length - 1;
    for (let i = 0; i < n; i++) {
      if (t <= keyTimes[i + 1] || i === n - 1) {
        const local = (t - keyTimes[i]) / (keyTimes[i + 1] - keyTimes[i] || 1);
        return (i + local) / n;
      }
    }
    return 1;
  };

  return { posCurve, lookCurve, mapTrackToCurveU };
}
