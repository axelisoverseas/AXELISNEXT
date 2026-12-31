import Link from 'next/link';
import { notFound } from 'next/navigation';
import countryDetails from '../../../data/country-details.json';
import { GUIDES, GUIDE_SLUGS } from '../../../data/countryGuides';
import { COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS, checkedLabel, visaFactsFor } from '../../../data/countryLanding';

import QA from '../../../data/countryQa';
import { studyQuestions, visaQuestions, qaFaq } from '@/lib/countryQa';
import QaList from '@/components/countryLanding/QaList';
import { Rich, Source } from '@/components/countryLanding/Parts';
import { faqLd } from '@/components/countryLanding/Parts';

const landingFor = (guideSlug) => Object.keys(COUNTRY_LANDING).find((k) => COUNTRY_LANDING[k].guide === guideSlug);
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { rowsForCountry, lakh, COST_META, COST_AS_OF, COST_AS_OF_LABEL } from '@/lib/costIndex';

// Each guide is built from src/data/country-details.json (last edited July
// 2026). The previous template rendered placeholder numbers ("154+ partner
// universities") and "University 1 of Uk" links for any slug at all; only
// these eleven exist now, and anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

function load(slug) {
  const guide = GUIDES[slug];
  if (!guide) return null;
  const data = countryDetails[guide.key];
  return data ? { ...guide, data } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = load(slug);
  if (!g) return {};
  const title = `Study in ${g.short} from India: Costs, Visa & Intakes`;
  return {
    title,
    description: g.data.tagline,
    alternates: { canonical: `/guide/${slug}` },
    openGraph: {
      title: `${title} | Axelis Overseas`,
      description: g.data.tagline,
      url: `/guide/${slug}`,
      type: 'article',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    },
  };
}

const Section = ({ q, children }) => (
  <section className="py-8 border-t border-[var(--color-rule)]">
    <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-3">{q}</h2>
    {children}
  </section>
);

const Prose = ({ children }) => (
  <p className="text-[var(--foreground)] leading-relaxed measure">{children}</p>
);

/** Verified figures, each with its source. Shown instead of the older unsourced paragraph. */
const FactRows = ({ rows, here }) => (
  <div className="divide-y divide-[var(--color-rule)] rounded-2xl border border-[var(--color-rule)]">
    {rows.map((r) => (
      <div key={r.k} className="px-4 py-3">
        <p className="font-bold text-[var(--color-navy)]">{r.k}</p>
        <p className="text-[var(--foreground)] leading-relaxed"><Rich text={r.value} here={here} /> <Source url={r.source} /></p>
      </div>
    ))}
  </div>
);

const Chips = ({ items }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="px-3 py-1.5 rounded-full bg-[var(--color-tint)] border border-[var(--color-rule)] text-sm text-[var(--color-navy)]"
      >
        {item}
      </li>
    ))}
  </ul>
);

/**
 * The priced rows for this country, straight from the cost sheet.
 *
 * Gross, part-time earnings and net are all shown. Net alone is the figure
 * that misleads: Germany's undergraduate net of Rs 7.4 lakh is Rs 41.8 lakh of
 * real cost with Rs 34.3 lakh of assumed term-time earnings taken off it, and
 * a student who cannot work those hours pays the gross.
 */
const CostRows = ({ rows, verified }) => (
  <div className="space-y-6">
    {rows.map(({ country, ug, pg }) => (
      <div key={country} className="rounded-2xl border border-[var(--color-rule)] overflow-hidden">
        <p className="px-4 py-2.5 bg-[var(--color-tint)] font-bold text-[var(--color-navy)]">{country}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">
              Indicative cost of studying in {country} from India, in Indian rupees
            </caption>
            <thead>
              <tr className="text-left text-[var(--color-dim)]">
                <th scope="col" className="px-4 py-2 font-semibold">Level</th>
                <th scope="col" className="px-4 py-2 font-semibold">Duration</th>
                <th scope="col" className="px-4 py-2 font-semibold">Course, living &amp; stay</th>
                <th scope="col" className="px-4 py-2 font-semibold">Less part-time earnings</th>
                <th scope="col" className="px-4 py-2 font-semibold">Net</th>
                {!verified && <th scope="col" className="px-4 py-2 font-semibold">Post-study stay</th>}
              </tr>
            </thead>
            <tbody>
              {[["Bachelor's", ug], ["Master's", pg]].map(([level, r]) =>
                r ? (
                  <tr key={level} className="border-t border-[var(--color-rule)] align-top">
                    <th scope="row" className="px-4 py-2.5 text-left font-bold text-[var(--color-navy)]">{level}</th>
                    <td className="px-4 py-2.5 whitespace-nowrap">{r.duration}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap font-semibold">{lakh(r.cost_l)}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap text-[var(--color-dim)]">
                      &minus; {lakh(r.earnings_l)}
                      <span className="block text-xs">at {r.hours}/week</span>
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap font-bold text-[var(--color-navy)]">{lakh(r.net_l)}</td>
                    {!verified && <td className="px-4 py-2.5">{r.opt}</td>}
                  </tr>
                ) : null
              )}
            </tbody>
          </table>
        </div>
        <p className="px-4 py-2.5 text-sm text-[var(--color-dim)] border-t border-[var(--color-rule)]">
          Entry bar {ug?.requirements || pg?.requirements}.
          {!verified && ` Visa processing takes ${ug?.processing || pg?.processing} once the file is complete.`}
        </p>
      </div>
    ))}
  </div>
);

export default async function CountryGuidePage({ params }) {
  const { slug } = await params;
  const g = load(slug);
  if (!g) notFound();
  const { data, name, short } = g;
  const url = `${SITE_URL}/guide/${slug}`;
  const costRows = rowsForCountry(g.key);
  const qa = QA[slug.replace('study-in-', '')];
  const landing = landingFor(slug);
  const studyQs = studyQuestions(qa, { name, short });
  const visaQs = landing && VISA_SLUGS.includes(landing) ? [] : visaQuestions(qa, { name, short });
  const here = `/guide/${slug}`;
  const vf = visaFactsFor(slug.replace('study-in-', ''));
  const row = (k, f) => (f?.value && f.source ? [{ k, value: f.value, source: f.source }] : []);
  const visaRows = [
    ...row('Visa or permit fee', vf.application_fee),
    ...(vf.funds || []).flatMap((f) => row(`Funds: ${f.label}`, f)),
    ...row('Processing time', vf.processing_time),
  ];
  const workRows = [
    ...row('While you study', vf.work_while_studying),
    ...row('After you graduate', vf.post_study_work),
  ];
  const hasTuition = studyQs.some((q) => q.id === 'masters-cost');

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `Study in ${short} from India: costs, visa and intakes`,
    description: data.tagline,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.jpg`,
    inLanguage: 'en-IN',
    dateModified: qa?.checked || COST_AS_OF,
    about: { '@type': 'Country', name: short },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/resources` },
      { '@type': 'ListItem', position: 3, name: `Study in ${short}`, item: url },
    ],
  };

  const allQs = [...studyQs, ...visaQs];

  return (
    <>
      {allQs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...faqLd(url, qaFaq(allQs)) }) }}
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className="bg-white pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm mb-8 text-[var(--color-dim)]">
            <Link href="/" className="hover:text-[var(--color-navy)]">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/resources" className="hover:text-[var(--color-navy)]">Guides</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-[var(--color-navy)]">Study in {short}</span>
          </nav>

          <header className="mb-4">
            <h1 className="text-4xl md:text-5xl font-black text-[var(--color-navy)] mb-5 tracking-tight">
              Study in {name} from India
            </h1>
            <p className="text-xl text-[var(--color-dim)] leading-relaxed">{data.tagline}</p>
          </header>

          <Section q={`What does it cost to study in ${name}?`}>
            {costRows.length > 0 && (
              <>
                <CostRows rows={costRows} verified={visaRows.length > 0} />
                <p className="mt-4 text-sm text-[var(--color-dim)]">
                  Priced {COST_AS_OF_LABEL} from the Axelis cost comparison, which prices{' '}
                  {COST_META.ugRows} study options side by side. Rupee figures move with the
                  exchange rate as well as with fees.{' '}
                  <Link href="/cost-index" className="text-[var(--color-axelis)] hover:underline">
                    Compare {short} against every other destination
                  </Link>
                  .
                </p>
              </>
            )}
            {slug === 'study-in-sweden' && (
              <p className="mt-3 text-base font-semibold text-[#8A5A00]">
                The table assumes 20 hours of work a week. Permits granted from 11 June 2026 cap bachelor&apos;s and
                master&apos;s students at 15, so expect lower earnings and a higher net cost.
              </p>
            )}
            <div className="mt-5">
              {hasTuition ? (
                <Prose>
                  Current tuition at named universities, with the page each figure comes from, is in the{' '}
                  <a href="#questions" className="text-[var(--color-axelis)] font-semibold hover:underline">answers below</a>.
                </Prose>
              ) : <Prose>{data.costNotes}</Prose>}
            </div>
          </Section>

          <Section q={`How does the student visa for ${name} work?`}>
            {visaRows.length > 0 ? <FactRows rows={visaRows} here={here} /> : <Prose>{data.visaNotes}</Prose>}
            {visaRows.length > 0 && !(landing && VISA_SLUGS.includes(landing)) && (
              <>
                {(vf.steps || []).length > 0 && (
                  <>
                    <h3 className="text-xl font-bold text-[var(--color-navy)] mt-6 mb-2">Steps, in order</h3>
                    <ol className="list-decimal pl-6 space-y-1">{vf.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                  </>
                )}
                {(vf.documents || []).length > 0 && (
                  <>
                    <h3 className="text-xl font-bold text-[var(--color-navy)] mt-6 mb-2">Documents</h3>
                    <ul className="list-disc pl-6 space-y-1">{vf.documents.map((x) => <li key={x.item}>{x.item} <Source url={x.source} /></li>)}</ul>
                  </>
                )}
              </>
            )}
            {(() => {
              const k = landingFor(slug);
              const links = [];
              if (k && VISA_SLUGS.includes(k)) links.push(<Link key="v" href={`/student-visa/${k}`} className="text-[var(--color-axelis)] hover:underline">Visa fees, funds and documents, with official sources</Link>);
              if (k && SCHOLARSHIP_SLUGS.includes(k)) links.push(<Link key="s" href={`/scholarships/${k}`} className="text-[var(--color-axelis)] hover:underline">Scholarships for Indian students</Link>);
              return links.length ? <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold">{links}</p> : null;
            })()}
          </Section>

          <Section q="What English or language scores do you need?">
            <Prose>{data.languageNotes}</Prose>
          </Section>

          <Section q="Can you work during and after your studies?">
            {workRows.length > 0 ? <FactRows rows={workRows} here={here} /> : <Prose>{data.workRights}</Prose>}
          </Section>

          <Section q="When are the intakes?">
            <Chips items={data.intakes} />
          </Section>

          <Section q="What do Indian students usually study there?">
            <Chips items={data.popularCourses} />
          </Section>

          <Section q="Which universities and cities are best known?">
            <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-dim)] mb-2">Universities</p>
            <Chips items={data.universities} />
            <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-dim)] mt-5 mb-2">Cities</p>
            <Chips items={data.cities} />
          </Section>

          {allQs.length > 0 && (
            <section id="questions" className="py-8 border-t border-[var(--color-rule)]">
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-2">What Indian students ask about {name}</h2>
              <p className="text-[var(--color-dim)] mb-5">
                Each answer links to the official page it comes from, checked {checkedLabel(qa.checked)}.
              </p>
              <QaList items={allQs} here={here} />
            </section>
          )}

          <aside className="mt-10 rounded-2xl bg-[var(--color-navy)] p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">Talk to a counsellor about {short}</h2>
            <p className="text-[var(--color-dim-dark)] mb-6">
              One counsellor from shortlist to arrival, and every fee published before you pay.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/bookings"
                className="inline-block bg-white text-[var(--color-navy)] font-bold py-3 px-5 rounded-xl hover:bg-[var(--color-tint)]"
              >
                Book a free counselling call
              </Link>
              <Link
                href="/university-finder"
                className="inline-block border border-[var(--dark-rule)] text-white font-bold py-3 px-5 rounded-xl hover:bg-[var(--dark-surface)]"
              >
                Find a university
              </Link>
            </div>
          </aside>

          <p className="mt-8 text-sm text-[var(--color-dim)]">
            Figures are indicative and change with each intake. Confirm current fees and visa rules with your counsellor before you apply.
          </p>

          <nav aria-label="Other country guides" className="mt-10 pt-8 border-t border-[var(--color-rule)]">
            <h2 className="text-lg font-bold text-[var(--color-navy)] mb-3">Other country guides</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--color-axelis)]">
              {GUIDE_SLUGS.filter((s) => s !== slug).map((s) => (
                <li key={s}>
                  <Link href={`/guide/${s}`} className="hover:underline">Study in {GUIDES[s].short}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
