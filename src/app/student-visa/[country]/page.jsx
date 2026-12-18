import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS, factsFor, checkedLabel } from '@/data/countryLanding';
import {
  Source, Breadcrumb, SectionShell, CharterCards, SessionCards, Faq, FinalCta, faqLd, breadcrumbLd,
} from '@/components/countryLanding/Parts';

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

const titleFor = (c) => `${c.name} Student Visa from India: Fees, Funds and Documents`;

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

function NumbersTable({ rows }) {
  return (
    <div className="rounded-2xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)]">
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-1 md:gap-6 px-5 py-4 text-sm">
          <p className="font-bold">{r.k}</p>
          <div>
            <p className="text-[var(--color-navy)]/90">{r.value}</p>
            <Source url={r.source} />
          </div>
        </div>
      ))}
    </div>
  );
}

function VisaBlock({ v }) {
  const steps = v.steps || [];
  const docs = v.documents || [];
  return (
    <>
      <NumbersTable rows={numberRows(v)} />
      {steps.length > 0 && (
        <>
          <h3 className="text-xl font-bold mt-10 mb-4">Steps, in order</h3>
          <ol className="space-y-3 max-w-3xl">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--color-axelis)] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <span className="text-[var(--color-navy)]/90 leading-relaxed pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </>
      )}
      {docs.length > 0 && (
        <>
          <h3 className="text-xl font-bold mt-10 mb-4">Documents checklist</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 max-w-5xl">
            {docs.map((d) => (
              <li key={d.item} className="flex gap-2.5 text-[var(--color-navy)]/90">
                <CheckCircle size={17} aria-hidden="true" className="shrink-0 mt-0.5 text-[var(--color-axelis)]" />
                <span>{d.item}</span>
              </li>
            ))}
          </ul>
          {docs[0]?.source && (
            <p className="mt-3 text-xs text-[var(--color-dim)]">Checklist from <Source url={docs[0].source} /></p>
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
      faqLd(url, f.visa_faq || []),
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
          <p className="text-lg md:text-xl text-[var(--color-navy)]/90 leading-relaxed max-w-3xl">{f.visa_summary}</p>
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
        <VisaBlock v={v} />
      </SectionShell>

      {extras.map((x) => (
        <SectionShell key={x.name} id={x.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} title={x.name} intro={x.summary}>
          <VisaBlock v={x} />
        </SectionShell>
      ))}

      {(refusals.length > 0 || changes.length > 0) && (
        <SectionShell id="watch-out" title="What gets files refused, and what changed recently">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {refusals.length > 0 && (
              <ul className="space-y-3">
                {refusals.map((r) => (
                  <li key={r.reason} className="flex gap-2.5">
                    <AlertTriangle size={17} aria-hidden="true" className="shrink-0 mt-0.5 text-[var(--color-axelis)]" />
                    <span className="text-[var(--color-navy)]/90">{r.reason} <Source url={r.source} /></span>
                  </li>
                ))}
              </ul>
            )}
            {changes.length > 0 && (
              <ul className="space-y-3">
                {changes.map((ch) => (
                  <li key={ch.what} className="rounded-xl bg-[var(--color-tint)] border border-[var(--color-rule)] p-4 text-sm">
                    <p className="font-bold">{ch.effective}</p>
                    <p className="text-[var(--color-navy)]/90 mt-1">{ch.what}</p>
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

      {(f.visa_faq || []).length > 0 && (
        <SectionShell id="faq" title={`${c.name} student visa questions`}>
          <Faq items={f.visa_faq} />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href={`/guide/${c.guide}`} className="text-[var(--color-axelis)] hover:underline">Study in {c.the}: full guide</Link>
            {hasScholarships && <Link href={`/scholarships/${country}`} className="text-[var(--color-axelis)] hover:underline">Scholarships in {c.the}</Link>}
            <Link href="/cost-index" className="text-[var(--color-axelis)] hover:underline">Cost index</Link>
          </div>
        </SectionShell>
      )}

      <FinalCta
        heading={`Get the ${c.name} visa file right the first time`}
        body="The first call is free. Bring your offer or shortlist and your funds plan, and we tell you what the file still needs before you book an appointment."
      />
    </main>
  );
}
