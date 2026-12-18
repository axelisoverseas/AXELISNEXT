import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Linkedin, Youtube } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';

/**
 * Founder page. Every fact here comes from Rishabh's own LinkedIn profile
 * (experience section and his own posts, read 19 Dec 2026) or from this
 * site. Student counts are left out on purpose: the profile carries two
 * different figures (2000+ helped, 100+ placed) and they need reconciling
 * before either goes on a page.
 */

const URL = `${SITE_URL}/rishabh-agrawal`;
const LINKEDIN = 'https://www.linkedin.com/in/rishabhagrawal1828/';
const COMPANY_LI = 'https://www.linkedin.com/company/axelis-overseas-education-pvt-ltd/';
const YT = 'https://www.youtube.com/@axelisoverseas';
const PHOTO = '/assets/exweb/rishabh-agrawal.png';

export const metadata = {
  title: 'Rishabh Agrawal, Founder of Axelis Overseas Education',
  description:
    'Rishabh Agrawal founded Axelis Overseas Education in 2023 after studying at Cardiff University. 800+ university partners in 29 countries, ₹30 crore+ in education loans facilitated, fees published upfront.',
  alternates: { canonical: '/rishabh-agrawal' },
  openGraph: {
    type: 'profile',
    title: 'Rishabh Agrawal, Founder of Axelis Overseas Education',
    description: 'From a printing press in Bilaspur to a study-abroad company that starts with funding, not applications.',
    url: URL,
    images: [{ url: PHOTO }],
  },
};

const PROOF = [
  ['800+', 'university partners'],
  ['29', 'countries'],
  ['₹30 Cr+', 'education loans facilitated'],
  ['2023', 'founded in Bengaluru'],
];

const TIMELINE = [
  ['2017', 'Trainee, Rajdeep Flex, Bilaspur', 'First job on a print shop floor in Chhattisgarh.'],
  ['2019', 'Business development, Bilaspur Printers', 'Ran sales and operations at the family press for four years. Visiting cards, wedding orders, LED boards, wholesale machinery.'],
  ['2022', 'Cardiff, Wales', 'Studied at Cardiff University and worked shifts at The Angel Hotel. Saw how little help students from tier-2 India got before they landed.'],
  ['2022', 'Market analyst, Hungama Digital Media', 'Consumer research, competitor analysis and pricing models.'],
  ['2023', 'Hiring partnerships, AlmaBetter', 'Built hiring partner relationships and led a team of hiring specialists.'],
  ['Jul 2023', 'Founded Axelis Overseas Education', 'Bengaluru. Counselling, admissions and visa files for Germany, Europe, the UK, Ireland, Australia, the USA and Canada.'],
];

const RULES = [
  ['Funding first, applications second.', 'There is no point getting an admit letter if you cannot afford the flight ticket. Every plan starts with what the family can actually fund.'],
  ['Employability over prestige.', 'A world ranking is not a reason. We pick the university by what its graduates earn and where they get hired.'],
  ['Read every module.', 'A course name is marketing. The module list tells you what you will actually learn, so we open the link and read it.'],
  ['Two countries, side by side.', 'One-country plans feel like commitment and fail like gambles. We run two pipelines in parallel until the visa is stamped.'],
  ['Prices on the website.', 'Every Axelis fee is published before the first call. If it is not on the price list, you do not pay it.'],
];

const LATEST = [
  'Tuition was £28,000. She paid £23,000.',
  'An Ausbildung pays you while you learn.',
  'You rank a university by its world ranking. We choose it by employability.',
  'Your last degree decides the application abroad. School marks are not the whole story.',
];

export default function FounderPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${URL}#page`,
        url: URL,
        name: metadata.title,
        dateModified: '2026-12-19',
        mainEntity: { '@id': `${URL}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${URL}#person`,
        name: 'Rishabh Agrawal',
        jobTitle: 'Founder and Managing Director',
        image: `${SITE_URL}${PHOTO}`,
        url: URL,
        sameAs: [LINKEDIN],
        worksFor: { '@id': ORG_ID },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Cardiff University' },
        homeLocation: { '@type': 'Place', name: 'Bengaluru, India' },
        knowsAbout: ['Study abroad admissions', 'Ausbildung in Germany', 'Student visas', 'Education loans', 'Public universities in Europe'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
          { '@type': 'ListItem', position: 3, name: 'Rishabh Agrawal', item: URL },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0B1433] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* HERO */}
      <section className="relative overflow-hidden pt-32 lg:pt-40 pb-20">
        <div aria-hidden="true" className="absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-[#2B50D6]/30 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-end">
          <div>
            <p className="text-sm md:text-base font-bold uppercase tracking-[0.25em] text-[#FFD84D]">
              Founder · Axelis Overseas Education
            </p>
            <h1 className="mt-6 text-6xl sm:text-7xl lg:text-[8.5rem] font-black leading-[0.9] tracking-tight">
              Rishabh
              <br />
              Agrawal
            </h1>
            <p className="mt-10 max-w-2xl text-2xl md:text-3xl font-semibold leading-snug text-white/90">
              “Operations is not a function. It’s a promise you make to a stranger you’ll never meet.”
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2.5 min-h-12 px-6 rounded-full bg-[#FFD84D] text-[#0B1433] text-lg font-bold hover:bg-white transition-colors duration-200"
              >
                <Linkedin size={20} aria-hidden="true" /> Follow on LinkedIn
              </a>
              <Link
                href="/bookings"
                className="inline-flex items-center gap-2.5 min-h-12 px-6 rounded-full border-2 border-white/40 text-lg font-bold hover:border-white transition-colors duration-200"
              >
                Book a call with the team <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-4 ring-[#FFD84D]">
              <Image src={PHOTO} alt="Rishabh Agrawal, founder of Axelis Overseas Education" fill priority sizes="(max-width: 1024px) 90vw, 36vw" className="object-cover" />
            </div>
            <p className="absolute -bottom-5 left-6 rounded-full bg-white text-[#0B1433] px-5 py-2 text-base font-bold shadow-xl">
              Bilaspur → Cardiff → Bengaluru
            </p>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="border-y border-white/10 bg-[#101C45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF.map(([n, l]) => (
            <div key={l}>
              <p className="text-5xl md:text-6xl font-black text-[#FFD84D] tabular-nums">{n}</p>
              <p className="mt-2 text-lg text-white/80">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ORIGIN */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD84D]">3 AM. Bilaspur. 2019.</p>
          <h2 className="mt-4 text-4xl md:text-6xl font-black leading-tight">800 wedding cards. 31 hours. No excuses.</h2>
          <div className="mt-10 space-y-6 text-xl md:text-2xl leading-relaxed text-white/85">
            <p>
              A Heidelberg press at his father’s print shop ruined a wedding order because the plates were out by
              0.4 millimetres. Rishabh called the bride’s father at 6 AM. The answer was one line:{' '}
              <em className="text-white">“Beta, ek ladki ki shaadi hai. Theek kar do.”</em>
            </p>
            <p>The cards were reprinted by sunset. He did not sleep for 31 hours.</p>
            <p>
              Today the strangers are 19-year-olds from across India, trusting Axelis with the biggest decision of
              their lives so far. <strong className="text-[#FFD84D]">The promise is the same.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* RULES */}
      <section className="py-24 bg-white text-[#0B1433]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#2B50D6]">How Axelis is run</p>
          <h2 className="mt-4 text-4xl md:text-6xl font-black leading-tight max-w-4xl">
            We are not built for scale. We are built to get you funded and admitted.
          </h2>
          <ol className="mt-14 grid md:grid-cols-2 gap-6">
            {RULES.map(([t, b], i) => (
              <li key={t} className="rounded-3xl border-2 border-[#0B1433]/10 p-8 hover:border-[#2B50D6] transition-colors duration-200">
                <p className="text-6xl font-black text-[#2B50D6]/20 tabular-nums">0{i + 1}</p>
                <h3 className="mt-2 text-2xl md:text-3xl font-black">{t}</h3>
                <p className="mt-3 text-lg md:text-xl leading-relaxed text-[#0B1433]/80">{b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-bold">
            <Link href="/pricing" className="text-[#2B50D6] underline underline-offset-4">See every Axelis fee</Link>
            <Link href="/student-visa" className="text-[#2B50D6] underline underline-offset-4">Visa guides by country</Link>
            <Link href="/financing" className="text-[#2B50D6] underline underline-offset-4">Education loans</Link>
            <Link href="/vocational" className="text-[#2B50D6] underline underline-offset-4">Ausbildung in Germany</Link>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD84D]">The road here</p>
          <h2 className="mt-4 text-4xl md:text-6xl font-black">Shop floor first. Then the world.</h2>
          <ol className="mt-14 border-l-4 border-[#FFD84D]/40 space-y-12">
            {TIMELINE.map(([y, t, b]) => (
              <li key={t} className="relative pl-8 md:pl-12">
                <span aria-hidden="true" className="absolute -left-[14px] top-1.5 h-6 w-6 rounded-full bg-[#FFD84D] ring-4 ring-[#0B1433]" />
                <p className="text-lg font-black text-[#FFD84D]">{y}</p>
                <h3 className="mt-1 text-2xl md:text-3xl font-bold">{t}</h3>
                <p className="mt-2 text-lg md:text-xl text-white/75 leading-relaxed">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* LATEST */}
      <section className="py-24 bg-[#101C45] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD84D]">Lately on LinkedIn</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-black">Straight answers, every day.</h2>
            </div>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-2 text-lg font-bold text-[#FFD84D] hover:text-white">
              All posts <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-12 grid md:grid-cols-2 gap-5">
            {LATEST.map((l) => (
              <li key={l}>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="block h-full rounded-3xl bg-white/5 border-2 border-white/10 p-7 text-2xl font-bold leading-snug hover:border-[#FFD84D] transition-colors duration-200">
                  “{l}”
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={YT} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full border-2 border-white/30 text-lg font-bold hover:border-white">
              <Youtube size={20} aria-hidden="true" /> Full counselling sessions on YouTube
            </a>
            <a href={COMPANY_LI} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full border-2 border-white/30 text-lg font-bold hover:border-white">
              <Linkedin size={20} aria-hidden="true" /> Axelis on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            A kid from a tier-2 city deserves the same shot as a kid from South Bombay.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/bookings" className="inline-flex items-center gap-2.5 min-h-12 px-7 rounded-full bg-[#FFD84D] text-[#0B1433] text-lg font-bold hover:bg-white">
              Book a free call <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/about" className="inline-flex items-center gap-2.5 min-h-12 px-7 rounded-full border-2 border-white/40 text-lg font-bold hover:border-white">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
