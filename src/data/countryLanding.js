// Per-country student visa and scholarship pages.
//
// Facts live in src/data/countryFacts/<slug>.json. Every figure there carries
// the official page it was read from, a short quote and the date checked
// (19 Dec 2026, or 31 Dec 2026 for facts in countryQa/). A country is listed here only if its facts verified; pages
// are generated from this list, so anything not here 404s.
//
// `visa` / `scholarships` switch each page on separately: a country ships a
// scholarships page only with enough verified, open awards to be useful.
//
// `charters` decides the paid CTA. Visa filing has no separate price: the
// student visa file build is included in the charter (studentServices.js).
// `sessions` are recorded counselling sessions for that destination; every
// student in sessions.js is consent tier A.

import countryFactsUk from './countryFacts/uk.json';
import countryFactsUsa from './countryFacts/usa.json';
import countryFactsCanada from './countryFacts/canada.json';
import countryFactsAustralia from './countryFacts/australia.json';
import countryFactsGermany from './countryFacts/germany.json';
import countryFactsIreland from './countryFacts/ireland.json';
import countryFactsItaly from './countryFacts/italy.json';
import countryFactsFrance from './countryFacts/france.json';
import countryFactsNetherlands from './countryFacts/netherlands.json';
import countryFactsFinland from './countryFacts/finland.json';
import countryFactsAustria from './countryFacts/austria.json';

import QA from './countryQa';
import { VISA_TEXT, SCHOLARSHIP_TEXT, FULL, GOVERNMENT } from './countryLandingText';

const FACTS = {
  uk: countryFactsUk,
  usa: countryFactsUsa,
  canada: countryFactsCanada,
  australia: countryFactsAustralia,
  germany: countryFactsGermany,
  ireland: countryFactsIreland,
  italy: countryFactsItaly,
  france: countryFactsFrance,
  netherlands: countryFactsNetherlands,
  finland: countryFactsFinland,
  austria: countryFactsAustria,
};

const PAID = ['global-admissions-charter'];
const PUBLIC_EU = ['europe-public-charter', 'global-admissions-charter'];

export const COUNTRY_LANDING = {
  uk: { keyFacts: [['£558','Student visa fee'],['£776 a year','Immigration Health Surcharge'],['£1,570 a month','Funds for London (£1,203 elsewhere)'],['18 months','Graduate visa for applications from 1 Jan 2027']], name: 'UK', the: 'the UK', guide: 'study-in-uk', flag: 'gb', charters: PAID, sessions: [] },
  usa: { keyFacts: [['USD 185','F-1 visa application fee'],['USD 350','SEVIS I-901 fee'],['20 hours','On-campus work a week in term'],['12 + 24 months','OPT, with the STEM extension']], name: 'USA', the: 'the USA', guide: 'study-in-usa', flag: 'us', charters: PAID, sessions: ['us-ivy-league-universities'], extraLink: { href: '/ivy-league', label: 'Ivy League Charter' } },
  canada: { keyFacts: [['CAD 150','Study permit fee (+ CAD 85 biometrics)'],['CAD 23,448','Living costs a year, from 1 Sep 2026'],['24 hours','Off-campus work a week'],['Up to 3 years','Post-graduation work permit']], name: 'Canada', the: 'Canada', guide: 'study-in-canada', flag: 'ca', charters: PAID, sessions: [] },
  australia: { keyFacts: [['AUD 2,500','Student visa fee from 1 Jul 2026'],['AUD 29,710','Living costs for 12 months'],['48 hours','Work a fortnight in term'],['2 to 3 years','485 visa for Indian graduates']], name: 'Australia', the: 'Australia', guide: 'study-in-australia', flag: 'au', charters: PAID, sessions: [] },
  ireland: { keyFacts: [['€60 / €100','Single / multiple entry visa'],['€10,000','Funds for your first months'],['€300','Residence permit (IRP) after arrival'],['12 + 12 months','Stamp 1G after graduating']], name: 'Ireland', the: 'Ireland', guide: 'study-in-ireland', flag: 'ie', charters: PAID, sessions: ['cat-98-percentile-one-year-gap'] },
  germany: { keyFacts: [['€75','Visa fee (₹7,600)'],['€11,904','Blocked account for 2026'],['€992 a month','Released to you after arrival'],['18 months','Job-seeker permit after your degree']], name: 'Germany', the: 'Germany', guide: 'study-in-germany', flag: 'de', charters: ['europe-public-charter', 'ausbildung-charter'], sessions: ['masters-in-germany-real-cost', 'germany-on-a-budget-61-percent', 'course-first-country-second'], extraLink: { href: '/vocational', label: 'Ausbildung in Germany' } },
  italy: { keyFacts: [['€50','Type D visa fee (₹5,350)'],['€10,179.85','Minimum funds a year, 2026-28'],['Up to 90 days','Consulate decision time'],['8 working days','To apply for your permesso']], name: 'Italy', the: 'Italy', guide: 'study-in-italy', flag: 'it', charters: PUBLIC_EU, sessions: ['bachelors-in-italy-at-66-percent'] },
  france: { keyFacts: [['₹20,000','Campus France fee from 1 Aug 2026'],['€877.50 a month','Funds from 1 Aug 2026'],['964 hours','Work a year while studying'],['1 + 1 year','Post-study visa for master\'s graduates']], name: 'France', the: 'France', guide: 'study-in-france', flag: 'fr', charters: PUBLIC_EU, sessions: [], extraLink: { href: '/france-alternance', label: 'France: study, then alternance' } },
  netherlands: { keyFacts: [['€254','Residence permit fee, 2026'],['€1,130.77 a month','Funds in 2026 (€1,167.64 from 2027)'],['60 days','IND decision time'],['1 year','Orientation year after graduating']], name: 'Netherlands', the: 'the Netherlands', guide: 'study-in-netherlands', flag: 'nl', charters: PUBLIC_EU, sessions: [] },
  finland: { name: 'Finland', the: 'Finland', guide: 'study-in-finland', flag: 'fi', charters: PUBLIC_EU, sessions: ['second-masters-public-europe'] },
  austria: { keyFacts: [['€218','Permit fee per OeAD (embassy page: €120)'],['€722.58 a month','Funds under 24, for 12 months'],['€1,308.39 a month','Funds at 24 or over'],['Up to 90 days','Decision time']], name: 'Austria', the: 'Austria', guide: 'study-in-austria', flag: 'at', charters: PUBLIC_EU, sessions: [] },
  'new-zealand': { name: 'New Zealand', the: 'New Zealand', flag: 'nz', charters: PAID },
  spain: { name: 'Spain', the: 'Spain', flag: 'es', charters: PUBLIC_EU },
  sweden: { name: 'Sweden', the: 'Sweden', flag: 'se', charters: PUBLIC_EU },
  denmark: { name: 'Denmark', the: 'Denmark', flag: 'dk', charters: PUBLIC_EU },
  norway: { name: 'Norway', the: 'Norway', flag: 'no', charters: PUBLIC_EU },
  poland: { name: 'Poland', the: 'Poland', flag: 'pl', charters: PUBLIC_EU },
  portugal: { name: 'Portugal', the: 'Portugal', flag: 'pt', charters: PUBLIC_EU },
  malta: { name: 'Malta', the: 'Malta', flag: 'mt', charters: PAID },
  switzerland: { name: 'Switzerland', the: 'Switzerland', flag: 'ch', charters: PAID },
  belgium: { name: 'Belgium', the: 'Belgium', flag: 'be', charters: PUBLIC_EU },
  'czech-republic': { name: 'Czech Republic', the: 'the Czech Republic', flag: 'cz', charters: PUBLIC_EU },
  hungary: { name: 'Hungary', the: 'Hungary', flag: 'hu', charters: PUBLIC_EU },
  singapore: { name: 'Singapore', the: 'Singapore', flag: 'sg', charters: PAID },
  'south-korea': { name: 'South Korea', the: 'South Korea', flag: 'kr', charters: PAID },
  malaysia: { name: 'Malaysia', the: 'Malaysia', flag: 'my', charters: PAID },
  japan: { name: 'Japan', the: 'Japan', flag: 'jp', charters: PAID },
  uae: { name: 'UAE', the: 'the UAE', flag: 'ae', charters: PAID },
};

// Added 31 December 2026: these read their facts from countryQa/, and their
// opening text and headline figures from countryLandingText.js.
const QA_VISA = Object.keys(VISA_TEXT);
for (const s of QA_VISA) {
  COUNTRY_LANDING[s] = { guide: `study-in-${s}`, sessions: [], ...COUNTRY_LANDING[s], keyFacts: VISA_TEXT[s].keyFacts, visaTitle: VISA_TEXT[s].title };
}
const QA_SCHOLARSHIPS = Object.keys(SCHOLARSHIP_TEXT);

// Which pages ship. Set after reviewing each facts file (see PR notes).
export const VISA_SLUGS = ['uk', 'usa', 'canada', 'australia', 'germany', 'ireland', 'italy', 'france', 'netherlands', 'austria', ...QA_VISA];
export const SCHOLARSHIP_SLUGS = [...QA_SCHOLARSHIPS, 'netherlands', 'finland'];

const starts = (list) => (s) => list.some((p) => s.name.startsWith(p));
const line = (l) => l.map((s) => `${s.name}${s.amount ? `: ${s.amount}` : ''}${s.deadline ? `. Deadline: ${s.deadline}` : ''}`.replace(/\.$/, '')).join('. ') + '.';

function scholarshipFaq(c, list) {
  const at = (lv) => list.filter((s) => (s.level || []).includes(lv));
  const rows = [
    [`Which fully funded scholarships in ${c.the} can Indian students get?`, list.filter(starts(FULL)), 'These cover tuition and living costs, in full or to the limits shown. '],
    [`Which government scholarships are there for Indian students in ${c.the}?`, list.filter(starts(GOVERNMENT)), ''],
    [`What ${c.name} scholarships can you get after 12th, for a bachelor's or undergraduate degree?`, at('UG'), ''],
    [`What ${c.name} scholarships are there for a master's after graduation?`, at('PG'), ''],
    [`What ${c.name} scholarships are there for a PhD?`, at('PhD'), ''],
  ];
  return rows.filter(([, l]) => l.length).map(([q, l, lead]) => ({ q, a: lead + line(l) }));
}

function visaFaq(c, v) {
  const a = (f) => f?.value;
  const rows = [
    [`What is the ${c.name} student visa fee for Indian students?`, a(v.application_fee)],
    [`How much money do you need to show for a ${c.name} student visa?`, (v.funds || []).map((f) => `${f.label}: ${f.value}`).join('. ')],
    [`Can you work in ${c.the} on a student visa?`, a(v.work_while_studying)],
    [`Can you stay and work in ${c.the} after graduating?`, a(v.post_study)],
    [`Where do you apply for the ${c.name} student visa in India?`, a(v.apply_where)],
  ];
  return rows.filter(([, t]) => t).map(([q, t]) => ({ q, a: t }));
}

export function factsFor(slug) {
  const base = FACTS[slug];
  const qa = QA[slug];
  const c = COUNTRY_LANDING[slug];
  const out = base ? { ...base } : { checked: qa?.checked };
  if (VISA_TEXT[slug]) {
    out.visa = { ...qa.visa, post_study_work: qa.visa.post_study };
    out.visa_summary = VISA_TEXT[slug].summary;
    out.visa_faq = visaFaq(c, qa.visa);
  }
  if (SCHOLARSHIP_TEXT[slug]) {
    const rank = { open: 0, opens: 1, standing: 2, closed: 3 };
    out.scholarships = [...qa.scholarships].sort((x, y) => (rank[x.round] ?? 2) - (rank[y.round] ?? 2));
    out.scholarship_summary = SCHOLARSHIP_TEXT[slug];
    out.scholarship_faq = scholarshipFaq(c, out.scholarships);
    out.scholarships_checked = qa.checked;
  }
  return out;
}

export const checkedLabel = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/** Every verified visa fact for a country, whichever file holds it. Unverified placeholders are left out. */
export function visaFactsFor(slug) {
  const pick = (v = {}) => Object.fromEntries(
    Object.entries(v || {}).filter(([, f]) => f && !(typeof f.value === 'string' && /^not verified/i.test(f.value)) && !(Array.isArray(f) && !f.length)),
  );
  const q = QA[slug]?.visa || {};
  return { ...pick(FACTS[slug]?.visa), ...pick({ ...q, post_study_work: q.post_study }) };
}
