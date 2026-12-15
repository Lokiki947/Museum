export type ArtworkId =
  | 'painting-1'
  | 'painting-2'
  | 'painting-3'
  | 'painting-4'
  | 'painting-5'
  | 'painting-6'
  | 'painting-7'
  | 'painting-8'
  | 'painting-9'
  | 'painting-10';

export type ArtworkCategory =
  | 'Early Modernism'
  | 'Modernist Painting'
  | 'Zaria & Uli'
  | 'Printmaking'
  | 'Osogbo School'
  | 'Textile & Adire'
  | 'Contemporary'
  | 'Nok Terracotta';

export type ProceduralPreset =
  | 'aina-onabolu'
  | 'uche-okeke'
  | 'yusuf-grillo'
  | 'bruce-onobrakpeya'
  | 'ben-enwonwu-tutu'
  | 'obiora-udechukwu'
  | 'twins-seven-seven'
  | 'nike-davies-okundaye'
  | 'njideka-akunyili-crosby'
  | 'nok-terracotta';

export type WallSide = 'west' | 'north' | 'east' | 'sculpture-room';

export type FrameFinish = 'walnut' | 'brass' | 'obsidian' | 'bronze';

export interface Artwork {
  id: ArtworkId;
  waypointId: ArtworkId;
  index: number;
  code: string;
  title: string;
  artist: string;
  artistOrigin: string;
  year: string;
  category: ArtworkCategory;
  medium: string;
  dimensionsLabel: string;
  roomLabel: string;
  wallSide: WallSide;
  frameFinish: FrameFinish;
  worldSize: [widthMeters: number, heightMeters: number];
  wallPosition: [x: number, y: number, z: number];
  wallRotationY: number;
  floorMarkerPos: [x: number, z: number];
  floorMarkerRotY: number;
  spotPosition: [x: number, y: number, z: number];
  description: string;
  curatorialNote: string;
  provenance: string;
  /**
   * Swap-in path for real estate-cleared image files later (e.g. '/artworks/tutu.webp').
   * When omitted, the deterministic procedural CanvasTexture interpretive study runs.
   */
  imageSrc?: string;
  proceduralPreset: ProceduralPreset;
  isSculptureRoom?: boolean;
}

export const ARTWORK_CATEGORIES: Array<'All' | ArtworkCategory> = [
  'All',
  'Early Modernism',
  'Modernist Painting',
  'Zaria & Uli',
  'Printmaking',
  'Osogbo School',
  'Textile & Adire',
  'Contemporary',
  'Nok Terracotta',
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'painting-1',
    waypointId: 'painting-1',
    index: 1,
    code: '01',
    title: 'Early 20th-Century Naturalistic Portrait',
    artist: 'Aina Onabolu',
    artistOrigin: 'Ijebu-Ode & Lagos, Nigeria',
    year: 'c. 1920s',
    category: 'Early Modernism',
    medium: 'Oil on canvas · Interpretive curatorial study',
    dimensionsLabel: '122 × 154 cm',
    roomLabel: 'West Gallery · Work 01 of 10',
    wallSide: 'west',
    frameFinish: 'walnut',
    worldSize: [1.74, 2.18],
    wallPosition: [-9.72, 2.22, -13.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -13.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -13.0],
    description:
      'The pioneer of modern Nigerian painting, Onabolu established academic naturalism and dignified formal portraiture in Lagos, providing the museum’s historical starting point.',
    curatorialNote:
      'Self-taught before studying in London and Paris, Onabolu championed rigorous tonal modelling, anatomy, and formal art education across Nigerian schools. Verify specific portrait title and date with estate archives prior to final publication.',
    provenance: 'Historical Starting Point · Estate / Archive Verification Pending',
    proceduralPreset: 'aina-onabolu',
  },
  {
    id: 'painting-2',
    waypointId: 'painting-2',
    index: 2,
    code: '02',
    title: 'Ana Mmuo (Land of the Dead) Series',
    artist: 'Uche Okeke',
    artistOrigin: 'Nimo & Zaria, Nigeria',
    year: 'Early 1960s',
    category: 'Zaria & Uli',
    medium: 'Pen, ink, and wash on paper · Interpretive curatorial study',
    dimensionsLabel: '180 × 140 cm',
    roomLabel: 'West Gallery · Work 02 of 10',
    wallSide: 'west',
    frameFinish: 'obsidian',
    worldSize: [2.22, 1.76],
    wallPosition: [-9.72, 2.22, -20.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -20.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -20.0],
    description:
      'Ink drawings rooted in the Zaria Art Society’s "Natural Synthesis", weaving lyrical Igbo uli linework and ancestral mythology into bold modernist rhythm.',
    curatorialNote:
      'Okeke transformed traditional Igbo women’s mural and body drawing (uli) into sinuous, calligraphic graphic compositions full of poetic negative space. Verify exact sheet title and accession date with the estate.',
    provenance: 'Zaria Art Society Archive · Estate Verification Pending',
    proceduralPreset: 'uche-okeke',
  },
  {
    id: 'painting-3',
    waypointId: 'painting-3',
    index: 3,
    code: '03',
    title: 'Musicians & Mother-and-Child (Blue-Green Study)',
    artist: 'Yusuf Grillo',
    artistOrigin: 'Lagos, Nigeria',
    year: '1960s–1970s',
    category: 'Modernist Painting',
    medium: 'Oil on board · Interpretive curatorial study',
    dimensionsLabel: '148 × 182 cm',
    roomLabel: 'West Gallery · Work 03 of 10',
    wallSide: 'west',
    frameFinish: 'walnut',
    worldSize: [1.84, 2.22],
    wallPosition: [-9.72, 2.22, -27.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -27.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -27.0],
    description:
      'Calm, geometric figures of Yoruba musicians and mother-and-child rendered in Grillo’s unmistakable stained-glass harmonies of indigo, cobalt, and serene viridian.',
    curatorialNote:
      'Fusing elongated sculptural proportions from Yoruba woodcarving with disciplined faceted light planes, Grillo’s palette brings quiet architectural poise to the West Gallery. Verify specific work title and date with the estate.',
    provenance: 'Lagos Modernist Collection · Estate Verification Pending',
    proceduralPreset: 'yusuf-grillo',
  },
  {
    id: 'painting-4',
    waypointId: 'painting-4',
    index: 4,
    code: '04',
    title: 'Sahelian Masquerades (Plastograph Series)',
    artist: 'Bruce Onobrakpeya',
    artistOrigin: 'Agbarha-Otor & Lagos, Nigeria',
    year: '1980s',
    category: 'Printmaking',
    medium: 'Deep-etched plastograph print on paper · Interpretive curatorial study',
    dimensionsLabel: '192 × 144 cm',
    roomLabel: 'West Gallery · Work 04 of 10',
    wallSide: 'west',
    frameFinish: 'bronze',
    worldSize: [2.32, 1.76],
    wallPosition: [-9.72, 2.22, -34.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -34.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -34.0],
    description:
      'Executed in Onobrakpeya’s pioneering plastograph printmaking technique, layering embossed linear relief, warm ochre, deep cobalt, and ceremonial masquerade iconography.',
    curatorialNote:
      'Invented through experimental engraving on epoxy-resin plates, the plastograph imparts sculptural depth and saturated mineral colour unmatched in modern West African printmaking. Verify edition title and date with the artist’s studio.',
    provenance: 'Bruce Onobrakpeya Foundation Reference · Studio Verification Pending',
    proceduralPreset: 'bruce-onobrakpeya',
  },
  {
    id: 'painting-5',
    waypointId: 'painting-5',
    index: 5,
    code: '05',
    title: 'Tutu (Portrait of Princess Adetutu Ademiluyi)',
    artist: 'Ben Enwonwu',
    artistOrigin: 'Onitsha & Lagos, Nigeria',
    year: 'Early 1970s',
    category: 'Modernist Painting',
    medium: 'Oil on canvas · Interpretive curatorial centerpiece',
    dimensionsLabel: '175 × 230 cm',
    roomLabel: 'North Sanctuary Centerpiece · Work 05 of 10',
    wallSide: 'north',
    frameFinish: 'brass',
    worldSize: [2.08, 2.66],
    wallPosition: [0, 2.46, -37.62],
    wallRotationY: 0,
    floorMarkerPos: [0, -32.4],
    floorMarkerRotY: Math.PI / 2,
    spotPosition: [0, 5.6, -33.2],
    description:
      'Widely celebrated as Nigeria’s most iconic modern painting, Enwonwu’s serene portrait of Ife royal Princess Adetutu Ademiluyi anchors the North Sanctuary Wall as the museum’s centerpiece.',
    curatorialNote:
      'Painted in three versions during the early 1970s as a symbol of post-war reconciliation and cultural dignity, the portrait balances classical composure with luminous lapis-blue and golden-ochre grace. Verify exact version date and licensing with the Ben Enwonwu Foundation.',
    provenance: 'North Sanctuary Centerpiece · Ben Enwonwu Estate Verification Pending',
    proceduralPreset: 'ben-enwonwu-tutu',
  },
  {
    id: 'painting-6',
    waypointId: 'painting-6',
    index: 6,
    code: '06',
    title: 'Our Earth Wails (Uli Drawing Series)',
    artist: 'Obiora Udechukwu',
    artistOrigin: 'Onitsha & Nsukka, Nigeria',
    year: '1970s–1980s',
    category: 'Zaria & Uli',
    medium: 'Ink, brush, and earth wash on paper · Interpretive curatorial study',
    dimensionsLabel: '185 × 142 cm',
    roomLabel: 'East Gallery · Work 06 of 10',
    wallSide: 'east',
    frameFinish: 'obsidian',
    worldSize: [2.26, 1.76],
    wallPosition: [9.72, 2.22, -34.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -34.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -34.0],
    description:
      'Commanding Nsukka-school line work fusing Igbo uli elegance with incisive social poetry—sweeping calligraphic strokes, sparse voids, and resonant earth-wash horizons.',
    curatorialNote:
      'A pivotal mentor of the Nsukka art movement, Udechukwu distills human endurance and ecological lament into disciplined, musical brushwork. Verify exact title and date with the artist’s gallery.',
    provenance: 'Nsukka School Collection · Gallery Verification Pending',
    proceduralPreset: 'obiora-udechukwu',
  },
  {
    id: 'painting-7',
    waypointId: 'painting-7',
    index: 7,
    code: '07',
    title: 'Yoruba Mythology (Osogbo Cosmology)',
    artist: 'Twins Seven-Seven',
    artistOrigin: 'Ijara & Osogbo, Nigeria',
    year: '1970s',
    category: 'Osogbo School',
    medium: 'Dense ink, gouache, and etched line on board · Interpretive curatorial study',
    dimensionsLabel: '190 × 150 cm',
    roomLabel: 'East Gallery · Work 07 of 10',
    wallSide: 'east',
    frameFinish: 'bronze',
    worldSize: [2.32, 1.84],
    wallPosition: [9.72, 2.22, -27.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -27.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -27.0],
    description:
      'Bursting with exuberant Yoruba folklore, sacred birds, crowned forest spirits, and intricate stippled patterns—offering a vivid rhythmic contrast to the calmer minimalist canvases.',
    curatorialNote:
      'Emerging from the famed Mbari Mbayo workshops of Osogbo, Twins Seven-Seven (Prince Taiwo Olaniyi Oyewale-Toyeje Oyelale Osuntoki) filled every millimeter with musical storytelling and jewel-toned vitality. Verify specific work title and date with estate archives.',
    provenance: 'Osogbo Workshop Archive · Estate Verification Pending',
    proceduralPreset: 'twins-seven-seven',
  },
  {
    id: 'painting-8',
    waypointId: 'painting-8',
    index: 8,
    code: '08',
    title: 'Adire & Batik Textile Composition',
    artist: 'Nike Davies-Okundaye',
    artistOrigin: 'Ogidi, Osogbo & Lagos, Nigeria',
    year: 'Contemporary',
    category: 'Textile & Adire',
    medium: 'Hand-dyed natural indigo Adire and hot-wax batik on cotton · Interpretive study',
    dimensionsLabel: '185 × 164 cm',
    roomLabel: 'East Gallery · Work 08 of 10',
    wallSide: 'east',
    frameFinish: 'brass',
    worldSize: [2.18, 1.92],
    wallPosition: [9.72, 2.22, -20.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -20.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -20.0],
    description:
      'Bringing living Nigerian textile mastery onto the gallery wall through fermented indigo Adire Eleko geometry, wax-resist batik medallions, and ancestral Yoruba cloth symbols.',
    curatorialNote:
      'Championing women’s textile guilds across Osogbo, Ogidi, and Lagos, Davies-Okundaye preserves centuries-old resist-dye vocabularies while celebrating joyous contemporary colour. Verify specific piece title and date with Nike Art Gallery.',
    provenance: 'Nike Art Centre Reference · Gallery Verification Pending',
    proceduralPreset: 'nike-davies-okundaye',
  },
  {
    id: 'painting-9',
    waypointId: 'painting-9',
    index: 9,
    code: '09',
    title: 'Nwantinti (Layered Domestic Interior)',
    artist: 'Njideka Akunyili Crosby',
    artistOrigin: 'Enugu, Nigeria & Los Angeles',
    year: 'Contemporary',
    category: 'Contemporary',
    medium: 'Acrylic, pastel, coloured pencil, and photo-transfer collage on paper · Interpretive study',
    dimensionsLabel: '196 × 154 cm',
    roomLabel: 'East Gallery · Work 09 of 10',
    wallSide: 'east',
    frameFinish: 'walnut',
    worldSize: [2.34, 1.84],
    wallPosition: [9.72, 2.22, -13.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -13.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -13.0],
    description:
      'A deeply intimate contemporary interior blending quiet domestic architecture, floral textiles, and layered photo-transfer memory across Nigerian and diasporic everyday life.',
    curatorialNote:
      'Known for meticulous acetone photo-transfers layered beneath serene acrylic and pastel washes, Akunyili Crosby anchors the museum’s bridge into global 21st-century Nigerian painting. Verify specific exhibition work and date with the artist’s gallery.',
    provenance: 'Contemporary Wing · Artist Gallery Verification Pending',
    proceduralPreset: 'njideka-akunyili-crosby',
  },
  {
    id: 'painting-10',
    waypointId: 'painting-10',
    index: 10,
    code: '10',
    title: 'Terracotta Heads & Figures (Pierced-Eye Sculpture Room)',
    artist: 'Nok Culture',
    artistOrigin: 'Central Nigeria (Kaduna & Jos Plateau)',
    year: 'c. 500 BCE – 200 CE',
    category: 'Nok Terracotta',
    medium: 'Hand-built fired terracotta clay · Dedicated 3D Sculpture Sanctuary',
    dimensionsLabel: 'Elongated head & companion figures · 2,000+ years old',
    roomLabel: 'Nok Terracotta Sculpture Room · Room 10 of 10',
    wallSide: 'sculpture-room',
    frameFinish: 'bronze',
    worldSize: [1.9, 2.1],
    wallPosition: [16.8, 1.75, -8.2],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [13.8, -8.2],
    floorMarkerRotY: 0,
    spotPosition: [15.4, 5.2, -8.2],
    description:
      'Housed in a dedicated sculpture room over two millennia in the making—featuring Nok terracotta’s unmistakable elongated heads, pierced triangular eyes, elaborate coiffure buns, and beaded collars.',
    curatorialNote:
      'Among the oldest known figurative terracotta traditions in sub-Saharan Africa (dating over 2,000 years ago), Nok sculpture connects Nigeria’s deep ancient sculptural mastery directly to its modern and contemporary visual lineage. Verify loan provenance with National Commission for Museums and Monuments (NCMM) archives.',
    provenance: 'Dedicated Ancient Sculpture Sanctuary · NCMM Provenance Verification Pending',
    proceduralPreset: 'nok-terracotta',
    isSculptureRoom: true,
  },
];

export const ARTWORK_MAP: Record<ArtworkId, Artwork> = {
  'painting-1': ARTWORKS[0],
  'painting-2': ARTWORKS[1],
  'painting-3': ARTWORKS[2],
  'painting-4': ARTWORKS[3],
  'painting-5': ARTWORKS[4],
  'painting-6': ARTWORKS[5],
  'painting-7': ARTWORKS[6],
  'painting-8': ARTWORKS[7],
  'painting-9': ARTWORKS[8],
  'painting-10': ARTWORKS[9],
};
