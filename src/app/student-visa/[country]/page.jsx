import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS, factsFor, checkedLabel } from '@/data/countryLanding';
import {
  Source, Breadcrumb, SectionShell, CharterCards, SessionCards, Faq, FinalCta, faqLd, breadcrumbLd, Rich, KeyFacts, RelatedLinks,
} from '@/components/countryLanding/Parts';

import QA from '@/data/countryQa';
import { visaQuestions, qaFaq } from '@/lib/countryQa';
import QaList from '@/components/countryLanding/QaList';

export const dynamicParams = false;

export function generateStaticParams() {
  return VISA_SLUGS.map((country) => ({ country }));
}

function load(slug) {
  const c = COUNTRY_LANDING[slug];
  const f = factsFor(slug);
  if (!c || !f || !VISA_SLUGS.includes(slug)) return null;
  return { slug, c, f, v: f.visa };
}

const titleFor = (c) => c.visaTitle || `${c.name} Student Visa from India: Fees, Funds and Documents`;

export async function generateMetadata({ params }) {
  const { country } = await params;
  const d = load(country);
  if (!d) return {};
  const url = `/student-visa/${country}`;
  const description = d.f.visa_summary;
  return {
    title: titleFor(d.c),
    description,
    alternates: { canonical: url },
    openGraph: { title: `${titleFor(d.c)} | Axelis Overseas`, description, url, type: 'article', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
  };
}

// Rows for the "numbers" table, in the order a student asks about them.
function numberRows(v) {
  const rows = [];
  if (v.application_fee?.value) rows.push({ k: 'Visa application fee', ...v.application_fee });
  (v.other_charges || []).forEach((o) => rows.push({ k: o.label, ...o }));
  (v.funds || []).forEach((o) => rows.push({ k: o.label, ...o }));
  if (v.processing_time?.value) rows.push({ k: 'Processing time', ...v.processing_time });
  if (v.language_test?.value) rows.push({ k: 'English or language test', ...v.language_test });
  if (v.work_while_studying?.value) rows.push({ k: 'Work while studying', ...v.work_while_studying });
  if (v.post_study_work?.value) rows.push({ k: 'After you graduate', ...v.post_study_work });
  return rows;
}

const KEY_ROW = /fee|funds|blocked account|maintenance|living costs|required amount|health surcharge|means/i;

function NumbersTable({ rows, here }) {
  return (
    <div className="rounded-2xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)] overflow-hidden">
      {rows.map((r) => (
        <div
          key={r.k}
          className={`grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-1 md:gap-6 px-5 md:px-6 py-5 text-base md:text-lg ${KEY_ROW.test(r.k) ? 'bg-[#FFFBEA] border-l-4 border-l-[#F5B700]' : ''}`}
        >
          <p className="font-bold">{r.k}</p>
          <div>
            <p className="text-[var(--color-navy)]/90 leading-relaxed"><Rich text={r.value} here={here} /></p>
            <Source url={r.source} />
          </div>
        </div>
      ))}
    </div>
  );
}

function VisaBlock({ v, here }) {
  const steps = v.steps || [];
  const docs = v.documents || [];
  return (
    <>
      <NumbersTable rows={numberRows(v)} here={here} />
      {steps.length > 0 && (
        <>
          <h3 className="text-2xl font-bold mt-12 mb-5">Steps, in order</h3>
          <ol className="space-y-4 max-w-4xl">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="shrink-0 w-9 h-9 rounded-full bg-[var(--color-axelis)] text-white text-base font-bold flex items-center justify-center">{i + 1}</span>
                <span className="text-lg text-[var(--color-navy)]/90 leading-relaxed pt-1"><Rich text={s} here={here} /></span>
              </li>
            ))}
          </ol>
        </>
      )}
      {docs.length > 0 && (
        <>
          <h3 className="text-2xl font-bold mt-12 mb-5">Documents checklist</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 max-w-5xl">
            {docs.map((d) => (
              <li key={d.item} className="flex gap-3 text-lg text-[var(--color-navy)]/90">
                <CheckCircle size={22} aria-hidden="true" className="shrink-0 mt-1 text-[var(--color-axelis)]" />
                <span><Rich text={d.item} here={here} /></span>
              </li>
            ))}
          </ul>
          {docs[0]?.source && (
            <p className="mt-4 text-sm text-[var(--color-dim)]">Checklist from <Source url={docs[0].source} /></p>
          )}
        </>
      )}
    </>
  );
}

export default async function StudentVisaPage({ params }) {
  const { country } = await params;
  const d = load(country);
  if (!d) notFound();
  const { c, f, v } = d;
  const url = `${SITE_URL}/student-visa/${country}`;
  const trail = [
    { label: 'Home', href: '/' },
    { label: `Study in ${c.name}`, href: `/guide/${c.guide}` },
    { label: 'Student visa' },
  ];
  const refusals = v.refusal_reasons || [];
  const changes = v.changes || [];
  const extras = f.extra_visas || [];
  const hasScholarships = SCHOLARSHIP_SLUGS.includes(country);
  const here = `/student-visa/${country}`;
  const qa = QA[c.guide.replace('study-in-', '')];
  const visaQs = qa ? visaQuestions({ ...qa, visa: { ...v, ...qa.visa } }, { name: c.the, short: c.name }) : [];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: titleFor(c),
        description: f.visa_summary,
        dateModified: f.checked,
        publisher: { '@id': ORG_ID },
        about: { '@type': 'Country', name: c.name },
      },
      breadcrumbLd(url, trail, SITE_URL),
      faqLd(url, [...(f.visa_faq || []), ...qaFaq(visaQs)]),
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
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-axelis)]">Student visa · checked {checkedLabel(f.checked)}</p>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 max-w-4xl">
            {c.name} student visa from India: fees, funds and documents
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-navy)]/90 leading-relaxed max-w-4xl"><Rich text={f.visa_summary} here={here} /></p>
          <KeyFacts facts={c.keyFacts} />
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/bookings" className="btn btn-primary btn-lg">
              Book a free visa call <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#numbers" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 glass-storm font-bold rounded-xl hover:text-[var(--color-axelis)]">
              Jump to the numbers
            </a>
          </div>
        </div>
      </section>

      <SectionShell
        id="numbers"
        title={`What the ${c.name} student visa costs, and what it asks for`}
        intro="Each figure links to the official page it comes from. Fees are paid to the government or its visa centre, not to Axelis."
      >
        <VisaBlock v={v} here={here} />
      </SectionShell>

      {extras.map((x) => (
        <SectionShell key={x.name} id={x.name.startsWith('Opportunity') ? 'opportunity-card' : x.name.startsWith('Ausbildung') ? 'ausbildung-visa' : x.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} title={x.name} intro={x.summary}>
          <VisaBlock v={x} here={here} />
        </SectionShell>
      ))}

      {(refusals.length > 0 || changes.length > 0) && (
        <SectionShell id="watch-out" title="What gets files refused, and what changed recently">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {refusals.length > 0 && (
              <ul className="space-y-3">
                {refusals.map((r) => (
                  <li key={r.reason} className="flex gap-3 rounded-xl bg-[#FFF4F2] border-2 border-[#F3C6BE] p-4">
                    <AlertTriangle size={22} aria-hidden="true" className="shrink-0 mt-0.5 text-[#C2410C]" />
                    <span className="text-lg text-[var(--color-navy)]/90"><Rich text={r.reason} here={here} /> <Source url={r.source} /></span>
                  </li>
                ))}
              </ul>
            )}
            {changes.length > 0 && (
              <ul className="space-y-3">
                {changes.map((ch) => (
                  <li key={ch.what} className="rounded-xl bg-[#FFFBEA] border-2 border-[#F5D872] p-5 text-base md:text-lg">
                    {ch.effective && <p className="font-bold text-[#8A5A00] uppercase tracking-wide text-sm">{ch.effective}</p>}
                    <p className="text-[var(--color-navy)]/90 mt-1"><Rich text={ch.what} here={here} /></p>
                    <Source url={ch.source} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SectionShell>
      )}

      <SectionShell
        id="axelis"
        title="Axelis files the visa as part of your charter"
        intro="There is no separate visa fee from us. The charter covers the shortlist, applications and the full visa file: financial documents, appointment booking and two mock interviews. Government and visa-centre fees are paid by you, directly to them."
      >
        <CharterCards
          slugs={c.charters}
          note={c.extraLink ? <>Also see <Link href={c.extraLink.href} className="underline underline-offset-2">{c.extraLink.label}</Link>.</> : null}
        />
      </SectionShell>

      {c.sessions.length > 0 && (
        <SectionShell id="sessions" title={`Watch a real ${c.name} counselling session`} intro="Recorded with the student's consent. Every number in them is the student's own.">
          <SessionCards slugs={c.sessions} />
        </SectionShell>
      )}

      {visaQs.length > 0 && (
        <SectionShell id="questions" title={`${c.name} student visa: time, success rate, age and family`} intro="Each answer links to the official page it comes from.">
          <QaList items={visaQs} here={here} />
        </SectionShell>
      )}

      {(f.visa_faq || []).length > 0 && (
        <SectionShell id="faq" title={`${c.name} student visa questions`}>
          <Faq items={f.visa_faq} here={here} />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
            <Link href={`/guide/${c.guide}`} className="text-[var(--color-axelis)] hover:underline">Study in {c.the}: full guide</Link>
            {hasScholarships && <Link href={`/scholarships/${country}`} className="text-[var(--color-axelis)] hover:underline">Scholarships in {c.the}</Link>}
            <Link href="/cost-index" className="text-[var(--color-axelis)] hover:underline">Cost index</Link>
          </div>
        </SectionShell>
      )}

      <RelatedLinks here={here} />

      <FinalCta
        heading={`Get the ${c.name} visa file right the first time`}
        body="The first call is free. Bring your offer or shortlist and your funds plan, and we tell you what the file still needs before you book an appointment."
      />
    </main>
  );
}
