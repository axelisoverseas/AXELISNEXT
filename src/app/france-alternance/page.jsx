import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, CheckCircle } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { cashfreeLinks } from '@/data/cashfreeLinks';
import {
  FRANCE_STEPS,
  FRANCE_NUMBERS,
  FRANCE_CONDITIONS,
  FRANCE_FAQ,
  FRANCE_FACTS_CHECKED,
} from '@/data/franceAlternance';

const URL = `${SITE_URL}/france-alternance`;
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export const metadata = {
  title: 'Study in France, Then a Paid Apprenticeship (Alternance) | Axelis',
  description:
    'A master’s in France with year 1 as regular study and a paid apprenticeship (alternance) in year 2 if an employer signs you. Real salary minimums, conditions and Axelis fees, for Indian students.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

const PLANS = [
  { slug: 'global-admissions-charter', when: 'Commissioned French private schools and business schools', page: '/products' },
  { slug: 'europe-public-charter', when: 'French public universities (state master’s)', page: '/products' },
];

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'France route: master’s with a possible paid apprenticeship in year 2',
      serviceType: 'Study abroad admissions and visa support',
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'India' },
      url: URL,
      offers: PLANS.map((p) => ({
        '@type': 'Offer',
        name: cashfreeLinks[p.slug].label,
        price: String(cashfreeLinks[p.slug].amount),
        priceCurrency: 'INR',
        url: cashfreeLinks[p.slug].url,
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: String(cashfreeLinks[p.slug].amount),
          priceCurrency: 'INR',
          valueAddedTaxIncluded: false,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FRANCE_FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function FranceAlternancePage() {
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="relative pt-28 lg:pt-32 pb-12 border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-axelis)] mb-4">
            France route
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 max-w-4xl">
            Study in France in year 1. Get paid to study in year 2, if an employer signs you.
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-navy)]/90 leading-relaxed max-w-3xl">
            Alternance is France’s apprenticeship master’s: you split time between school and a
            company, the company pays you, and your tuition is covered. For a student arriving from
            India it usually starts in year 2, and only with a signed contract. Here is the route,
            with the real numbers and the conditions.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/bookings" className="btn btn-primary btn-lg">
              Book a free France call <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/guide/study-in-france"
              className="inline-flex justify-center items-center gap-2 px-7 py-3.5 glass-storm font-bold rounded-xl hover:text-[var(--color-axelis)]"
            >
              Study in France guide
            </Link>
          </div>
        </div>
      </section>

      <section className="relative sec-sm border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">How the route works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FRANCE_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-6">
                <p className="text-sm font-bold text-[var(--color-axelis)] mb-1">Step {i + 1}</p>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-[var(--color-navy)]/85 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative sec-sm border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">The numbers</h2>
          <div className="rounded-2xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)]">
            {FRANCE_NUMBERS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-6 px-5 py-4 text-sm">
                <p className="font-bold">{k}</p>
                <p className="text-[var(--color-navy)]/85">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--color-dim)]">
            From French government and Campus France India pages, checked{' '}
            {new Date(FRANCE_FACTS_CHECKED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
            Rules and amounts change; we recheck them for your intake.
          </p>
        </div>
      </section>

      <section className="relative sec-sm border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Who this works for</h2>
          <ul className="space-y-3 max-w-3xl">
            {FRANCE_CONDITIONS.map((c) => (
              <li key={c} className="flex gap-2.5 text-[var(--color-navy)]/90">
                <CheckCircle size={17} aria-hidden="true" className="shrink-0 mt-0.5 text-[var(--color-axelis)]" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm text-[var(--color-navy)]/85 leading-relaxed">
            Several French schools do not offer alternance to students who have just arrived, whatever
            the law allows. Before you apply, Axelis gets each school’s policy for Indian applicants in
            writing.
          </p>
        </div>
      </section>

      <section id="fees" className="relative sec-sm scroll-mt-24 border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">What Axelis charges</h2>
          <p className="text-[var(--color-navy)]/85 max-w-3xl mb-6">
            No separate France price. Your charter depends on the school. The fee covers admission and
            the visa only: French law forbids charging an apprentice for an apprenticeship contract, and
            Axelis charges nothing for one.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLANS.map((p) => {
              const c = cashfreeLinks[p.slug];
              return (
                <div key={p.slug} className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-6 flex flex-col">
                  <h3 className="text-lg font-bold">{c.label}</h3>
                  <p className="text-sm text-[var(--color-navy)]/85 mt-1">{p.when}</p>
                  <p className="mt-3">
                    <span className="text-2xl font-extrabold tabular-nums text-[var(--color-axelis)]">{inr(c.amount)}</span>
                    <span className="ml-1.5 text-xs font-semibold text-[var(--color-dim)]">plus 18% GST</span>
                  </p>
                  <details className="mt-3">
                    <summary className="text-xs text-[var(--color-axelis)] cursor-pointer">Read before paying</summary>
                    <p className="mt-2 text-xs text-[var(--color-navy)]/85 leading-relaxed">{c.disclosure}</p>
                  </details>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 font-semibold text-[var(--color-axelis)] hover:underline"
                  >
                    Pay on Cashfree <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-[var(--color-navy)]/85">
            Not sure which applies? The first call is free, and we tell you which charter your shortlist
            falls under before you pay anything. All fees are on the{' '}
            <Link href="/pricing" className="underline underline-offset-2">price list</Link>.
          </p>
        </div>
      </section>

      <section id="faq" className="relative sec-sm scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Questions about alternance</h2>
          <div className="space-y-5">
            {FRANCE_FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold mb-1.5">{f.q}</h3>
                <p className="text-[var(--color-navy)]/85 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <Link href="/bookings" className="btn btn-primary btn-lg mt-10 inline-flex">
            Book a free France call <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
