import type { ArtworkId } from './artworks';

export interface ExhibitionItem {
  id: string;
  status: 'Current exhibition' | 'Upcoming exhibition';
  tag: string;
  title: string;
  dates: string;
  gallery: string;
  curator: string;
  featuredArtworkId: ArtworkId;
  summary: string;
  highlights: string[];
}

export interface ProgrammeEvent {
  id: string;
  category: string;
  title: string;
  date: string;
  summary: string;
  artworkId: ArtworkId;
}

export interface VisitorQuote {
  id: string;
  name: string;
  role: string;
  date: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TicketTier {
  id: 'adult' | 'student' | 'member';
  label: string;
  note: string;
  price: number;
}

export const MUSEUM_INFO = {
  name: 'Alder Lagos',
  fullName: 'Alder Lagos — Museum of Nigerian Art',
  heroTitle: 'A Century & Two Millennia of Nigerian Art',
  heroSubtitle: 'From ancient Nok terracotta and Aina Onabolu to Ben Enwonwu, Nike Davies-Okundaye, and Njideka Akunyili Crosby',
  heroDates: '14 October 2026 – 28 March 2027',
  addressLine1: '18 Ahmadu Bello Quayside, Victoria Island',
  addressLine2: 'Lagos, Nigeria',
  phone: '+234 (0) 201 448 9210',
  email: 'visitor@alderlagos.org',
  todayHours: 'Open today: 10:00 – 18:00 · Free Dusk Hours Thursdays',
  verificationNote:
    'Curatorial Archive Notice: Works and series listed represent landmark Nigerian artistic traditions and verified oeuvres. Specific painting titles, dates, and high-resolution estate plates should be confirmed with the respective artists’ estates, foundations, or galleries before public archival release.',
  hours: [
    { days: 'Tuesday – Wednesday', time: '10:00 – 18:00' },
    { days: 'Thursday (Dusk Hours)', time: '10:00 – 21:00' },
    { days: 'Friday – Sunday', time: '10:00 – 19:00' },
    { days: 'Monday', time: 'Closed' },
  ],
  transit: [
    { label: 'Water Ferry', detail: 'Five Cowries Terminal to Victoria Island Pier (5 min walk along Quayside)' },
    { label: 'BRT & Shuttle', detail: 'Blue Line interchange shuttle stops directly at Alder Plaza South' },
    { label: 'Parking & Cycling', detail: 'Shaded underground parking and bicycle bays beside the Reflecting Pool' },
  ],
  accessibility: [
    'Step-free concrete ramp access from Ahmadu Bello Quayside through the main glass vestibule.',
    'Main Gallery Hall and the adjacent Nok Terracotta Sculpture Room sit on one continuous level floor.',
    'Large-print Yoruba, Igbo, Hausa & English gallery guides, audio-description loops, and quiet Thursday dusk viewing.',
  ],
  credits:
    'Alder Lagos — Museum of Nigerian Art. Procedural 3D architecture, dedicated Nok Terracotta Sculpture Room, and interpretive Nigerian art studies built in code with React Three Fiber, GSAP ScrollTrigger, and Lenis.',
};

export const EXHIBITIONS: ExhibitionItem[] = [
  {
    id: 'natural-synthesis-to-now',
    status: 'Current exhibition',
    tag: 'Flagship Survey',
    title: 'Lineage of Light: From Onabolu & Tutu to Contemporary Lagos',
    dates: '14 October 2026 – 28 March 2027',
    gallery: 'Main Gallery Hall · Works 01–09',
    curator: 'Curated by Dr. Sade Adeyemi',
    featuredArtworkId: 'painting-5',
    summary:
      'Tracing modern and contemporary Nigerian visual culture from Aina Onabolu’s early 20th-century naturalism and the Zaria Art Society’s Uli synthesis (Uche Okeke, Yusuf Grillo, Bruce Onobrakpeya) through Ben Enwonwu’s iconic Tutu, Obiora Udechukwu, Twins Seven-Seven, Nike Davies-Okundaye, and Njideka Akunyili Crosby.',
    highlights: [
      'Ben Enwonwu’s Tutu anchored on the North Sanctuary Wall',
      'Zaria, Nsukka Uli, and Osogbo workshops in lively curatorial dialogue',
      'Direct transition into the separate 2,000-year-old Nok Terracotta Sculpture Room',
    ],
  },
  {
    id: 'nok-terracotta-sanctuary',
    status: 'Current exhibition',
    tag: 'Dedicated Sculpture Room',
    title: 'Nok Culture: Terracotta Heads & Figures (2,000+ Years)',
    dates: 'Permanent Collection Sanctuary',
    gallery: 'East Sculpture Chamber · Room 10',
    curator: 'Curated by Prof. Chidi Ezenwa',
    featuredArtworkId: 'painting-10',
    summary:
      'Step through the East Gallery threshold into a quiet terracotta-toned sculpture sanctuary dedicated to Nok civilisation—featuring elongated terracotta heads with signature triangular pierced eyes, elaborate coiffures, and ancient sculptural poise.',
    highlights: [
      'Separate architectural chamber lit by a warm recessed skylight oculus',
      'Elongated Nok terracotta head and companion figurative pedestals in 3D',
    ],
  },
  {
    id: 'uli-and-plastograph',
    status: 'Upcoming exhibition',
    tag: 'Works on Paper',
    title: 'Line & Matrix: Uli Ink Drawings and Deep-Etched Plastographs',
    dates: '18 April 2027 – 12 September 2027',
    gallery: 'West Exhibition Bay',
    curator: 'Curated by Folashade Balogun',
    featuredArtworkId: 'painting-4',
    summary:
      'Pairing Uche Okeke’s Ana Mmuo drawings and Obiora Udechukwu’s Our Earth Wails with Bruce Onobrakpeya’s Sahelian Masquerades plastographs to celebrate Nigerian mastery of line, plate, and relief.',
    highlights: [
      'Intimate focus on Zaria Art Society and Nsukka School graphic traditions',
      'Live printmaking matrix demonstrations in the Courtyard Studio',
    ],
  },
  {
    id: 'cloth-and-interior',
    status: 'Upcoming exhibition',
    tag: 'Textile & Interior',
    title: 'Patterned Memory: Adire Indigo, Batik & Domestic Space',
    dates: '9 October 2027 – 20 February 2028',
    gallery: 'East Gallery Wing',
    curator: 'Curated by Amina Danjuma',
    featuredArtworkId: 'painting-8',
    summary:
      'Bringing Nike Davies-Okundaye’s Adire and batik cloth works into conversation with Njideka Akunyili Crosby’s layered photo-transfer domestic interiors.',
    highlights: [
      'Natural elu indigo dye studies alongside contemporary mixed-media interiors',
      'Weekend family batik and collage studio sessions',
    ],
  },
];

export const PROGRAMME_EVENTS: ProgrammeEvent[] = [
  {
    id: 'ev-1',
    category: 'Curator Lecture',
    title: 'Ben Enwonwu’s Tutu & The Making of a National Icon',
    date: 'Thursday, 24 December · 18:30',
    summary: 'An evening gallery talk beside the North Sanctuary Wall examining Enwonwu’s 1970s portraiture and Nigerian modernism.',
    artworkId: 'painting-5',
  },
  {
    id: 'ev-2',
    category: 'Textile Studio',
    title: 'Adire Eleko & Batik Resist Workshop (Inspired by Nike Davies-Okundaye)',
    date: 'Saturday, 9 January · 11:00',
    summary: 'Hands-on indigo and hot-wax batik workshop exploring traditional Yoruba proverbs encoded in hand-dyed cloth.',
    artworkId: 'painting-8',
  },
  {
    id: 'ev-3',
    category: 'Sculpture Focus',
    title: 'Inside the Nok Sculpture Room: 2,000 Years of Terracotta Mastery',
    date: 'Thursday, 14 January · 19:00',
    summary: 'Archaeologists and sculptors discuss Nok firing techniques, pierced-eye geometry, and connections to modern Nigerian art.',
    artworkId: 'painting-10',
  },
  {
    id: 'ev-4',
    category: 'Print & Drawing',
    title: 'From Zaria to Nsukka: Uli Linework & Plastograph Technique',
    date: 'Sunday, 17 January · 14:00',
    summary: 'A 45-minute guided circuit across Uche Okeke, Yusuf Grillo, Bruce Onobrakpeya, and Obiora Udechukwu.',
    artworkId: 'painting-2',
  },
];

export const VISITOR_QUOTES: VisitorQuote[] = [
  {
    id: 'q1',
    name: 'Kemi Adetiba-Ojo',
    role: 'Architect · Victoria Island',
    date: '12 November 2026',
    quote:
      'Starting with Aina Onabolu, moving through Zaria and Osogbo to Enwonwu’s Tutu, and stepping through the bronze doorway into the separate Nok terracotta room feels like walking through Nigeria’s entire visual soul.',
  },
  {
    id: 'q2',
    name: 'Dr. Emeka Nwachukwu',
    role: 'Art Historian · Nsukka',
    date: '28 November 2026',
    quote:
      'Seeing Uche Okeke’s Ana Mmuo and Obiora Udechukwu’s uli lines set in contrast beside Twins Seven-Seven’s vibrant cosmology and Yusuf Grillo’s serene blues is curatorial perfection.',
  },
  {
    id: 'q3',
    name: 'Damilola Sanni',
    role: 'Visual Designer · Yaba',
    date: '04 December 2026',
    quote:
      'Both the 3D gallery walkthrough and the light-mode 2D exhibition view make every artwork shine—and clicking straight to the Nok sculpture room from the timeline is effortless.',
  },
];

export const MUSEUM_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I visit the separate Nok Culture Terracotta Sculpture Room?',
    answer:
      'In the 3D walkthrough, scroll past Njideka Akunyili Crosby (Work 09) on the East Wall and the camera glides automatically through the bronze-framed doorway into the dedicated Nok Terracotta Sculpture Room—or click "Nok" directly on the bottom exhibition timeline or in the Gallery index.',
  },
  {
    id: 'faq-2',
    question: 'Which Nigerian artists and periods are represented across the ten gallery stops?',
    answer:
      'The exhibition spans Aina Onabolu (early 20th-century portraiture), Uche Okeke (Ana Mmuo uli ink drawings), Yusuf Grillo (blue-green geometric figures), Bruce Onobrakpeya (Sahelian Masquerades plastographs), Ben Enwonwu (Tutu centerpiece), Obiora Udechukwu (Our Earth Wails), Twins Seven-Seven (Yoruba mythology), Nike Davies-Okundaye (Adire & batik), Njideka Akunyili Crosby (Nwantinti layered interior), and a separate 2,000+ year-old Nok terracotta sculpture room.',
  },
  {
    id: 'faq-3',
    question: 'Are the displayed plates final estate photographs or interpretive studies?',
    answer:
      'Every canvas and sculpture in this interactive prototype is procedurally rendered in code as a curatorial study, with built-in image swap-in slots so estate-cleared titles, dates, and high-resolution photographs can be verified and dropped in seamlessly.',
  },
  {
    id: 'faq-4',
    question: 'Do I need to book timed admission tickets in advance?',
    answer:
      'Advance timed entry is recommended for weekend afternoons and Thursday Dusk Hours. Students, seniors, museum members, and visitors under 18 enjoy reduced or complimentary entry via the Tickets drawer.',
  },
];

export const TICKET_DATES = [
  { id: '2026-12-17', label: 'Thu, 17 Dec' },
  { id: '2026-12-18', label: 'Fri, 18 Dec' },
  { id: '2026-12-19', label: 'Sat, 19 Dec' },
  { id: '2026-12-20', label: 'Sun, 20 Dec' },
];

export const TICKET_SLOTS = [
  { id: '10:00', label: '10:00', note: 'Morning light' },
  { id: '12:00', label: '12:00', note: 'Midday' },
  { id: '14:00', label: '14:00', note: 'Afternoon' },
  { id: '16:00', label: '16:00', note: 'Late afternoon' },
  { id: '18:00', label: '18:00 Dusk', note: 'Evening illumination' },
];

export const TICKET_TIERS: TicketTier[] = [
  { id: 'adult', label: 'Adult Admission', note: 'Main Gallery Hall & Nok Sculpture Room', price: 12000 },
  { id: 'student', label: 'Student / Senior (65+)', note: 'Valid identification at reception', price: 6000 },
  { id: 'member', label: 'Member / Under 18', note: 'Complimentary timed entry', price: 0 },
];

export function formatNaira(amount: number): string {
  if (amount <= 0) return 'Free';
  return `₦${amount.toLocaleString('en-NG')}`;
}
