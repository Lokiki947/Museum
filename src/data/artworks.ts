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
  | 'Wood Relief & Print'
  | 'Fabric & Collage'
  | 'Drawing & Pastel'
  | 'Contemporary'
  | 'Heritage Sculptures';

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

export interface HeritageSculpture {
  id: string;
  code: string;
  title: string;
  culture: string;
  region: string;
  era: string;
  material: string;
  imageSrc: string;
  /**
   * Optional real photogrammetry / sculpted 3D mesh URL (.glb).
   * We never approximate museum sculptures with crude code primitives;
   * until a real 3D scan (.glb) is attached, each vitrine presents the
   * archival museum plate cleanly under glass.
   */
  glbSrc?: string;
  summary: string;
  history: string;
}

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
  imageSrc?: string;
  proceduralPreset: ProceduralPreset;
  isSculptureRoom?: boolean;
}

export const ARTWORK_CATEGORIES: Array<'All' | ArtworkCategory> = [
  'All',
  'Early Modernism',
  'Modernist Painting',
  'Fabric & Collage',
  'Drawing & Pastel',
  'Wood Relief & Print',
  'Contemporary',
  'Heritage Sculptures',
];

export const HERITAGE_SCULPTURES: HeritageSculpture[] = [
  {
    id: 'nok-seated',
    code: 'S1',
    title: 'Seated Terracotta Figure',
    culture: 'Nok Culture',
    region: 'Northern Nigeria · Kaduna (Old Zaria Province)',
    era: 'c. 500 BCE – 200 CE',
    material: 'Fired reddish-brown terracotta clay',
    imageSrc: '/assets/aistudio/image_1834e210.png',
    summary:
      'One of sub-Saharan Africa’s oldest figurative traditions—discovered in alluvial tin deposits near the village of Nok in present-day Kaduna State.',
    history:
      'Moulded from clay and hardened by fire into warm reddish-brown terracotta, Nok sculptures depict highly stylised human and animal figures ranging from ten centimetres to over one metre tall, distinguished by elongated heads, pierced triangular eyes, elaborate braided coiffures, and contemplative posture.',
  },
  {
    id: 'ife-bronze-head',
    code: 'S2',
    title: 'Bronze Head of an Oni (Crowned Royal Portrait)',
    culture: 'Ife Art · Yoruba',
    region: 'Western Nigeria · Ile-Ife, Osun State',
    era: '12th – 15th Century',
    material: 'Lost-wax cast copper alloy (bronze)',
    imageSrc: '/assets/aistudio/image_02be217e.png',
    summary:
      'Celebrated across world art history for its serene, lifelike naturalism—created in Ile-Ife, the ancestral and spiritual home of the Yoruba people.',
    history:
      'Cast via the lost-wax (cire perdue) method with fine parallel facial striations, small attachment holes around the mouth and jawline, and a beaded plume crown, Ife bronze heads commemorate the Oni and court nobility with poised classical proportion.',
  },
  {
    id: 'benin-idia-ivory',
    code: 'S3',
    title: 'Queen Mother Idia Ivory Mask (The Festac Mask)',
    culture: 'Kingdom of Benin · Edo',
    region: 'Southern Nigeria · Benin City, Edo State',
    era: '16th Century',
    material: 'Carved elephant ivory with iron and copper inlays',
    imageSrc: '/assets/aistudio/image_b911a3fc.png',
    summary:
      'Carved in honour of Iyoba Idia, mother of Oba Esigie, and adopted globally as the iconic emblem of FESTAC ’77 in Lagos.',
    history:
      'Worn at the Oba’s waist during ancestral ceremonies, this delicate pendant mask features a tiara of carved Portuguese heads and mudfish symbols signifying trade, diplomacy, and spiritual sovereignty in the Benin court.',
  },
  {
    id: 'benin-idia-bronze',
    code: 'S4',
    title: 'Commemorative Bronze Head of Queen Mother Idia',
    culture: 'Kingdom of Benin · Edo',
    region: 'Southern Nigeria · Benin City, Edo State',
    era: 'Early 16th Century',
    material: 'Cast brass with iron-inlaid scarification marks',
    imageSrc: '/assets/aistudio/image_c6da6218.png',
    summary:
      'Recognised by its curved, reticulated conical coral-bead headdress (ukpe-okhue, "parrot’s beak"), created for the royal altar of the first Iyoba.',
    history:
      'Benin court brass-casters worked exclusively for the Oba under royal guilds. Queen Idia’s bronze heads memorialise her political counsel and spiritual strength during Oba Esigie’s reign.',
  },
  {
    id: 'igbo-ukwu-vessel',
    code: 'S5',
    title: 'Bronze Roped Pot on a Stand',
    culture: 'Igbo-Ukwu Art · Igbo',
    region: 'Eastern Nigeria · Anambra State',
    era: 'c. 9th Century CE',
    material: 'Leaded bronze cast via lost-wax technique',
    imageSrc: '/assets/aistudio/image_f9294053.png',
    summary:
      'Unearthed in 1938 by Isaiah Anozie while digging a cistern in Igbo-Ukwu, revealing one of the most intricate bronze-casting traditions on Earth.',
    history:
      'Cast as a ceremonial water vessel encased in an open-work net of finely knotted bronze rope resting on a circular pedestal, the Igbo-Ukwu bronzes demonstrate extraordinary metallurgical sophistication over a thousand years ago.',
  },
  {
    id: 'benin-oba-lattice',
    code: 'S6',
    title: 'Memorial Bronze Head of an Oba',
    culture: 'Kingdom of Benin · Edo',
    region: 'Southern Nigeria · Benin City, Edo State',
    era: 'c. 1575 – 1625',
    material: 'Cast copper alloy (brass)',
    imageSrc: '/assets/aistudio/image_f455bbd1.png',
    summary:
      'A royal ancestral altar head crowned with an open-lattice coral bead cap and high neck rings symbolising the sacred authority of the Oba.',
    history:
      'Placed on earthen royal altars inside the Oba’s palace, Benin commemorative heads supported carved ivory tusks inscribed with historical narratives of the dynasty.',
  },
  {
    id: 'benin-oba-flanged',
    code: 'S7',
    title: 'Royal Head with Tall Coral Collar & Flanged Base',
    culture: 'Kingdom of Benin · Edo',
    region: 'Southern Nigeria · Benin City, Edo State',
    era: '17th – 18th Century',
    material: 'Cast brass',
    imageSrc: '/assets/aistudio/image_b0d7402f.png',
    summary:
      'A late-period Benin commemorative head distinguished by heavy winged coral regalia, towering beaded chin collar, and a broad relief-cast base flange.',
    history:
      'Later Benin royal heads grew increasingly monumental and richly cast in thick brass, celebrating the enduring abundance and ceremonial grandeur of the Edo kingdom.',
  },
  {
    id: 'ijo-forest-spirit',
    code: 'S8',
    title: 'Seven-Headed Forest Spirit Figure',
    culture: 'Ijo (Ijaw) Art',
    region: 'Niger Delta, Southern Nigeria',
    era: '19th – Early 20th Century',
    material: 'Carved hardwood with ritual pigment patina',
    imageSrc: '/assets/aistudio/image_8a63d122.png',
    summary:
      'An extraordinary multi-headed shrine sculpture crowned with seven faces—fourteen watchful eyes embodying supernatural vigilance across land and creek.',
    history:
      'Carved from a single block of dense Delta timber, Ijo spirit figures honour protective water and forest deities (Owu and Bou-oru) that govern community harmony and safe passage.',
  },
  {
    id: 'yoruba-agere-ifa',
    code: 'S9',
    title: 'Agere Ifa (Kneeling Mother & Children Divination Bowl)',
    culture: 'Yoruba Woodcarving',
    region: 'Western Nigeria · Yoruba Kingdoms',
    era: '19th – Early 20th Century',
    material: 'Carved polychrome wood with indigo & ochre pigments',
    imageSrc: '/assets/aistudio/image_f1cc1463.png',
    summary:
      'A masterfully sculpted Ifa divination vessel depicting a kneeling Yoruba mother carrying her children while supporting the sacred palm-nut bowl.',
    history:
      'Used by Babalawo priests to house the sixteen sacred ikin palm nuts of Orunmila, Agere Ifa carvings honour maternal generosity, continuity of lineage, and spiritual wisdom.',
  },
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
    medium: 'Oil on canvas · Historical lineage study',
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
      'The pioneer of modern Nigerian painting, Aina Onabolu introduced rigorous academic naturalism and formal portraiture to Lagos—opening the museum’s historical journey.',
    curatorialNote:
      'Self-taught before training in London and Paris, Onabolu championed anatomy, tonal modelling, and structured art education across Nigerian schools, laying the foundation for every modern and contemporary generation that followed.',
    provenance: 'Historical Starting Point · Modern Nigerian Art Lineage',
    proceduralPreset: 'aina-onabolu',
  },
  {
    id: 'painting-2',
    waypointId: 'painting-2',
    index: 2,
    code: '02',
    title: 'Ankara Na-Nma',
    artist: 'Clement Mmaduako Nwafor',
    artistOrigin: 'Nigeria',
    year: '2016',
    category: 'Fabric & Collage',
    medium: 'Oil and vibrant Ankara fabric collage on canvas',
    dimensionsLabel: '148 × 182 cm',
    roomLabel: 'West Gallery · Work 02 of 10',
    wallSide: 'west',
    frameFinish: 'brass',
    worldSize: [1.84, 2.24],
    wallPosition: [-9.72, 2.22, -20.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -20.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -20.0],
    description:
      'Winner of First Place at the 5th National Visual Arts Competition (2016), celebrating the luminous beauty, identity, and cultural rhythm of Nigerian Ankara cloth.',
    curatorialNote:
      'Blending painterly chiaroscuro portraiture with authentic patterned textile collage, Nwafor turns Ankara fabric into living sculpture—honouring the confidence and poise of contemporary Nigerian womanhood.',
    provenance: '1st Place, 5th National Visual Arts Competition (2016)',
    imageSrc: '/assets/aistudio/image_00d1b147.png',
    proceduralPreset: 'nike-davies-okundaye',
  },
  {
    id: 'painting-3',
    waypointId: 'painting-3',
    index: 3,
    code: '03',
    title: 'Polo Players',
    artist: 'Sam Ebohon',
    artistOrigin: 'Lagos, Nigeria',
    year: 'Contemporary',
    category: 'Contemporary',
    medium: 'Oil and acrylic on canvas',
    dimensionsLabel: '198 × 144 cm',
    roomLabel: 'West Gallery · Work 03 of 10',
    wallSide: 'west',
    frameFinish: 'walnut',
    worldSize: [2.36, 1.72],
    wallPosition: [-9.72, 2.22, -27.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -27.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -27.0],
    description:
      'Thundering hooves and fractured bursts of ochre, cerulean, and crimson capture the kinetic velocity of polo horsemen sweeping across the turf.',
    curatorialNote:
      'Using bold geometric colour planes and dynamic calligraphic motion lines, Sam Ebohon distills rider, mallet, and galloping steed into an exhilarating symphony of speed and light.',
    provenance: 'Contemporary Nigerian Colourist Collection',
    imageSrc: '/assets/aistudio/image_2be69d3a.png',
    proceduralPreset: 'yusuf-grillo',
  },
  {
    id: 'painting-4',
    waypointId: 'painting-4',
    index: 4,
    code: '04',
    title: 'Compound Leaf',
    artist: 'Toyin Ojih Odutola',
    artistOrigin: 'Ile-Ife, Nigeria & New York',
    year: '2018',
    category: 'Drawing & Pastel',
    medium: 'Charcoal, soft pastel, and pencil on paper',
    dimensionsLabel: '196 × 138 cm',
    roomLabel: 'West Gallery · Work 04 of 10',
    wallSide: 'west',
    frameFinish: 'obsidian',
    worldSize: [2.34, 1.66],
    wallPosition: [-9.72, 2.22, -34.0],
    wallRotationY: Math.PI / 2,
    floorMarkerPos: [-6.1, -34.0],
    floorMarkerRotY: 0,
    spotPosition: [-6.6, 5.45, -34.0],
    description:
      'An intimate, psychologically charged profile study showcasing Ojih Odutola’s celebrated topographical mark-making—sold at Sotheby’s London in 2019 for nearly $600,000.',
    curatorialNote:
      'Rendered in layered charcoal, pastel, and graphite, every contour of skin, knit cap, and sunlit interior wall reveals a quiet narrative of aristocracy, interiority, and contemporary African portraiture.',
    provenance: 'Sotheby’s London Modern & Contemporary African Art Highlight (2019)',
    imageSrc: '/assets/aistudio/image_568e39fe.png',
    proceduralPreset: 'obiora-udechukwu',
  },
  {
    id: 'painting-5',
    waypointId: 'painting-5',
    index: 5,
    code: '05',
    title: 'Tutu (Portrait of Princess Adetutu Ademiluyi)',
    artist: 'Ben Enwonwu',
    artistOrigin: 'Onitsha & Lagos, Nigeria',
    year: '1974',
    category: 'Modernist Painting',
    medium: 'Oil on canvas · North Sanctuary Centerpiece',
    dimensionsLabel: '175 × 244 cm',
    roomLabel: 'North Sanctuary Centerpiece · Work 05 of 10',
    wallSide: 'north',
    frameFinish: 'brass',
    worldSize: [1.94, 2.68],
    wallPosition: [0, 2.46, -37.62],
    wallRotationY: 0,
    floorMarkerPos: [0, -32.4],
    floorMarkerRotY: Math.PI / 2,
    spotPosition: [0, 5.6, -33.2],
    description:
      'Often hailed as Africa’s Mona Lisa, Ben Enwonwu’s 1974 portrait of Ife royal Princess Adetutu Ademiluyi vanished for decades before resurfacing in a London flat and fetching £1.2 million at Bonhams in 2018.',
    curatorialNote:
      'Painted in three versions as a tender symbol of post-war reconciliation and Nigerian national renewal, Tutu commands the North Sanctuary Wall with serene gaze, draped sapphire cloth, and luminous chiaroscuro.',
    provenance: 'North Sanctuary Centerpiece · Bonhams London Record (2018)',
    imageSrc: '/assets/aistudio/image_fc237dfa.png',
    proceduralPreset: 'ben-enwonwu-tutu',
  },
  {
    id: 'painting-6',
    waypointId: 'painting-6',
    index: 6,
    code: '06',
    title: 'Bush Babes',
    artist: 'Njideka Akunyili Crosby',
    artistOrigin: 'Enugu, Nigeria & Los Angeles',
    year: '2017',
    category: 'Contemporary',
    medium: 'Acrylic, transfers, coloured pencil, and collage on paper',
    dimensionsLabel: '164 × 198 cm',
    roomLabel: 'East Gallery · Work 06 of 10',
    wallSide: 'east',
    frameFinish: 'walnut',
    worldSize: [1.88, 2.26],
    wallPosition: [9.72, 2.22, -34.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -34.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -34.0],
    description:
      'One of the highest-selling works by a contemporary Nigerian artist—fetching $3.3 million at Sotheby’s—weaving lush cassava foliage with photo-transferred memories of Nigeria.',
    curatorialNote:
      'Akunyili Crosby layers acrylic paint with acetone photo-transfers drawn from Nigerian pop culture, family albums, and archival press clippings, creating verdant botanical silhouettes alive with diasporic memory.',
    provenance: 'Sotheby’s Contemporary Art Evening Record ($3.3M)',
    imageSrc: '/assets/aistudio/image_0ecd345b.png',
    proceduralPreset: 'njideka-akunyili-crosby',
  },
  {
    id: 'painting-7',
    waypointId: 'painting-7',
    index: 7,
    code: '07',
    title: 'The Last Supper (Engraved Wood Relief Triptych)',
    artist: 'Bruce Onobrakpeya',
    artistOrigin: 'Agbarha-Otor & Lagos, Nigeria',
    year: '1960s – 1970s',
    category: 'Wood Relief & Print',
    medium: 'Deeply carved and patinaed hardwood relief triptych',
    dimensionsLabel: '264 × 158 cm',
    roomLabel: 'East Gallery · Work 07 of 10',
    wallSide: 'east',
    frameFinish: 'bronze',
    worldSize: [2.62, 1.60],
    wallPosition: [9.72, 2.22, -27.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -27.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -27.0],
    description:
      'A monumental carved triptych by the grandfather of modern Nigerian printmaking, reimagining the Last Supper within traditional West African ceremonial iconography and rhythmic relief.',
    curatorialNote:
      'A founding member of the Zaria Art Society and inventor of the plastograph technique, Onobrakpeya unites Christian liturgy with Urhobo and Benin visual motifs, catching raking museum light across every chiselled ridge.',
    provenance: 'Bruce Onobrakpeya Sacred Commissions Series',
    imageSrc: '/assets/aistudio/image_c112a997.png',
    proceduralPreset: 'bruce-onobrakpeya',
  },
  {
    id: 'painting-8',
    waypointId: 'painting-8',
    index: 8,
    code: '08',
    title: 'Something Split and New',
    artist: 'Njideka Akunyili Crosby',
    artistOrigin: 'Enugu, Nigeria & Los Angeles',
    year: 'Contemporary',
    category: 'Contemporary',
    medium: 'Acrylic, photo-transfer, coloured pencil, and collage on paper',
    dimensionsLabel: '198 × 154 cm',
    roomLabel: 'East Gallery · Work 08 of 10',
    wallSide: 'east',
    frameFinish: 'walnut',
    worldSize: [2.34, 1.82],
    wallPosition: [9.72, 2.22, -20.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -20.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -20.0],
    description:
      'A quiet, sun-warmed domestic interior celebrating the tender spaces where Nigerian heritage and modern global life seamlessly converge.',
    curatorialNote:
      'Framed doorways, patterned wax-print textiles, and ceramic vessels anchor an intimate dialogue between memory and home—bridging Enugu and the diaspora through delicate layered transfers.',
    provenance: 'Contemporary Nigerian Painting Wing',
    imageSrc: '/assets/aistudio/image_374963fa.png',
    proceduralPreset: 'njideka-akunyili-crosby',
  },
  {
    id: 'painting-9',
    waypointId: 'painting-9',
    index: 9,
    code: '09',
    title: 'The Last Supper (Triptych Print Edition)',
    artist: 'Bruce Onobrakpeya',
    artistOrigin: 'Agbarha-Otor & Lagos, Nigeria',
    year: '1960s – 1970s',
    category: 'Wood Relief & Print',
    medium: 'Deep-etched plastograph & relief print triptych on paper',
    dimensionsLabel: '258 × 156 cm',
    roomLabel: 'East Gallery · Work 09 of 10',
    wallSide: 'east',
    frameFinish: 'brass',
    worldSize: [2.56, 1.58],
    wallPosition: [9.72, 2.22, -13.0],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [6.1, -13.0],
    floorMarkerRotY: 0,
    spotPosition: [6.6, 5.45, -13.0],
    description:
      'The luminous printmaking counterpart to Onobrakpeya’s carved triptych—translating dense incised linework and royal Nigerian drapery onto crisp archival paper.',
    curatorialNote:
      'Displayed just before the bronze threshold into the Heritage Sculpture Sanctuary, this graphic triptych reveals how Nigeria’s modern masters translated centuries of carved wood and bronze relief into contemporary print.',
    provenance: 'Bruce Onobrakpeya Printmaking Archive',
    imageSrc: '/assets/aistudio/image_59759265.png',
    proceduralPreset: 'bruce-onobrakpeya',
  },
  {
    id: 'painting-10',
    waypointId: 'painting-10',
    index: 10,
    code: '10',
    title: 'Nigerian Traditional Sculptures Sanctuary',
    artist: 'Nok · Ife · Benin · Igbo-Ukwu · Ijo · Yoruba',
    artistOrigin: 'Northern, Western & Eastern Nigeria',
    year: '500 BCE – 19th Century',
    category: 'Heritage Sculptures',
    medium: 'Terracotta, lost-wax bronze, carved ivory & hardwood · Illuminated museum vitrines',
    dimensionsLabel: '9 landmark traditional sculptures · 2,500+ years of heritage',
    roomLabel: 'Heritage Sculpture Sanctuary · Room 10 of 10',
    wallSide: 'sculpture-room',
    frameFinish: 'bronze',
    worldSize: [1.9, 2.1],
    wallPosition: [16.8, 1.75, -8.2],
    wallRotationY: -Math.PI / 2,
    floorMarkerPos: [13.8, -8.2],
    floorMarkerRotY: 0,
    spotPosition: [15.4, 5.2, -8.2],
    description:
      'A dedicated sanctuary honouring Africa’s oldest sculptural heritage outside Egypt—housing archival museum vitrines of Nok terracotta, Ife royal bronzes, Benin Oba heads & Queen Idia’s Festac ivory mask, Igbo-Ukwu roped bronzes, Ijo spirit carvings, and Yoruba Agere Ifa.',
    curatorialNote:
      'To preserve absolute fidelity to these irreplaceable masterpieces without crude synthetic 3D approximations, each sculpture is exhibited as a high-resolution museum archival plate inside an illuminated glass vitrine—engineered to mount authentic photogrammetry (.glb) scans when supplied.',
    provenance: 'Nigerian Traditional Arts Sanctuary · NCMM & Archival Reference',
    imageSrc: '/assets/aistudio/image_b911a3fc.png',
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
