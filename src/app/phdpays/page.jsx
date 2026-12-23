import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Banknote, CalendarCheck, CheckCircle, GraduationCap, Landmark, Plus, XCircle } from 'lucide-react';
import { RelatedLinks, Source } from '@/components/countryLanding/Parts';
import { FitCheck, PageGuide, Reveal, RouteStory } from '@/components/france/FranceInteractive';
import { PaySchedule } from '@/components/phdpays/PaySchedule';
import s from '@/components/france/france.module.css';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import {
  isPhdPaysOpen,
  PHDPAYS_PLANS,
  PHDPAYS_FACTS_CHECKED,
  PHDPAYS_PAY,
  PHDPAYS_STEPS,
  PHDPAYS_FIT,
  PHDPAYS_FUNDED,
  PHDPAYS_FIT_QUESTIONS,
  PHDPAYS_FIT_TEXT,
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

const IMG = '/photos/phdpays';
const H2 = 'text-3xl md:text-5xl font-black tracking-tight text-balance';
const WRAP = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const LEAD = 'mt-4 max-w-3xl text-lg md:text-xl leading-relaxed text-[var(--color-navy)]/90';
const ON_DARK = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white';

const SECTIONS = [
  ['top', 'Start'],
  ['pay', 'What a PhD pays'],
  ['how', 'How it works'],
  ['fit', 'Is it for you?'],
  ['fees', 'What it costs'],
  ['faq', 'Questions'],
];

// Photos are Adobe Stock licensed to Axelis, or Unsplash. They show cities and
// models, never a partner university or an Axelis student.
// Same order as PHDPAYS_PAY. The label names the city in the photo.
const PAY_MEDIA = [
  { flag: 'se', img: `${IMG}/stockholm.jpg`, city: 'Stockholm', at: '55% 60%' },
  { flag: 'nl', img: `${IMG}/amsterdam.jpg`, city: 'Amsterdam', at: '50% 50%' },
  { flag: 'ch', img: `${IMG}/zurich.jpg`, city: 'Zurich', at: '30% 50%' },
  { flag: 'cz', img: `${IMG}/prague.jpg`, city: 'Prague', at: '50% 35%' },
];

// Same order as PHDPAYS_STEPS.
const STEP_MEDIA = [
  { tab: 'Check', img: `${IMG}/check.jpg`, alt: 'A man working at a laptop in an office', at: '70% 50%' },
  { tab: 'Prepare', img: '/photos/photo-1434030216411-0b793f4b4173-1600.jpg', alt: 'A person writing notes at a desk', at: '45% 50%' },
  { tab: 'Choose', img: '/photos/photo-1532619675605-1ede6c2ed2b0-1600.jpg', alt: 'Two people talking through a plan at a whiteboard', at: '40% 50%' },
  { tab: 'Apply', img: '/photos/photo-1523240795612-9a054b0db644-1600.jpg', alt: 'Three people reading together at a library table', at: '40% 50%' },
  { tab: 'Interview', img: `${IMG}/interview.jpg`, alt: 'A smiling man on a laptop call at home', at: '58% 50%' },
  { tab: 'Go', img: `${IMG}/go.jpg`, alt: 'A woman holding a passport and looking at a plane', at: '80% 50%' },
];

const FUNDED_ICONS = [GraduationCap, Banknote, CalendarCheck, Landmark];

export default function PhdPaysPage() {
  const open = isPhdPaysOpen();
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageGuide sections={SECTIONS} />

      {/* Hero */}
      <section id="top" className={s.hero}>
        <div className={s.heroPhoto}>
          <Image src="/photos/photo-1524995997946-a1c2e315a42f-1600.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-center pt-7 pb-12 md:py-14 lg:pt-9 lg:pb-14 xl:py-16`}>
          <div>
            <p className="text-base font-bold text-[var(--color-axelis-light)]">PhDPays by Axelis</p>
            <h1 className="mt-2 text-5xl md:text-6xl xl:text-7xl font-black tracking-tight leading-[1.02] text-balance text-white">
              Your PhD should pay you.
            </h1>
            <p className="mt-4 xl:mt-6 text-lg xl:text-xl leading-relaxed text-white/90 max-w-2xl">
              In many countries a PhD is a job with a salary, or a scholarship that covers tuition and
              living costs. We help you find open, funded posts in 33 countries, check every application
              before you send it, and stay with you to the visa. You pay a small fee to start, and the
              larger fee only if you accept a funded offer.
            </p>
            {!open && (
              <p className="mt-5 max-w-2xl rounded-xl bg-white/12 border border-white/30 px-4 py-3 text-base font-bold text-white">
                PhDPays opens on 1 January 2027. You can send us your profile now, and our team starts on files on Monday 4 January.
              </p>
            )}
            <div className="mt-5 xl:mt-8 flex flex-col sm:flex-row gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`btn btn-primary btn-lg justify-center ${ON_DARK}`}>
                Send us your profile on WhatsApp <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#fit" className={`inline-flex justify-center items-center min-h-12 px-7 rounded-xl border-2 border-white/60 font-bold text-white hover:bg-white hover:text-[var(--color-navy)] transition-colors duration-200 ${ON_DARK}`}>
                Try the self-check
              </a>
            </div>
          </div>

          {/* The two fees at a glance */}
          <div className="rounded-3xl bg-white text-[var(--color-navy)] shadow-2xl overflow-hidden max-w-md w-full lg:justify-self-end">
            <div className="p-6">
              <p className="text-base font-bold text-[var(--color-axelis)]">To start</p>
              <p className="mt-1 text-4xl font-black tracking-tight tabular-nums">{inr(PHDPAYS_PLANS[0].start)}</p>
              <p className="mt-1 text-base text-[var(--color-navy)]/90">Lowest start fee, plus GST. You pay it after our check.</p>
            </div>
            <p className="bg-[#FFD84D] px-6 py-3 text-base font-black">Only if you accept a funded offer</p>
            <div className="p-6">
              <p className="text-base font-bold text-[var(--color-axelis)]">Success fee</p>
              <p className="mt-1 text-4xl font-black tracking-tight tabular-nums">{inr(PHDPAYS_PLANS[0].success)}</p>
              <p className="mt-1 text-base text-[var(--color-navy)]/90">Lowest success fee, plus GST. It is <b>₹0</b> if you never accept a funded offer.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-[var(--color-rule)]">
        <dl className={`${WRAP} grid sm:grid-cols-3 sm:divide-x divide-[var(--color-rule)]`}>
          {[['33', 'Countries we cover'], ['15, 25 or 50', 'Applications, each checked by a person'], ['3 working days', 'For a clear answer on a complete file']].map(([n, l]) => (
            <div key={l} className="flex flex-col-reverse justify-end py-5 sm:py-7 sm:px-6 sm:first:pl-0">
              <dt className="mt-1 text-base text-[var(--color-dim)]">{l}</dt>
              <dd className="text-3xl md:text-4xl font-black tracking-tight tabular-nums">{n}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Pay */}
      <section id="pay" className="relative sec-sm scroll-mt-16">
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>What a funded PhD pays</h2>
            <p className={LEAD}>
              Four examples from the universities’ own pages, before tax. Each post has its own rules, and pay differs by country and by contract.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {PHDPAYS_PAY.map(([where, pay, note, url], i) => {
              const m = PAY_MEDIA[i];
              return (
                <Reveal key={where} delay={(i % 2) * 80} className="rounded-3xl border-2 border-[var(--color-rule)] bg-white overflow-hidden">
                  <div className="relative aspect-[2/1]">
                    <Image src={m.img} alt={`${m.city} city view`} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" style={{ objectPosition: m.at }} />
                    <p className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-sm font-bold">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/flag-icons-main/flags/4x3/${m.flag}.svg`} alt="" width={20} height={15} className="rounded-[2px]" /> {m.city}
                    </p>
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="text-lg font-bold">{where}</h3>
                    <p className="mt-2 text-2xl md:text-3xl font-black tracking-tight tabular-nums text-[var(--color-axelis)]">{pay}</p>
                    <p className="mt-2 text-base text-[var(--color-navy)]/90">{note}</p>
                    <p className="mt-2"><Source url={url} /></p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-6 text-base text-[var(--color-dim)]">
            Checked {new Date(PHDPAYS_FACTS_CHECKED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
            We check the pay and rules again for every post on your list.
          </p>
        </div>
      </section>

      <RouteStory id="how" title="How it works" height="500vh" steps={PHDPAYS_STEPS.map((st, i) => ({ ...st, ...STEP_MEDIA[i] }))} />

      {/* Fit */}
      <section id="fit" className="relative sec-sm scroll-mt-16 bg-[var(--color-tint)]">
        <div className={WRAP}>
          <Reveal><h2 className={H2}>Is it for you?</h2></Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-start">
            <Reveal className="space-y-9">
              {[
                ['You are likely a good fit if', PHDPAYS_FIT.yes, CheckCircle, 'text-[var(--color-axelis)]'],
                ['Not yet, if', PHDPAYS_FIT.no, XCircle, 'text-[var(--color-dim)]'],
              ].map(([title, items, Icon, tone]) => (
                <div key={title}>
                  <h3 className="text-2xl font-black tracking-tight">{title}</h3>
                  <ul className="mt-4 space-y-3">
                    {items.map((t) => (
                      <li key={t} className="flex gap-3 text-lg leading-relaxed">
                        <Icon size={22} aria-hidden="true" className={`shrink-0 mt-1 ${tone}`} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-lg leading-relaxed text-[var(--color-navy)]/90">
                If the answer is “not yet”, we tell you why and what to do in the next 90 days.
              </p>
            </Reveal>
            <div className="grid gap-5">
              <FitCheck questions={PHDPAYS_FIT_QUESTIONS} text={PHDPAYS_FIT_TEXT} />
              <div className="relative min-h-60 rounded-3xl overflow-hidden">
                <Image src={`${IMG}/students.jpg`} alt="Students talking in a classroom" fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" style={{ objectPosition: '50% 35%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="relative sec-sm scroll-mt-16">
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>What it costs</h2>
            <p className={LEAD}>
              Three sizes. The price is the same for every country, and all fees are plus 18% GST. You pay the start fee only after our check, and after you sign the agreement.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PHDPAYS_PLANS.map((p) => (
              <div key={p.id} className={`rounded-3xl border-2 bg-white overflow-hidden ${p.usual ? 'border-[var(--color-axelis)] shadow-[var(--shadow-e-lift)]' : 'border-[var(--color-rule)]'}`}>
                <div className="p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-black tracking-tight">{p.name}</h3>
                    {p.usual && <span className="rounded-lg bg-[#FFD84D] px-3 py-1 text-sm font-bold">The usual choice</span>}
                  </div>
                  <p className="mt-1 text-lg">{p.applications} applications over {p.months} months</p>
                  <p className="mt-5">
                    <span className="block text-4xl md:text-5xl font-black tracking-tight tabular-nums text-[var(--color-axelis)]">{inr(p.start)}</span>
                    <span className="mt-1 block text-base font-bold text-[var(--color-dim)]">plus GST to start</span>
                  </p>
                  <p className="mt-4 text-lg">
                    <strong className="tabular-nums">{inr(p.success)}</strong> plus GST, only if you accept a funded offer
                  </p>
                  <ul className="mt-5 pt-5 border-t border-[var(--color-rule)] space-y-2.5">
                    {p.includes.map((t) => (
                      <li key={t} className="flex gap-2.5 text-base leading-relaxed">
                        <CheckCircle size={18} aria-hidden="true" className="shrink-0 mt-1 text-[var(--color-axelis)]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-navy)]/90 max-w-3xl">
            Every size includes the offer check, help with the visa file and arrival, and the Second Round
            Promise. The success fee is paid in two parts: 30% within 7 days of accepting, and 70% within 7
            days of your visa.
          </p>
          <p className="mt-3 text-base text-[var(--color-dim)] max-w-3xl">
            * With our mentor panel. We confirm the start date in writing before you pay.
          </p>
          <div className="mt-10"><PaySchedule plans={PHDPAYS_PLANS.map(({ id, name, usual, start, success }) => ({ id, name, usual, start, success }))} /></div>

          <Reveal className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:items-center">
            <div className="relative min-h-64 lg:self-stretch rounded-3xl overflow-hidden">
              <Image src="/photos/photo-1532094349884-543bc11b234d-1600.jpg" alt="Glass flasks on a laboratory bench" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
            <div>
              <h3 className="text-2xl md:text-4xl font-black tracking-tight">What counts as a funded offer</h3>
              <p className="mt-3 text-lg text-[var(--color-navy)]/90">The success fee is due only when all four are true.</p>
              <ul className="mt-5 divide-y divide-[var(--color-rule)]">
                {PHDPAYS_FUNDED.map(([k, v], i) => {
                  const Icon = FUNDED_ICONS[i];
                  return (
                    <li key={k} className="flex gap-4 py-4">
                      <Icon size={26} aria-hidden="true" className="shrink-0 mt-1 text-[var(--color-axelis)]" />
                      <div>
                        <p className="text-lg font-bold">{k}</p>
                        <p className="text-lg leading-relaxed text-[var(--color-navy)]/90">{v}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
          <p className="mt-10 rounded-3xl bg-[var(--color-tint)] p-6 md:p-7 text-lg leading-relaxed">
            Costs that are not part of our fee: IELTS, apostille and translation, any university application
            fees, the visa, insurance, your flight and your first weeks abroad. We show you the list for your
            countries before you pay us.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`relative sec-sm scroll-mt-16 bg-[var(--color-tint)] ${s.faq}`}>
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_1.9fr]`}>
          <h2 className={H2}>Questions about PhDPays</h2>
          <div className="rounded-3xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)]">
            {PHDPAYS_FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className="px-5 md:px-7">
                <summary className="flex items-center justify-between gap-5 py-5 min-h-11">
                  <h3 className="text-lg md:text-xl font-bold">{f.q}</h3>
                  <Plus size={22} aria-hidden="true" className="shrink-0 text-[var(--color-axelis)]" />
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-[var(--color-navy)]/90">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy)] text-white">
        <Image src={`${IMG}/stockholm-dusk.jpg`} alt="" fill sizes="100vw" className="object-cover -z-10" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,27,69,.93),rgba(16,27,69,.62))]" />
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-balance text-white max-w-2xl">Send us your CV and your research topic</h2>
          <p className="mt-4 text-lg md:text-xl leading-relaxed text-white/90 max-w-xl">Our PhD team replies with the next step for your file.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`btn btn-primary btn-lg justify-center ${ON_DARK}`}>
              Send us your profile on WhatsApp <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/bookings" className={`inline-flex justify-center items-center min-h-12 px-7 rounded-xl border-2 border-white/60 font-bold text-white hover:bg-white hover:text-[var(--color-navy)] transition-colors duration-200 ${ON_DARK}`}>
              Book a free call
            </Link>
          </div>
        </div>
      </section>
      <RelatedLinks here="/phdpays" />
    </main>
  );
}
