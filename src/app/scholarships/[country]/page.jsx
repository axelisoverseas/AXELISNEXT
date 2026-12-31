import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS, factsFor, checkedLabel } from '@/data/countryLanding';
import {
  Breadcrumb, SectionShell, CharterCards, SessionCards, Faq, FinalCta, faqLd, breadcrumbLd, Rich, RelatedLinks,
} from '@/components/countryLanding/Parts';

export const dynamicParams = false;

export function generateStaticParams() {
  return SCHOLARSHIP_SLUGS.map((country) => ({ country }));
}

function load(slug) {
  const c = COUNTRY_LANDING[slug];
  const f = factsFor(slug);
  if (!c || !f || !SCHOLARSHIP_SLUGS.includes(slug)) return null;
  return { c, f: { ...f, checked: f.scholarships_checked || f.checked }, list: f.scholarships || [] };
}

const titleFor = (c) => `Scholarships for Indian Students in ${c.name} (2027 Intake)`;

export async function generateMetadata({ params }) {
  const { country } = await params;
  const d = load(country);
  if (!d) return {};
  const url = `/scholarships/${country}`;
  const description = d.f.scholarship_summary;
  return {
    title: titleFor(d.c),
    description,
    alternates: { canonical: url },
    openGraph: { title: `${titleFor(d.c)} | Axelis Overseas`, description, url, type: 'article', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
  };
}

const ROUND = {
  open: ['Open on 31 Dec 2026', 'bg-[#E7F6EC] text-[#166534] border-[#A7DDB8]'],
  opens: ['Opens January 2027', 'bg-[#E7F6EC] text-[#166534] border-[#A7DDB8]'],
  standing: ['Runs with admission or every year', 'bg-[var(--color-tint)] text-[var(--color-navy)] border-[var(--color-rule)]'],
  closed: ['Closed on 31 Dec 2026', 'bg-[#FFF4F2] text-[#9A3412] border-[#F3C6BE]'],
};

const LEVEL = { UG: "Bachelor's", PG: "Master's", PhD: 'PhD', MBA: 'MBA' };

function ScholarshipCard({ s, here }) {
  return (
    <article className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-6 flex flex-col">
      <div className="flex flex-wrap gap-1.5 mb-3">
        {(s.level || []).map((l) => (
          <span key={l} className="px-3 py-1 rounded-full bg-[var(--color-tint)] border border-[var(--color-rule)] text-sm font-semibold">
            {LEVEL[l] || l}
          </span>
        ))}
        {ROUND[s.round] && <span className={`px-3 py-1 rounded-full border text-sm font-semibold ${ROUND[s.round][1]}`}>{ROUND[s.round][0]}</span>}
      </div>
      <h3 className="text-xl font-bold leading-snug">{s.name}</h3>
      <p className="text-base text-[var(--color-dim)] mt-1">{s.provider}</p>
      {s.amount && <p className="mt-4 rounded-xl bg-[#FFF1B8] px-4 py-3 text-xl font-extrabold text-[var(--color-navy)] leading-snug">{s.amount}</p>}
      {s.covers && <p className="text-base text-[var(--color-navy)]/85 mt-2"><Rich text={s.covers} here={here} /></p>}
      <dl className="mt-5 space-y-3 text-base">
        {s.eligibility && (
          <div>
            <dt className="font-semibold">Who can apply</dt>
            <dd className="text-[var(--color-navy)]/85"><Rich text={s.eligibility} here={here} /></dd>
          </div>
        )}
        {s.deadline && (
          <div>
            <dt className="font-semibold">Deadline</dt>
            <dd className="font-semibold text-[#8A5A00]">{s.deadline}{s.cycle ? ` (${s.cycle})` : ''}</dd>
          </div>
        )}
      </dl>
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-4 inline-flex items-center gap-1.5 min-h-11 font-semibold text-[var(--color-axelis)] hover:underline"
      >
        Official page <ExternalLink size={13} aria-hidden="true" />
      </a>
    </article>
  );
}

export default async function CountryScholarshipsPage({ params }) {
  const { country } = await params;
  const d = load(country);
  if (!d) notFound();
  const { c, f, list } = d;
  const url = `${SITE_URL}/scholarships/${country}`;
  const trail = [
    { label: 'Home', href: '/' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: c.name },
  ];
  const hasVisa = VISA_SLUGS.includes(country);
  const here = `/scholarships/${country}`;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: titleFor(c),
        description: f.scholarship_summary,
        dateModified: f.checked,
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#list` },
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#list`,
        name: `Scholarships for Indian students in ${c.name}`,
        numberOfItems: list.length,
        itemListElement: list.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'MonetaryGrant',
            name: s.name,
            url: s.url,
            description: [s.amount, s.covers].filter(Boolean).join('. '),
            funder: { '@type': 'Organization', name: s.provider },
          },
        })),
      },
      breadcrumbLd(url, trail, SITE_URL),
      faqLd(url, f.scholarship_faq || []),
    ],
  };

  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="relative pt-28 lg:pt-32 pb-12 border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb trail={trail} />
          <div className="flex items-center gap-3 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${c.flag}.svg`} alt="" width={36} height={27} className="rounded-sm border border-[var(--color-rule)]" />
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-axelis)]">
              {list.length} scholarships · checked {checkedLabel(f.checked)}
            </p>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 max-w-4xl">
            Scholarships for Indian students in {c.the}
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-navy)]/90 leading-relaxed max-w-4xl"><Rich text={f.scholarship_summary} here={here} /></p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/bookings" className="btn btn-primary btn-lg">
              Get your scholarship shortlist <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#list" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 glass-storm font-bold rounded-xl hover:text-[var(--color-axelis)]">
              See the list
            </a>
          </div>
        </div>
      </section>

      <SectionShell
        id="list"
        title={`Scholarships open to Indian students in ${c.the}`}
        intro={`Each one links to the body that runs it. Amounts, deadlines and open or closed status are as published on ${checkedLabel(f.checked)}; check the official page before you apply.`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((s) => <ScholarshipCard key={s.name} s={s} here={here} />)}
        </div>
      </SectionShell>

      <SectionShell
        id="axelis"
        title="How Axelis helps you win one"
        intro="Inside the charter we match your profile to the awards above and to each university's own fee waivers, then draft and review the essays and references with you. No separate scholarship fee."
      >
        <CharterCards slugs={c.charters} />
      </SectionShell>

      {c.sessions.length > 0 && (
        <SectionShell id="sessions" title={`Watch a real ${c.name} counselling session`} intro="Recorded with the student's consent. Every number in them is the student's own.">
          <SessionCards slugs={c.sessions} />
        </SectionShell>
      )}

      {(f.scholarship_faq || []).length > 0 && (
        <SectionShell id="faq" title={`${c.name} scholarship questions`}>
          <Faq items={f.scholarship_faq} here={here} />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
            <Link href={`/guide/${c.guide}`} className="text-[var(--color-axelis)] hover:underline">Study in {c.the}: full guide</Link>
            {hasVisa && <Link href={`/student-visa/${country}`} className="text-[var(--color-axelis)] hover:underline">{c.name} student visa</Link>}
            <Link href="/scholarships" className="text-[var(--color-axelis)] hover:underline">All scholarships</Link>
          </div>
        </SectionShell>
      )}

      <RelatedLinks here={here} />

      <FinalCta
        heading={`Find out which ${c.name} scholarships you can actually win`}
        body="The first call is free. Send your marks, test scores and budget, and we tell you which awards fit your profile and which deadlines to plan around."
      />
    </main>
  );
}
