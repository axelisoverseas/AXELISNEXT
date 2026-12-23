import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { RelatedLinks, KeyFacts, SectionShell, Source } from '@/components/countryLanding/Parts';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import {
  isPhdPaysOpen,
  PHDPAYS_PLANS,
  PHDPAYS_FACTS_CHECKED,
  PHDPAYS_PAY,
  PHDPAYS_STEPS,
  PHDPAYS_FIT,
  PHDPAYS_FUNDED,
  PHDPAYS_FAQ,
} from '@/data/phdpays';

const URL = `${SITE_URL}/phdpays`;
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
const WHATSAPP = `https://wa.me/918970224250?text=${encodeURIComponent('Hi, I want to check my profile for PhDPays.')}`;

// Rebuilt hourly so the opening notice disappears on its own.
export const revalidate = 3600;

export const metadata = {
  title: 'PhDPays: Funded and Salaried PhDs Abroad',
  description:
    'Help for Indian students applying to salaried and fully funded PhDs in 33 countries. ₹9,999 to ₹29,999 plus GST to start, and a success fee only if you accept a funded offer.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'PhDPays',
      serviceType: 'PhD application support',
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'India' },
      url: URL,
      offers: PHDPAYS_PLANS.map((p) => ({
        '@type': 'Offer',
        name: `PhDPays ${p.name}: ${p.applications} applications over ${p.months} months`,
        description: `Start fee. A success fee of ${inr(p.success)} plus GST is due only if the student accepts a funded offer.`,
        price: String(p.start),
        priceCurrency: 'INR',
        url: `${URL}#fees`,
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: String(p.start),
          priceCurrency: 'INR',
          valueAddedTaxIncluded: false,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: PHDPAYS_FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

function Actions() {
  return (
    <div className="mt-8 flex flex-col sm:flex-row gap-4">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
        Send us your profile on WhatsApp <ArrowRight size={18} aria-hidden="true" />
      </a>
      <Link
        href="/bookings"
        className="inline-flex justify-center items-center gap-2 px-7 py-3.5 glass-storm font-bold rounded-xl hover:text-[var(--color-axelis)]"
      >
        Book a free call
      </Link>
    </div>
  );
}

const CARD = 'rounded-2xl border-2 border-[var(--color-rule)] bg-white p-6';

export default function PhdPaysPage() {
  const open = isPhdPaysOpen();
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="relative pt-28 lg:pt-32 pb-12 border-b border-[var(--color-rule)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-axelis)] mb-4">
            PhDPays by Axelis
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 max-w-4xl">
            Your PhD should pay you.
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-navy)]/90 leading-relaxed max-w-3xl">
            In many countries a PhD is a job with a salary, or a scholarship that covers tuition and
            living costs. We help you find open, funded posts in 33 countries, check every application
            before you send it, and stay with you to the visa. You pay a small fee to start, and the
            larger fee only if you accept a funded offer.
          </p>
          {!open && (
            <p className="mt-6 inline-block rounded-xl bg-[var(--color-tint)] border-2 border-[var(--color-rule)] px-4 py-2.5 text-base font-semibold">
              PhDPays opens on 1 January 2027. You can send us your profile now, and our team starts on files on Monday 4 January.
            </p>
          )}
          <KeyFacts facts={[['33', 'Countries we cover'], ['15, 25 or 50', 'Applications, each checked by a person'], [inr(PHDPAYS_PLANS[0].start), 'Lowest start fee, plus GST'], ['₹0', 'Success fee if you never accept a funded offer']]} />
          <Actions />
        </div>
      </section>

      <SectionShell id="pay" title="What a funded PhD pays" intro="Four examples from the universities’ own pages, before tax. Each post has its own rules, and pay differs by country and by contract.">
        <div className="rounded-2xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)]">
          {PHDPAYS_PAY.map(([where, pay, note, url]) => (
            <div key={where} className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-6 px-5 md:px-6 py-5 text-base md:text-lg">
              <p className="font-bold">{where}</p>
              <p>{pay}</p>
              <p className="text-base text-[var(--color-navy)]/85">
                {note}
                <span className="block"><Source url={url} /></span>
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-[var(--color-dim)]">
          Checked {new Date(PHDPAYS_FACTS_CHECKED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
          We check the pay and rules again for every post on your list.
        </p>
      </SectionShell>

      <SectionShell id="fit" title="Is it for you?">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            ['You are likely a good fit if', PHDPAYS_FIT.yes, CheckCircle, 'text-[var(--color-axelis)]'],
            ['Not yet, if', PHDPAYS_FIT.no, XCircle, 'text-[var(--color-dim)]'],
          ].map(([title, items, Icon, tone]) => (
            <div key={title} className={CARD}>
              <h3 className="text-xl font-bold mb-4">{title}</h3>
              <ul className="space-y-3">
                {items.map((t) => (
                  <li key={t} className="flex gap-3 text-lg text-[var(--color-navy)]/90">
                    <Icon size={22} aria-hidden="true" className={`shrink-0 mt-1 ${tone}`} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-lg text-[var(--color-navy)]/85 max-w-3xl">
          If the answer is “not yet”, we tell you why and what to do in the next 90 days.
        </p>
      </SectionShell>

      <SectionShell id="how" title="How it works">
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PHDPAYS_STEPS.map((s, i) => (
            <li key={s.title} className={CARD}>
              <p className="text-base font-bold text-[var(--color-axelis)] mb-1">Step {i + 1}</p>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-lg text-[var(--color-navy)]/85 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <SectionShell id="fees" title="What it costs" intro="Three sizes. The price is the same for every country, and all fees are plus 18% GST. You pay the start fee only after our check, and after you sign the agreement.">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PHDPAYS_PLANS.map((p) => (
            <div key={p.id} className={`rounded-2xl border-2 bg-white p-6 ${p.usual ? 'border-[var(--color-axelis)]' : 'border-[var(--color-rule)]'}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold">{p.name}</h3>
                {p.usual && <span className="text-sm font-semibold text-[var(--color-axelis)]">The usual choice</span>}
              </div>
              <p className="mt-1 text-lg">{p.applications} applications over {p.months} months</p>
              <p className="mt-4">
                <span className="text-3xl font-extrabold tabular-nums text-[var(--color-axelis)]">{inr(p.start)}</span>
                <span className="ml-1.5 text-sm font-semibold text-[var(--color-dim)]">plus GST to start</span>
              </p>
              <p className="mt-2 text-lg">
                <strong className="tabular-nums">{inr(p.success)}</strong> plus GST, only if you accept a funded offer
              </p>
              <ul className="mt-5 pt-5 border-t border-[var(--color-rule)] space-y-2.5">
                {p.includes.map((t) => (
                  <li key={t} className="flex gap-2.5 text-base text-[var(--color-navy)]/90">
                    <CheckCircle size={18} aria-hidden="true" className="shrink-0 mt-1 text-[var(--color-axelis)]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-base text-[var(--color-navy)]/85 max-w-3xl">
          Every size includes the offer check, help with the visa file and arrival, and the Second Round
          Promise. The success fee is paid in two parts: 30% within 7 days of accepting, and 70% within 7
          days of your visa.
        </p>
        <p className="mt-3 text-sm text-[var(--color-dim)] max-w-3xl">
          * With our mentor panel. We confirm the start date in writing before you pay.
        </p>
        <h3 className="text-2xl font-bold mt-10 mb-4">What counts as a funded offer</h3>
        <p className="text-lg text-[var(--color-navy)]/85 max-w-3xl mb-5">The success fee is due only when all four are true.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PHDPAYS_FUNDED.map(([k, v]) => (
            <div key={k} className={CARD}>
              <p className="text-lg font-bold mb-1">{k}</p>
              <p className="text-lg text-[var(--color-navy)]/85">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-base text-[var(--color-navy)]/85 max-w-3xl">
          Costs that are not part of our fee: IELTS, apostille and translation, any university application
          fees, the visa, insurance, your flight and your first weeks abroad. We show you the list for your
          countries before you pay us.
        </p>
      </SectionShell>

      <section id="faq" className="relative sec-sm scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Questions about PhDPays</h2>
          <div className="space-y-5">
            {PHDPAYS_FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="text-xl font-bold mb-2">{f.q}</h3>
                <p className="text-lg text-[var(--color-navy)]/85 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <Actions />
        </div>
      </section>
      <RelatedLinks here="/phdpays" />
    </main>
  );
}
