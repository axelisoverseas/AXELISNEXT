import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Briefcase, CheckCircle, ExternalLink, GraduationCap, Plus } from 'lucide-react';
import { Rich, RelatedLinks } from '@/components/countryLanding/Parts';
import { FitCheck, PageGuide, PayByAge, Reveal, RouteStory } from '@/components/france/FranceInteractive';
import s from '@/components/france/france.module.css';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { cashfreeLinks } from '@/data/cashfreeLinks';
import {
  FRANCE_STEPS,
  FRANCE_CONDITIONS,
  FRANCE_FAQ,
  FRANCE_FACTS_CHECKED,
} from '@/data/franceAlternance';

const URL = `${SITE_URL}/france-alternance`;
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export const metadata = {
  title: 'Study in France, Then a Paid Apprenticeship (Alternance)',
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

const HERE = '/france-alternance';
const IMG = '/photos/france';

const SECTIONS = [
  ['top', 'Start'],
  ['route', 'How it works'],
  ['year-2', 'Year 2, both ways'],
  ['cities', 'Cities'],
  ['costs', 'What you pay'],
  ['fit', 'Check your fit'],
  ['fees', 'Axelis fees'],
  ['faq', 'Questions'],
];

// Photos of people, the hero, the Seine and the bridge are Adobe Stock, licensed to
// Axelis. They show models, not Axelis students. The real places are openly
// licensed: keep PHOTO_CREDITS below in step with them.
const STEP_MEDIA = [
  { tab: 'Study', img: `${IMG}/library-sainte-genevieve.jpg`, alt: 'The reading room of the Sainte-Geneviève library in Paris', at: '30% 50%' },
  { tab: 'Search', img: `${IMG}/student-laptop.jpg`, alt: 'A student working on a laptop outdoors', at: '62% 50%' },
  { tab: 'Work', img: `${IMG}/la-defense.jpg`, alt: 'La Défense, the business district west of Paris', at: '22% 50%' },
  { tab: 'Stay', img: `${IMG}/graduate.jpg`, alt: 'A graduate holding a degree certificate', at: '45% 50%' },
];

const PLACES = [
  { img: 'sorbonne-square', city: 'Paris', what: 'Place de la Sorbonne', alt: 'Place de la Sorbonne in Paris, with trees and the chapel', big: true },
  { img: 'lyon-3-campus', city: 'Lyon', what: 'Université Lyon 3, Manufacture des Tabacs', alt: 'Courtyard garden of the Lyon 3 university campus' },
  { img: 'bordeaux-sunset', city: 'Bordeaux', what: 'Place de la Bourse at sunset', alt: 'Two people in the mist at Place de la Bourse, Bordeaux' },
  { img: 'lille-night', city: 'Lille', what: 'The Grand-Place at night', alt: 'Lit buildings on the Grand-Place in Lille at night', wide: true },
];

// [photo, author, file page, licence, licence page]. Resized; cropped by the layout.
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const CC = 'https://creativecommons.org/licenses';
const PHOTO_CREDITS = [
  ['Sainte-Geneviève library', 'Marie-Lan Nguyen', `${COMMONS}Salle_de_lecture_Bibliotheque_Sainte-Genevieve_n01.jpg`, 'CC BY 2.0 FR', `${CC}/by/2.0/fr/deed.en`],
  ['La Défense', 'Guilhem Vellut', `${COMMONS}Parvis_@_Grande_Arche_@_La_D%C3%A9fense_@_Paris_(35053652091).jpg`, 'CC BY 2.0', `${CC}/by/2.0`],
  ['Place de la Sorbonne', 'Guilhem Vellut', `${COMMONS}Place_de_la_Sorbonne,_Paris_27_March_2017.jpg`, 'CC BY 2.0', `${CC}/by/2.0`],
  ['Lyon 3', 'Sebleouf', `${COMMONS}Universit%C3%A9_Lyon_3_-_Cour_sud_Manufacture_des_Tabacs_(avr_2022).jpg`, 'CC BY-SA 4.0', `${CC}/by-sa/4.0`],
  ['Bordeaux', 'Nikopol (Phillip Maiwald)', `${COMMONS}Bordeaux_place_de_la_bourse_sunset_and_fog_with_girls.jpg`, 'CC BY 3.0', `${CC}/by/3.0`],
];

const COSTS = [
  ['Year 1 tuition', 'Set by the school', 'You pay it as a regular student.'],
  ['Visa funds', '€877.50', 'A month, for applications from 1 August 2026.'],
  ['Campus France file', '₹20,000', 'The Etudes en France fee, from 1 August 2026.'],
  ['CVEC student fee', 'About €105', 'Still yours to pay in an apprenticeship year.'],
];

const H2 = 'text-3xl md:text-5xl font-black tracking-tight text-balance';
const WRAP = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export default function FranceAlternancePage() {
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageGuide sections={SECTIONS} />

      {/* Hero */}
      <section id="top" className={s.hero}>
        <div className={s.heroPhoto}>
          <Image src={`${IMG}/paris-rooftops.jpg`} alt="" fill priority sizes="100vw" />
        </div>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-center pt-7 pb-12 md:py-14 lg:pt-9 lg:pb-14 xl:py-16`}>
          <div>
            <p className="text-base font-bold text-[var(--color-axelis-light)]">France route for Indian graduates</p>
            <h1 className="mt-2 text-4xl md:text-5xl xl:text-6xl font-black tracking-tight leading-[1.06] text-balance text-white">
              Study in France in year 1. Get paid to study in year 2, if an employer signs you.
            </h1>
            <p className="mt-4 xl:mt-6 text-lg xl:text-xl leading-relaxed text-white/90 max-w-2xl">
              Alternance is France’s apprenticeship master’s. You split your time between school and a
              company, the company pays you, and your tuition is covered. Coming from India, it
              usually starts in year 2, and only with a signed contract.
            </p>
            <div className="mt-5 xl:mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/bookings" className="btn btn-primary btn-lg justify-center focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">
                Book a free France call <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#fit" className="inline-flex justify-center items-center min-h-12 px-7 rounded-xl border-2 border-white/60 font-bold text-white hover:bg-white hover:text-[var(--color-navy)] transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">
                Check your fit
              </a>
            </div>
          </div>

          {/* The two years at a glance */}
          <div className="rounded-3xl bg-white text-[var(--color-navy)] shadow-2xl overflow-hidden max-w-md w-full lg:justify-self-end">
            <div className="p-6">
              <p className="flex items-center gap-2 text-base font-bold text-[var(--color-axelis)]"><GraduationCap size={22} aria-hidden="true" /> Year 1</p>
              <p className="mt-1 text-2xl font-black tracking-tight">You study</p>
              <p className="mt-1 text-base text-[var(--color-navy)]/90">You pay tuition and bring your French to about B2.</p>
            </div>
            <p className="bg-[#FFD84D] px-6 py-3 text-base font-black">Only if an employer signs you</p>
            <div className="p-6">
              <p className="flex items-center gap-2 text-base font-bold text-[var(--color-axelis)]"><Briefcase size={22} aria-hidden="true" /> Year 2</p>
              <p className="mt-1 text-2xl font-black tracking-tight">You study and work</p>
              <p className="mt-1 text-base text-[var(--color-navy)]/90">Tuition is paid for you, and you earn at least <b>€1,005.60</b> a month at 21 to 25.</p>
            </div>
          </div>
        </div>
      </section>

      <RouteStory steps={FRANCE_STEPS.map((st, i) => ({ ...st, ...STEP_MEDIA[i] }))} />

      {/* Year 2, both ways */}
      <section id="year-2" className="relative sec-sm bg-[var(--color-tint)]">
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>Year 2 can go two ways</h2>
            <p className="mt-4 max-w-3xl text-lg md:text-xl leading-relaxed text-[var(--color-navy)]/90">
              The employer decides which one you get, so budget for the second.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
            <Reveal className="rounded-3xl bg-[var(--color-navy)] text-white p-6 md:p-9">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">An employer signs you</h3>
              <p className="mt-2 mb-7 text-lg text-white/90">Your tuition is paid for you and the employer pays you a salary.</p>
              <PayByAge />
            </Reveal>
            <Reveal delay={100} className="rounded-3xl bg-white border-2 border-[var(--color-rule)] p-6 md:p-9 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight">No contract</h3>
              <p className="mt-2 text-lg text-[var(--color-navy)]/90">You continue as a regular student.</p>
              <ul className="mt-6 space-y-4 text-lg leading-relaxed">
                <li><b>Tuition:</b> you pay year 2, as you did year 1.</li>
                <li><b>Salary:</b> there is no apprentice pay.</li>
                <li><b>Odds:</b> even among people who found a company, 67% called the search difficult.</li>
              </ul>
              <div className="relative mt-8 flex-1 min-h-44 rounded-2xl overflow-hidden">
                <Image src={`${IMG}/student-notes.jpg`} alt="A student reading notes in a university corridor" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" style={{ objectPosition: '50% 25%' }} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Real places */}
      <section id="cities" className="relative sec-sm">
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>Four French student cities</h2>
            <p className="mt-4 max-w-3xl text-lg md:text-xl leading-relaxed text-[var(--color-navy)]/90">
              Your school decides your city. Ask us which ones have programmes for your degree.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[17rem]">
            {PLACES.map((p) => (
              <li key={p.img} className={`relative isolate min-h-64 rounded-3xl overflow-hidden ${p.big ? 'sm:col-span-2 lg:row-span-2 sm:min-h-80' : ''} ${p.wide ? 'sm:col-span-2' : ''}`}>
                <Image src={`${IMG}/${p.img}.jpg`} alt={p.alt} fill sizes={p.big || p.wide ? '(min-width: 1152px) 560px, 100vw' : '(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw'} className="object-cover -z-10" />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(16,27,69,.92)_35%,transparent)] px-5 pb-5 pt-16 text-white">
                  <h3 className="text-2xl font-black tracking-tight text-white">{p.city}</h3>
                  <p className="text-base">{p.what}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className="relative sec-sm bg-[var(--color-tint)]">
        <div className={WRAP}>
          <Reveal><h2 className={H2}>What you pay before any salary</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative min-h-56 rounded-3xl overflow-hidden md:row-span-2">
              <Image src={`${IMG}/paris-seine.jpg`} alt="The Seine and the Eiffel Tower in Paris" fill sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: '32% 50%' }} />
            </div>
            {COSTS.map(([k, v, note], i) => (
              <Reveal key={k} delay={i * 60} className="rounded-3xl border-2 border-[var(--color-rule)] bg-white p-6 md:p-7">
                <h3 className="text-lg font-bold">{k}</h3>
                <p className="mt-3 text-3xl font-black tracking-tight tabular-nums text-[var(--color-axelis)]">{v}</p>
                <p className="mt-2 text-base md:text-lg leading-relaxed text-[var(--color-navy)]/90">{note}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-base text-[var(--color-dim)] leading-relaxed">
            Pay and cost figures on this page come from French government and Campus France India pages, checked{' '}
            {new Date(FRANCE_FACTS_CHECKED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
            Rules and amounts change, so we recheck them for your intake. See the{' '}
            <Link href="/student-visa/france" className="font-bold text-[var(--color-axelis)] underline underline-offset-2">France student visa guide</Link> and the{' '}
            <Link href="/guide/study-in-france" className="font-bold text-[var(--color-axelis)] underline underline-offset-2">Study in France guide</Link>.
          </p>
        </div>
      </section>

      {/* Fit */}
      <section id="fit" className="relative sec-sm">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start`}>
          <Reveal>
            <h2 className={H2}>Does this route fit you?</h2>
            <ul className="mt-7 space-y-4">
              {FRANCE_CONDITIONS.map((c) => (
                <li key={c} className="flex gap-3 text-lg leading-relaxed">
                  <CheckCircle size={22} aria-hidden="true" className="shrink-0 mt-1 text-[var(--color-axelis)]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-navy)]/90">
              Several French schools do not offer alternance to students who have just arrived,
              whatever the law allows. Before you apply, Axelis gets each school’s policy for Indian
              applicants in writing.
            </p>
          </Reveal>
          <FitCheck />
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="relative sec-sm bg-[var(--color-tint)]">
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>What Axelis charges</h2>
            <p className="mt-4 text-lg md:text-xl leading-relaxed text-[var(--color-navy)]/90 max-w-3xl">
              No separate France price. Your charter depends on the school. The fee covers admission
              and the visa only: French law forbids charging an apprentice for an apprenticeship
              contract, and Axelis charges nothing for one.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLANS.map((p) => {
              const c = cashfreeLinks[p.slug];
              return (
                <div key={p.slug} className="rounded-3xl border-2 border-[var(--color-rule)] bg-white p-6 md:p-8 flex flex-col">
                  <h3 className="text-2xl font-black tracking-tight">{c.label}</h3>
                  <p className="mt-1 text-lg text-[var(--color-navy)]/90">{p.when}</p>
                  <p className="mt-5">
                    <span className="text-4xl md:text-5xl font-black tracking-tight tabular-nums text-[var(--color-axelis)]">{inr(c.amount)}</span>
                    <span className="ml-2 text-base font-bold text-[var(--color-dim)]">plus 18% GST</span>
                  </p>
                  <details className="mt-4 mb-5">
                    <summary className="min-h-11 inline-flex items-center text-base font-bold text-[var(--color-axelis)] cursor-pointer hover:underline">Read before paying</summary>
                    <p className="mt-1 text-base text-[var(--color-navy)]/90 leading-relaxed">{c.disclosure}</p>
                  </details>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg mt-auto self-start">
                    Pay on Cashfree <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--color-navy)]/90">
            Not sure which applies? The first call is free, and we tell you which charter your
            shortlist falls under before you pay anything. All fees are on the{' '}
            <Link href="/pricing" className="font-bold text-[var(--color-axelis)] underline underline-offset-2">price list</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`relative sec-sm ${s.faq}`}>
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_1.9fr]`}>
          <h2 className={H2}>Questions about alternance</h2>
          <div className="rounded-3xl border-2 border-[var(--color-rule)] bg-white divide-y divide-[var(--color-rule)]">
            {FRANCE_FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className="px-5 md:px-7">
                <summary className="flex items-center justify-between gap-5 py-5 min-h-11">
                  <h3 className="text-lg md:text-xl font-bold">{f.q}</h3>
                  <Plus size={22} aria-hidden="true" className="shrink-0 text-[var(--color-axelis)]" />
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-[var(--color-navy)]/90"><Rich text={f.a} here={HERE} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy)] text-white">
        <Image src={`${IMG}/paris-bridge-dusk.jpg`} alt="" fill sizes="100vw" className="object-cover -z-10" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,27,69,.93),rgba(16,27,69,.62))]" />
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-balance text-white max-w-2xl">Ask us which French schools fit your profile</h2>
          <p className="mt-4 text-lg md:text-xl leading-relaxed text-white/90 max-w-xl">Bring your degree, your age, your French level and your budget for two years. The first call is free.</p>
          <Link href="/bookings" className="btn btn-primary btn-lg mt-8 inline-flex focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">
            Book a free France call <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <RelatedLinks here={HERE} />
      <details className={`${WRAP} pb-10 text-base text-[var(--color-dim)]`}>
        <summary className="inline-flex min-h-11 items-center cursor-pointer font-bold hover:underline">Photo credits</summary>
        <ul className="mt-1 space-y-1">
          {PHOTO_CREDITS.map(([what, by, page, lic, licUrl]) => (
            <li key={what}>
              <a href={page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{what}</a>, {by},{' '}
              <a href={licUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{lic}</a>, resized and cropped
            </li>
          ))}
          <li>Lille: public domain (CC0). Other photos: Adobe Stock; the people are models. Showing a place does not mean Axelis represents that university.</li>
        </ul>
      </details>
    </main>
  );
}
