// ---------------------------------------------------------------------------
// TEST PREP PACKS. Shared by /test-prep and /pricing.
// ---------------------------------------------------------------------------
// One list so the two pages can never quote different prices. The hosted
// Cashfree form for each pack code lives in cashfreeLinks.js
// (cashfreeTestPrepForms); every amount was checked against the live form on
// 18 Dec 2026.
// ---------------------------------------------------------------------------

// Pricing matrix. Every B2B figure from the rate card × 1.379 (₹6,000 ÷ ₹4,350 anchor),
// rounded to clean ₹50/₹100 retail tiers.
export const tracks = [
  {
    id: 'ielts',
    name: 'IELTS',
    logo: '/logos/exams/ielts.svg',
    headline: 'Academic + General Training',
    note: 'Score-targeted, full mock cycle, line-by-line writing and speaking review.',
    packs: [
      { code: 'BL-103', label: '1-on-1 Crash', sessions: '12 sessions', price: '₹6,000', per: 'per student', highlight: true },
      { code: 'BL-101', label: 'Couple Batch', sessions: '15 sessions', price: '₹5,300', per: 'per student' },
      { code: 'BL-102', label: 'Batch of 3', sessions: '20 sessions', price: '₹6,000', per: 'per student' },
    ],
  },
  {
    id: 'pte',
    name: 'PTE Academic',
    logo: '/logos/exams/pte.png',
    headline: 'Includes Alpha PTE subscription (worth ₹1,299)',
    note: 'Speaking + writing fluency drills, integrated-skills strategy, full-length mocks.',
    packs: [
      { code: 'BL-106', label: '1-on-1 Crash', sessions: '9 sessions', price: '₹5,300', per: 'per student', highlight: true },
      { code: 'BL-104', label: 'Couple Batch', sessions: '15 sessions', price: '₹4,600', per: 'per student' },
      { code: 'BL-105', label: 'Batch of 3', sessions: '15 sessions', price: '₹5,300', per: 'per student' },
    ],
  },
  {
    id: 'toefl',
    name: 'TOEFL · DET · CELPIP · Other Certs',
    logo: '/logos/exams/toefl.svg',
    headline: 'Per-session pricing, flexible length',
    note: 'Same per-session rate covers TOEFL iBT, Duolingo English Test, CELPIP and other language certs. Practice portal cost is separate. Pick a session count after the diagnostic call.',
    packs: [
      { code: 'BL-110', label: '1-on-1 Sessions', sessions: 'Per session', price: '₹625', per: 'per session', highlight: true, footnote: '+ practice portal extra' },
    ],
  },
  {
    id: 'sat',
    name: 'SAT',
    logo: '/logos/exams/sat.svg',
    headline: 'College Board · Digital SAT',
    note: 'Reading & Writing modules and the adaptive Math sections, full Bluebook mock cycle.',
    packs: [
      { code: 'BL-201', label: '1-on-1', sessions: 'Min 16 sessions', price: '₹760', per: 'per session', total: 'from ₹12,160', highlight: true },
      { code: 'BL-202', label: 'Batch of 2', sessions: 'Min 20 sessions', price: '₹1,175', per: 'per session', total: 'from ₹23,500' },
      { code: 'BL-203', label: 'Batch of 3', sessions: 'Min 30 sessions', price: '₹1,600', per: 'per session', total: 'from ₹48,000' },
    ],
  },
  {
    id: 'spoken-english',
    name: 'Spoken English & Communication',
    logo: '/logos/exams/speak-english.avif',
    headline: 'Fluency, confidence, interview-ready',
    note: 'For students prepping for visa interviews, university interviews, or workplace English.',
    packs: [
      { code: 'BL-109', label: '1-on-1', sessions: 'Min 3 sessions', price: '₹460', per: 'per session', total: 'from ₹1,380', highlight: true },
      { code: 'BL-108', label: 'Batch of 2', sessions: 'Min 5 sessions', price: '₹620', per: 'per session', total: 'from ₹3,100' },
      { code: 'BL-107', label: 'Batch of 3', sessions: 'Min 10 sessions', price: '₹920', per: 'per session', total: 'from ₹9,200' },
    ],
  },
  {
    id: 'french-delf',
    name: 'French (DELF · A1 / A2)',
    flag: '/logos/exams/flag-fr.svg',
    flagAlt: 'France',
    // `logo` resolves to /logos/exams/delf.png once a file is dropped there;
    // until then, the LogoTile fallback renders a clean DELF wordmark tile.
    logo: null,
    logoText: 'DELF · DALF',
    logoSub: 'France Éducation International',
    accent: 'from-stone-900 via-white to-rose-500',
    accentText: 'text-[var(--color-navy)]',
    headline: 'A1 and A2 levels. France Éducation International',
    note: 'Built for French university admissions and Schengen visa language thresholds. Same tutor for grammar, oral and the official DELF format.',
    packs: [
      { code: 'FR-1', label: '1-on-1', sessions: 'Per session', price: '₹900', per: 'per session', highlight: true },
      { code: 'FR-2', label: 'Batch of 2', sessions: 'Per session', price: '₹1,300', per: 'per session' },
      { code: 'FR-3', label: 'Batch of 3', sessions: 'Per session', price: '₹1,725', per: 'per session' },
    ],
  },
  {
    id: 'german-goethe',
    name: 'German (Goethe · A1 / A2)',
    flag: '/logos/exams/flag-de.svg',
    flagAlt: 'Germany',
    logo: null,
    logoText: 'Goethe-Institut',
    logoSub: 'Goethe-Zertifikat A1 / A2',
    accent: 'from-emerald-600 to-emerald-800',
    accentText: 'text-[var(--color-navy)]',
    headline: 'A1 and A2 levels. Goethe-Zertifikat format',
    note: 'Required for German student-visa applicants and Ausbildung tracks. Native-speaker-style fluency drills aligned to the Goethe exam pattern.',
    packs: [
      { code: 'DE-1', label: '1-on-1', sessions: 'Per session', price: '₹900', per: 'per session', highlight: true },
      { code: 'DE-2', label: 'Batch of 2', sessions: 'Per session', price: '₹1,300', per: 'per session' },
      { code: 'DE-3', label: 'Batch of 3', sessions: 'Per session', price: '₹1,725', per: 'per session' },
    ],
  },
];
