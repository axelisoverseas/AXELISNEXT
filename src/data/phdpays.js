// ---------------------------------------------------------------------------
// PHDPAYS: help with salaried and fully funded PhDs abroad
// ---------------------------------------------------------------------------
// Prices and terms approved by Rishabh on 19 and 23 Dec 2026. They match the
// signed student agreement, which wins if this page says less.
//
// What this page must never say: "guaranteed", an admission or success rate,
// "paid PhD", or that we introduce students to professors for a fee. We check
// and comment on a student's work; we never write it.
//
// No pay links here on purpose. A student pays only after our check and after
// signing the agreement, so the ops team sends the payment form directly.
//
// This is the only place PhDPays prices live: /phdpays and /pricing both read
// from here.
// ---------------------------------------------------------------------------

/** The page notice stays until the team starts on files, Monday 4 January. */
export const PHDPAYS_OPENS = '2027-01-04T00:00:00+05:30';
export const isPhdPaysOpen = () => Date.now() >= Date.parse(PHDPAYS_OPENS);

export const PHDPAYS_PLANS = [
  {
    id: 'phdpays-seed',
    name: 'Seed',
    applications: 15,
    months: 9,
    start: 9999,
    success: 59999,
    includes: [
      '12 sessions of 30 minutes with the PhD team',
      'Comments on 1 research proposal',
      '25 supervisor emails a month checked before you send them',
      'A list of open, funded posts every month',
      '1 mock interview*',
    ],
  },
  {
    id: 'phdpays-grant',
    name: 'Grant',
    usual: true,
    applications: 25,
    months: 12,
    start: 19999,
    success: 99999,
    includes: [
      '24 sessions of 30 minutes with the PhD team',
      'Coaching on 2 research proposals',
      '60 supervisor emails a month checked before you send them',
      'A list of open, funded posts every week',
      '3 mock interviews* and 1 one-to-one session with a mentor*',
    ],
  },
  {
    id: 'phdpays-fellow',
    name: 'Fellow',
    applications: 50,
    months: 12,
    start: 29999,
    success: 139999,
    includes: [
      '45 sessions of 30 minutes with the PhD team',
      'Coaching on every research proposal',
      'No limit on supervisor emails we check',
      'Weekly list of posts, plus alerts in your field',
      'A mock interview* before every interview and 3 one-to-one sessions with a mentor*',
    ],
  },
];

export const PHDPAYS_FACTS_CHECKED = '2026-12-23';

/** [where, pay before tax, note, source] */
export const PHDPAYS_PAY = [
  ['KTH Stockholm, Sweden', 'From SEK 34,300 a month', 'Salaried post, full-time', 'https://intra.kth.se/en/anstallning/anstallningsvillkor/lon/doktorandstegen-1.572915'],
  ['Leiden University, Netherlands', '€3,204 a month in year 1', 'Salaried post, full-time', 'https://www.staff.universiteitleiden.nl/human-resources/conditions-of-employment-salary-and-allowance/salary/salary-scales-and-periodic-rise'],
  ['ETH Zurich, Switzerland', 'CHF 53,500 a year in year 1', 'Salaried post, standard rate', 'https://ethz.ch/en/the-eth-zurich/working-teaching-and-research/welcome-center/employment-contract-and-salary/salary.html'],
  ['Charles University, Czech Republic', 'At least CZK 26,880 a month', 'Doctoral income, 2026/27', 'https://phd.cuni.cz/PHDEN-202.html'],
];

export const PHDPAYS_STEPS = [
  { title: 'Check', body: 'Send your CV, marksheets and topic. Two people score your file separately. Within 3 working days of a complete file you get a clear answer: enrol, build your profile first, or no, with the reason. The PhD Fit Audit is ₹999 plus GST, and it comes off your fee if you enrol within 30 days.' },
  { title: 'Prepare', body: 'About 3 weeks on your academic CV, a one-page research statement and your referees.' },
  { title: 'Choose', body: 'We agree 3 or 4 countries with you, then you mark a long list of 40 to 60 open, funded posts.' },
  { title: 'Apply', body: 'A person checks every application. You send each one from your own email.' },
  { title: 'Interview', body: 'Mock interviews on your research and on why you want to join that group.' },
  { title: 'Go', body: 'We read the offer with you, then help with the visa file and your arrival.' },
];

export const PHDPAYS_FIT = {
  yes: [
    'You have a master’s degree, or a written date for your result.',
    'You have done a thesis, or lab, field or project work.',
    'You have a topic, or a clear area you want to work in.',
    'You can give it about 8 hours a week.',
  ],
  no: [
    'You have only a bachelor’s degree, and no university has confirmed in writing that it takes yours.',
    'Your English test is neither taken nor booked.',
    'You want someone else to write your proposal.',
    'You need a promise of a place. Nobody can honestly give one.',
  ],
};

export const PHDPAYS_FUNDED = [
  ['Tuition', 'Fully covered or not charged, for the normal length of the PhD. A partial waiver does not count.'],
  ['Income', 'A salary or stipend at or above the amount set for that country in your agreement.'],
  ['Length', 'Confirmed for at least 12 months, with a written route to the full term.'],
  ['Source', 'Paid by a university, employer, government or foundation. A loan or family money does not count.'],
];

export const PHDPAYS_FAQ = [
  {
    q: 'What do I pay, and when?',
    a: 'You pay the start fee after our check and after you sign the agreement. The success fee is due only if you accept a funded offer: 30% within 7 days of accepting, and 70% within 7 days of your visa. All fees are plus 18% GST. If you never accept a funded offer, you never pay the success fee.',
  },
  {
    q: 'What if supervisors do not reply?',
    a: 'If your agreed list is sent in time and brings fewer than 3 positive replies, you get a second round free: a new list of the same size and 6 more months. If that also brings fewer than 3, and you did your part, you get your start fee back, before GST. A positive reply is an interview, a call, a request for documents, or an invitation to apply. The full terms are in your agreement.',
  },
  {
    q: 'Is the start fee refundable otherwise?',
    a: 'If you leave before we share your country shortlist, you get half of it back, before GST. After that it is not refundable, except under the Second Round Promise above.',
  },
  {
    q: 'What if my visa is refused?',
    a: 'The 70% is not due. The 30% is not refunded, but it counts towards your next funded offer. If the refusal was our mistake, we refund the 30%.',
  },
  {
    q: 'What if I accept an offer after my term ends?',
    a: 'The success fee still applies if you accept a funded offer within 12 months after your term ends, when the post was on your agreed list or we introduced it.',
  },
  {
    q: 'Do you write the proposal for me?',
    a: 'No. You write your proposal, CV and emails, and we comment on them and correct them. Universities check for this, and you have to defend your proposal in the interview.',
  },
  {
    q: 'Can you guarantee a place or funding?',
    a: 'No. A professor or a university decides, and many more people apply than get in. We never pay a professor or a university for a place.',
  },
  {
    q: 'Can I apply with a bachelor’s degree?',
    a: 'Only where the university confirms in writing that it accepts your degree. Most salaried posts in Europe ask for a master’s.',
  },
  {
    q: 'How long does it take?',
    a: 'Many students need 8 to 12 months from the first check to travel. Some scholarships open only once a year.',
  },
];

// The self-check on the page. Same conditions as PHDPAYS_FIT, asked one at a
// time. It is not the PhD Fit Audit, and it must never read like a promise.
export const PHDPAYS_FIT_QUESTIONS = [
  { q: 'Do you have a master’s degree, or a written date for your result?', no: 'Most salaried posts in Europe ask for a master’s. With a bachelor’s, a university has to confirm in writing that it takes yours.', stop: true },
  { q: 'Have you done a thesis, or lab, field or project work?', no: 'Supervisors look for research work first. Add one project you can show before you apply.' },
  { q: 'Do you have a topic, or a clear area you want to work in?', no: 'Pick one area and read recent papers in it. Your list of posts depends on it.' },
  { q: 'Is your English test taken or booked?', no: 'Book the test before you start, so your score is ready when a post opens.' },
  { q: 'Can you give it about 8 hours a week?', no: 'You write your own proposal and send your own emails, so start when you have the time.' },
  { q: 'Will you write your own proposal?', no: 'We comment on your proposal and correct it, but we never write it. You have to defend it in the interview.', stop: true },
];

export const PHDPAYS_FIT_TEXT = {
  match: 'You look ready for a proper check',
  stop: 'Not yet',
  gaps: 'Possible, with gaps to close',
  ok: 'Your answers match the basic conditions. The next step is the PhD Fit Audit, where two people score your file.',
  note: 'This is a quick self-check. Nothing you tap is saved, and it does not tell you whether a university will accept you.',
  href: '/bookings',
  cta: 'Book a free call',
};
