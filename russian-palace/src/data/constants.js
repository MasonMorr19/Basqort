// ═══════════════════════════════════════════════════════════════════════════════
// CONSTANTS — Colors, Styles, Philosophy
// ═══════════════════════════════════════════════════════════════════════════════

export const C = {
  zero: '#000000',
  void: '#0a0a0f',
  abyss: '#12121a',
  shadow: '#1a1a24',
  mist: '#2a2a3a',
  blood: '#6b1c1c',
  crimson: '#8b2020',
  rust: '#6d4c3d',
  bone: '#d4cfc4',
  parchment: '#e8e4d9',
  gold: '#b8960c',
  amber: '#c9a227',
  silver: '#9a9aaa',
  purple: '#4a1a6b',
  violet: '#6b3a8a',
  teal: '#1a4a4a',
  fog: '#8890a0',
  eye: '#2ecc71',
  candle: '#f4d03f',
  tomb: '#3a3a4a',
  barzakh: '#3d2a4a',
  imaginal: '#2a3d4a',
  one: '#ffffff',
  unity: '#f8f4e8',
};

export const s = {
  flex: (j = 'center', a = 'center', g = 0) => ({
    display: 'flex',
    justifyContent: j,
    alignItems: a,
    gap: `${g}px`,
    flexWrap: 'wrap',
  }),
  pad: (p) => ({ padding: `${p}px` }),
  bg: (c, o = 1) => ({
    background: o < 1 ? `${c}${Math.round(o * 255).toString(16).padStart(2, '0')}` : c,
  }),
  bdr: (c, w = 1, r = 8) => ({
    border: `${w}px solid ${c}`,
    borderRadius: `${r}px`,
  }),
  txt: (sz, c, w = 'normal') => ({
    fontSize: `${sz}px`,
    color: c,
    fontWeight: w,
  }),
  shadow: (x, y, b, c) => ({
    boxShadow: `${x}px ${y}px ${b}px ${c}`,
  }),
};

// ═══════════════════════════════════════════════════════════════════════════════
// IBN ARABI'S BARZAKH — The Isthmus Concept
// ═══════════════════════════════════════════════════════════════════════════════

export const BARZAKH = {
  concept: "Between waking and dreaming lies the imaginal realm—where memory becomes architecture",
  principle: "Each station is a locus where the word-as-spirit takes on form-as-body",
  practice: "To remember is to resurrect. The palace is not metaphor—it is the space between worlds.",
  arabic: "البرزخ — al-barzakh — the isthmus, the interval, the meeting place of opposites"
};

export const UNITY = {
  one: {
    arabic: "الواحد",
    concept: "Al-Wahid — The One. All words emerge from silence, all meaning from unity.",
    principle: "Every Russian word you learn is a ray (تجلي) from the sun of meaning."
  },
  zero: {
    arabic: "العدم",
    concept: "Al-'Adam — Non-existence. The blank page before writing, the silence before speech.",
    principle: "Forgetting is not failure—it is the canvas on which memory paints."
  },
  barzakh: {
    arabic: "البرزخ",
    concept: "Al-Barzakh — The Isthmus. The memory palace exists between knowing and not-knowing.",
    principle: "You stand between worlds. The word transforms from sound to meaning in this space."
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
// STATIONS — Strugatsky World Loci
// ═══════════════════════════════════════════════════════════════════════════════

export const STATIONS = [
  { id: 0, n: "Зона", e: "The Zone", i: "👁️", c: C.eye, k: ["Danger", "Artifacts"], novel: "Roadside Picnic" },
  { id: 1, n: "Бар", e: "Borscht Bar", i: "🕯️", c: C.candle, k: ["Drinks", "Secrets"], novel: "Roadside Picnic" },
  { id: 2, n: "НИИЧАВО", e: "Institute", i: "🔮", c: C.violet, k: ["Magic", "Science"], novel: "Monday Begins on Saturday" },
  { id: 3, n: "Арканар", e: "Arkanar", i: "⚔️", c: C.crimson, k: ["Blood", "Power"], novel: "Hard to Be a God" },
  { id: 4, n: "Город", e: "Doomed City", i: "🌑", c: C.fog, k: ["Fate", "Void"], novel: "The Doomed City" },
  { id: 5, n: "Квартира", e: "Apartment", i: "📜", c: C.amber, k: ["Knowledge", "Fear"], novel: "Definitely Maybe" },
  { id: 6, n: "Гостиница", e: "Dead Inn", i: "💀", c: C.bone, k: ["Mystery", "Isolation"], novel: "Dead Mountaineer's Inn" },
  { id: 7, n: "Лепрозорий", e: "Leprosarium", i: "🌧️", c: C.teal, k: ["Change", "Future"], novel: "Ugly Swans" },
  { id: 8, n: "Тройка", e: "Troika", i: "📋", c: C.rust, k: ["Bureaucracy", "Absurdity"], novel: "Tale of the Troika" },
];

export const PEGS = [
  { n: 0, r: "яйцо", e: "egg", i: "🥚", m: "Zero—the cosmic egg before creation" },
  { n: 1, r: "свеча", e: "candle", i: "🕯️", m: "One—single flame of unity" },
  { n: 2, r: "лебедь", e: "swan", i: "🦢", m: "Two—duality emerges" },
  { n: 3, r: "трезубец", e: "trident", i: "🔱", m: "Three—trinity" },
  { n: 4, r: "стул", e: "chair", i: "🪑", m: "Four—stability" },
  { n: 5, r: "рука", e: "hand", i: "✋", m: "Five—human" },
  { n: 6, r: "слон", e: "elephant", i: "🐘", m: "Six—memory" },
  { n: 7, r: "коса", e: "scythe", i: "⚔️", m: "Seven—harvest" },
  { n: 8, r: "песочные часы", e: "hourglass", i: "⏳", m: "Eight—infinity" },
  { n: 9, r: "воздушный шар", e: "balloon", i: "🎈", m: "Nine—completion" },
];

export const QUOTES = [
  { r: "Счастье для всех, даром!", e: "Happiness for everyone, free!", s: "Roadside Picnic" },
  { r: "Трудно быть богом.", e: "Hard to be a god.", s: "Hard to Be a God" },
  { r: "Понедельник начинается в субботу.", e: "Monday begins on Saturday.", s: "Monday Begins on Saturday" },
  { r: "Бюрократия бессмертна.", e: "Bureaucracy is immortal.", s: "Tale of the Troika" },
  { r: "Мироздание защищается.", e: "The universe defends itself.", s: "Definitely Maybe" },
  { r: "Дети уже не наши.", e: "Children are no longer ours.", s: "Ugly Swans" },
  { r: "История не терпит сослагательного наклонения.", e: "History does not tolerate the subjunctive mood.", s: "Hard to Be a God" },
  { r: "Неизвестное куда интереснее известного.", e: "The unknown is far more interesting than the known.", s: "Dead Mountaineer's Inn" },
  { r: "Почему мы должны идти вперёд?", e: "Why must we go forward?", s: "The Doomed City" },
];

export const MAJOR_SYSTEM = [
  ['0', 'с, з', 's, z'],
  ['1', 'т, д', 't, d'],
  ['2', 'н', 'n'],
  ['3', 'м', 'm'],
  ['4', 'р', 'r'],
  ['5', 'л', 'l'],
  ['6', 'ш, ж', 'sh'],
  ['7', 'к, г', 'k, g'],
  ['8', 'ф, в', 'f, v'],
  ['9', 'п, б', 'p, b'],
];

export const CATEGORY_LABELS = {
  v: '⚔️ Verbs',
  a: '🎭 Adjectives',
  n: '👤 Beings',
  p: '🏚️ Places',
  t: '🗝️ Things',
  b: '💀 Abstract',
  ab: '🔮 Concepts',
  m: '⏳ Time',
  d: '🔗 Connectors',
  f: '🏠 Home & Body',
  h: '🌿 Nature',
  sa: '✈️ Airport',
  sr: '🍽️ Restaurant',
  sd: '🏥 Doctor',
  ss: '🛒 Shopping',
  se: '🚨 Emergency',
  st: '🚌 Transport',
  sh: '🏨 Hotel',
  so: '👋 Social',
};

export const TABS = [
  ['unity', '١٠ Unity'],
  ['palace', '🏚️ Palace'],
  ['characters', '👤 Characters'],
  ['words', '📖 Words'],
  ['situations', '🗣️ Situations'],
  ['pegs', '🔢 Pegs'],
  ['builder', '✍️ Builder'],
  ['soul', '🌙 Soul'],
  ['quiz', '💀 Quiz'],
  ['philosophy', '🌑 Philosophy'],
];

export const SITUATION_TABS = [
  ['sa', '✈️ Airport'],
  ['sr', '🍽️ Restaurant'],
  ['sd', '🏥 Doctor'],
  ['ss', '🛒 Shopping'],
  ['se', '🚨 Emergency'],
  ['st', '🚌 Transport'],
  ['sh', '🏨 Hotel'],
  ['so', '👋 Social'],
];
