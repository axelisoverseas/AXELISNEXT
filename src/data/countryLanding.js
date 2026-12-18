// Per-country student visa and scholarship pages.
//
// Facts live in src/data/countryFacts/<slug>.json. Every figure there carries
// the official page it was read from, a short quote and the date checked
// (19 Dec 2026). A country is listed here only if its facts verified; pages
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
  uk: { name: 'UK', the: 'the UK', guide: 'study-in-uk', flag: 'gb', charters: PAID, sessions: [] },
  usa: { name: 'USA', the: 'the USA', guide: 'study-in-usa', flag: 'us', charters: PAID, sessions: ['us-ivy-league-universities'], extraLink: { href: '/ivy-league', label: 'Ivy League Charter' } },
  canada: { name: 'Canada', the: 'Canada', guide: 'study-in-canada', flag: 'ca', charters: PAID, sessions: [] },
  australia: { name: 'Australia', the: 'Australia', guide: 'study-in-australia', flag: 'au', charters: PAID, sessions: [] },
  ireland: { name: 'Ireland', the: 'Ireland', guide: 'study-in-ireland', flag: 'ie', charters: PAID, sessions: ['cat-98-percentile-one-year-gap'] },
  germany: { name: 'Germany', the: 'Germany', guide: 'study-in-germany', flag: 'de', charters: ['europe-public-charter', 'ausbildung-charter'], sessions: ['masters-in-germany-real-cost', 'germany-on-a-budget-61-percent', 'course-first-country-second'], extraLink: { href: '/vocational', label: 'Ausbildung in Germany' } },
  italy: { name: 'Italy', the: 'Italy', guide: 'study-in-italy', flag: 'it', charters: PUBLIC_EU, sessions: ['bachelors-in-italy-at-66-percent'] },
  france: { name: 'France', the: 'France', guide: 'study-in-france', flag: 'fr', charters: PUBLIC_EU, sessions: [], extraLink: { href: '/france-alternance', label: 'France: study, then alternance' } },
  netherlands: { name: 'Netherlands', the: 'the Netherlands', guide: 'study-in-netherlands', flag: 'nl', charters: PUBLIC_EU, sessions: [] },
  finland: { name: 'Finland', the: 'Finland', guide: 'study-in-finland', flag: 'fi', charters: PUBLIC_EU, sessions: ['second-masters-public-europe'] },
  austria: { name: 'Austria', the: 'Austria', guide: 'study-in-austria', flag: 'at', charters: PUBLIC_EU, sessions: [] },
};

// Which pages ship. Set after reviewing each facts file (see PR notes).
export const VISA_SLUGS = ['uk', 'usa', 'canada', 'australia', 'germany', 'ireland', 'italy', 'france', 'netherlands', 'austria'];
export const SCHOLARSHIP_SLUGS = ['netherlands', 'finland'];

export const factsFor = (slug) => FACTS[slug] || null;

export const checkedLabel = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};
