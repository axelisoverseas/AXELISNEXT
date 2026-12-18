import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { priceGroups, allPriceRows, PRICE_LIST_CHECKED } from '@/data/priceList';
import { SITE_URL, ORG_ID } from '@/lib/seo';

const URL = `${SITE_URL}/pricing`;

export const metadata = {
  title: 'Axelis Fees and Prices: Every Charter, Course and Service',
  description:
    'Every Axelis Overseas fee on one page: GAC ₹9,999, EPC and ILC ₹19,999 plus a success fee only on an accepted offer, Ausbildung ₹19,999, Option Sheet 2 ₹499, IELTS from ₹5,300, visa filing ₹10,000. Each with its Cashfree payment link.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

const FAQ = [
  {
    q: 'How much does Axelis Overseas charge?',
    a: 'It depends on the route. The Global Admissions Charter (UK, USA, Canada, Australia and more) is a ₹9,999 refundable deposit plus GST. The Europe Public Charter and the Ivy League Charter are ₹19,999 plus GST to start, and a ₹1,80,000 plus GST success fee only if you accept a qualifying offer. The Ausbildung Charter for Germany is ₹19,999 plus GST, and ₹1,80,000 plus GST only once your visa is granted. The first counselling session and the first university shortlist are free.',
  },
  {
    q: 'Is the first counselling session free?',
    a: 'Yes. The first counselling session and Option Sheet 1, your first university shortlist, cost nothing. A second, deeper shortlist (Option Sheet 2) is ₹499 including GST, and that ₹499 is adjusted against your charter fee if you enrol.',
  },
  {
    q: 'Do I get my money back if no university accepts me?',
    a: 'Yes for the first fee. On GAC, EPC and ILC the first fee is refunded if no university on your preference list makes you an offer. The 18% GST is never refunded. Full terms are in the cancellation and refund policy.',
  },
  {
    q: 'Is GST included in the prices?',
    a: 'No, except where a row says "GST included". 18% GST is added on top of every other price, and the payment form itemises it.',
  },
  {
    q: 'How do I pay Axelis?',
    a: 'Each price on this page links to a hosted Cashfree payment form in the name of Axelis Overseas Education Pvt Ltd. It accepts UPI, cards and net banking. You get a receipt from Cashfree and a GST tax invoice from Axelis.',
  },
  {
    q: 'Does Axelis charge for IELTS or PTE coaching?',
    a: 'Yes, as separate packs. IELTS starts at ₹5,300 per student for a couple batch and PTE at ₹4,600, plus GST. TOEFL and Duolingo coaching is ₹625 a session. A free demo class comes first.',
  },
];

function rowOffer(r) {
  return {
    '@type': 'Offer',
    name: r.name,
    category: r.group,
    price: String(r.price),
    priceCurrency: 'INR',
    url: r.payUrl || `${SITE_URL}${r.page}`,
    availability: 'https://schema.org/InStock',
    seller: { '@id': ORG_ID },
    priceSpecification: {
      '@type': 'PriceSpecification',
      price: String(r.price),
      priceCurrency: 'INR',
      valueAddedTaxIncluded: r.gst === 'GST included' || r.price === 0,
    },
    ...(r.later ? { description: r.later } : {}),
  };
}

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#page`,
      url: URL,
      name: 'Axelis fees and prices',
      dateModified: PRICE_LIST_CHECKED,
      about: { '@id': ORG_ID },
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${URL}#catalog`,
      name: 'Axelis Overseas price list',
      provider: { '@id': ORG_ID },
      itemListElement: allPriceRows.filter((r) => r.price !== null).map(rowOffer),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function PricingPage() {
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* HERO */}
      <section className="relative pt-28 lg:pt-32 pb-12 overflow-hidden border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-axelis)] mb-4">
            Price list
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 max-w-4xl">
            Every Axelis fee, on one page.
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-navy)]/90 leading-relaxed max-w-3xl">
            Each figure below is the whole Axelis fee for that item. Where a later fee exists, it is
            on the same row. Each payment link opens a hosted Cashfree form in the name of Axelis
            Overseas Education Pvt Ltd.
          </p>
          <p className="mt-4 text-sm text-[var(--color-dim)]">
            Prices and payment links checked {fmtDate(PRICE_LIST_CHECKED)}.
          </p>
          <nav aria-label="Price list sections" className="mt-8 flex flex-wrap gap-2">
            {priceGroups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="text-sm font-semibold px-3 py-1.5 rounded-full border border-[var(--color-rule)] bg-white hover:text-[var(--color-axelis)]"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {priceGroups.map((g) => (
        <section key={g.id} id={g.id} className="relative sec-sm scroll-mt-24 border-b border-[var(--color-rule)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-balance mb-2">{g.title}</h2>
            <p className="text-[var(--color-navy)]/85 max-w-3xl mb-6">{g.intro}</p>

            {/* Phones: one card per row, so the pay link is never off-screen. */}
            <ul className="md:hidden space-y-3">
              {g.rows.map((r) => (
                <li key={r.id} className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link href={r.page} className="font-bold hover:text-[var(--color-axelis)]">
                      {r.name}
                    </Link>
                    <span className="text-right whitespace-nowrap">
                      <span className="font-bold tabular-nums text-[var(--color-axelis)]">{r.priceText}</span>
                      {r.gst && <span className="block text-xs text-[var(--color-dim)]">{r.gst}</span>}
                    </span>
                  </div>
                  {r.later && <p className="mt-2 text-sm text-[var(--color-navy)]/85">{r.later}</p>}
                  {r.refund && <p className="mt-1 text-xs text-[var(--color-dim)]">{r.refund}</p>}
                  {r.disclosure && (
                    <details className="mt-2">
                      <summary className="text-xs text-[var(--color-axelis)] cursor-pointer">Read before paying</summary>
                      <p className="mt-2 text-xs text-[var(--color-navy)]/85 leading-relaxed">{r.disclosure}</p>
                    </details>
                  )}
                  <div className="mt-3">
                    {r.payUrl ? (
                      <a
                        href={r.payUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-axelis)]"
                      >
                        Pay on Cashfree <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={r.page} className="inline-flex items-center gap-1.5 font-semibold">
                        {r.price === 0 ? 'Start' : 'Details'} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="hidden md:block overflow-x-auto rounded-2xl border-2 border-[var(--color-rule)] bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-[var(--color-dim)] border-b border-[var(--color-rule)]">
                    <th scope="col" className="px-4 py-3 font-semibold">Item</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Axelis fee</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Later fee or terms</th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      <span className="sr-only">Links</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {g.rows.map((r) => (
                    <tr key={r.id} className="border-b last:border-b-0 border-[var(--color-rule)] align-top">
                      <th scope="row" className="px-4 py-4 text-left font-bold">
                        <Link href={r.page} className="hover:text-[var(--color-axelis)]">
                          {r.name}
                        </Link>
                        {r.disclosure && (
                          <details className="mt-2 font-normal">
                            <summary className="text-xs text-[var(--color-axelis)] cursor-pointer">
                              Read before paying
                            </summary>
                            <p className="mt-2 text-xs text-[var(--color-navy)]/85 leading-relaxed max-w-md">
                              {r.disclosure}
                            </p>
                          </details>
                        )}
                      </th>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="font-bold tabular-nums text-[var(--color-axelis)]">{r.priceText}</span>
                        {r.gst && <span className="block text-xs text-[var(--color-dim)]">{r.gst}</span>}
                      </td>
                      <td className="px-4 py-4 text-[var(--color-navy)]/85 leading-relaxed">
                        {r.later && <span className="block">{r.later}</span>}
                        {r.refund && <span className="block text-xs text-[var(--color-dim)] mt-1">{r.refund}</span>}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-right">
                        {r.payUrl ? (
                          <a
                            href={r.payUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-axelis)] hover:underline"
                          >
                            Pay on Cashfree <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link href={r.page} className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--color-axelis)]">
                            {r.price === 0 ? 'Start' : 'Details'} <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section id="faq" className="relative sec-sm scroll-mt-24 border-b border-[var(--color-rule)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Questions about fees</h2>
          <div className="space-y-5">
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold mb-1.5">{f.q}</h3>
                <p className="text-[var(--color-navy)]/85 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative sec-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-7 md:p-9">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-balance mb-3">
              Not sure which of these you need?
            </h2>
            <p className="text-[var(--color-navy)]/85 max-w-2xl mb-7 leading-relaxed">
              The first call is free. We tell you which charter fits, or that you need none of them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/bookings" className="btn btn-primary btn-lg">
                Book a free call <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/start"
                className="inline-flex justify-center items-center gap-2 px-7 py-3.5 glass-storm font-bold rounded-xl transition-colors hover:text-[var(--color-axelis)]"
              >
                Find your route
              </Link>
            </div>
            <p className="mt-6 text-xs text-[var(--color-dim)] leading-relaxed">
              Payments are governed by the{' '}
              <Link href="/policies/payment-terms" className="underline underline-offset-2">
                Payment Terms
              </Link>{' '}
              and the{' '}
              <Link href="/policies/cancellation-refund" className="underline underline-offset-2">
                Cancellation and Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
