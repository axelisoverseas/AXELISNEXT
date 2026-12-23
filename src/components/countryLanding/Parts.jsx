import Link from 'next/link';
import { ArrowRight, ExternalLink, PlayCircle } from 'lucide-react';
import { cashfreeLinks } from '@/data/cashfreeLinks';
import { getSession, formatDuration } from '@/data/sessions';
import { hostOf, COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS } from '@/data/countryLanding';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export function Source({ url }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm text-[var(--color-dim)] hover:text-[var(--color-axelis)] underline underline-offset-2 break-all"
    >
      {hostOf(url)} <ExternalLink size={13} aria-hidden="true" className="shrink-0" />
    </a>
  );
}

export function Breadcrumb({ trail, light = false }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${light ? 'text-base text-white/80' : 'text-sm text-[var(--color-dim)]'}`}>
      {trail.map((t, i) => (
        <span key={t.label}>
          {i > 0 && <span className="mx-1.5" aria-hidden="true">/</span>}
          {t.href ? (
            <Link href={t.href} className={light ? 'hover:text-white hover:underline' : 'hover:text-[var(--color-navy)]'}>{t.label}</Link>
          ) : (
            <span className={light ? 'text-white' : 'text-[var(--color-navy)]'}>{t.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function SectionShell({ id, title, intro, children, last = false }) {
  return (
    <section id={id} className={`relative sec-sm scroll-mt-24 ${last ? '' : 'border-b border-[var(--color-rule)]'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{title}</h2>
        {intro && <p className="text-lg md:text-xl text-[var(--color-navy)]/85 max-w-3xl mb-8 leading-relaxed">{intro}</p>}
        {!intro && <div className="mb-4" />}
        {children}
      </div>
    </section>
  );
}

export function CharterCards({ slugs, note }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {slugs.map((slug) => {
          const c = cashfreeLinks[slug];
          if (!c) return null;
          return (
            <div key={slug} className="rounded-2xl border-2 border-[var(--color-rule)] bg-white p-6 flex flex-col">
              <h3 className="text-xl font-bold">{c.label}</h3>
              <p className="mt-3">
                <span className="text-3xl font-extrabold tabular-nums text-[var(--color-axelis)]">{inr(c.amount)}</span>
                <span className="ml-1.5 text-sm font-semibold text-[var(--color-dim)]">plus 18% GST</span>
              </p>
              <details className="mt-3">
                <summary className="text-sm font-semibold text-[var(--color-axelis)] cursor-pointer py-2">Read before paying</summary>
                <p className="mt-1 text-sm text-[var(--color-navy)]/85 leading-relaxed">{c.disclosure}</p>
              </details>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 inline-flex items-center gap-1.5 min-h-11 font-semibold text-[var(--color-axelis)] hover:underline"
              >
                Pay on Cashfree <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
      {note && <p className="mt-5 text-lg text-[var(--color-navy)]/85 max-w-3xl">{note}</p>}
    </>
  );
}

export function SessionCards({ slugs }) {
  const list = slugs.map(getSession).filter(Boolean);
  if (!list.length) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {list.map((s) => (
        <Link
          key={s.slug}
          href={`/sessions/${s.slug}`}
          className="group rounded-2xl border-2 border-[var(--color-rule)] bg-white overflow-hidden hover:border-[var(--color-axelis)] transition-colors duration-200"
        >
          <div className="relative aspect-video bg-[var(--color-tint)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-[var(--color-navy)]/90 px-2 py-0.5 text-xs font-semibold text-white">
              <PlayCircle size={13} aria-hidden="true" /> {formatDuration(s.seconds)}
            </span>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-axelis)] mb-1">
              Real counselling session · {s.student}
            </p>
            <h3 className="text-lg font-bold leading-snug group-hover:text-[var(--color-axelis)]">{s.title}</h3>
            <p className="mt-2 text-base text-[var(--color-navy)]/80 leading-relaxed">{s.hook}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Faq({ items, here }) {
  return (
    <div className="divide-y divide-[var(--color-rule)] max-w-4xl rounded-2xl border-2 border-[var(--color-rule)] bg-white">
      {items.map((f) => (
        <div key={f.q} className="p-6">
          <h3 className="text-xl font-bold mb-2">{f.q}</h3>
          <p className="text-lg text-[var(--color-navy)]/90 leading-relaxed"><Rich text={f.a} here={here} /></p>
        </div>
      ))}
    </div>
  );
}

export function FinalCta({ heading, body }) {
  return (
    <section className="relative sec-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[var(--color-navy)] text-white p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-white">{heading}</h2>
          <p className="text-white/85 max-w-2xl leading-relaxed mb-6">{body}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/bookings" className="btn btn-primary btn-lg">
              Book a free call <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/40 font-bold text-white hover:border-white"
            >
              See every fee
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export const faqLd = (url, items) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbLd = (url, trail, siteUrl) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.label,
    item: t.href ? `${siteUrl}${t.href}` : url,
  })),
});

// ---------------------------------------------------------------------------
// Rich text: highlights money and durations, and links key terms to the page
// that explains them. Each term is linked once per block, never to `here`.
// ---------------------------------------------------------------------------
const TERMS = [
  ['Opportunity Card', '/student-visa/germany#opportunity-card'],
  ['Chancenkarte', '/student-visa/germany#opportunity-card'],
  ['Ausbildung', '/vocational'],
  ['blocked account', '/services'],
  ['Sperrkonto', '/services'],
  ['education loan', '/financing'],
  ['IELTS', '/test-prep'],
  ['PTE', '/test-prep'],
  ['TOEFL', '/test-prep'],
  ['Campus France', '/student-visa/france'],
  ['Etudes en France', '/student-visa/france'],
  ['alternance', '/france-alternance'],
  ['Universitaly', '/student-visa/italy'],
  ['Graduate visa', '/student-visa/uk'],
  ['OPT', '/student-visa/usa'],
  ['PGWP', '/student-visa/canada'],
  ['Stamp 1G', '/student-visa/ireland'],
  ['tuition waiver', '/scholarships/finland'],
  ['NL Scholarship', '/scholarships/netherlands'],
  ['accommodation', '/accommodation'],
  ['Global Admissions Charter', '/products'],
  ['Europe Public Charter', '/products'],
];
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const MONEY = String.raw`(?:₹|INR\s?|EUR\s?|USD\s?|CAD\s?|AUD\s?|GBP\s?|£|€|\$)\s?\d(?:[\d,]*\d)?(?:\.\d+)?(?:\s?(?:lakh|crore))?`;
const SPAN = String.raw`\b\d+(?:\.\d+)?\s?(?:to\s\d+\s)?(?:hours|weeks|days|working days|months|years|ECTS)\b`;
const RICH_RE = new RegExp(`(${MONEY}|${SPAN}|${TERMS.map(([t]) => `\\b${esc(t)}\\b`).join('|')})`, 'g');

export function Rich({ text, here }) {
  if (!text) return null;
  const used = new Set();
  const parts = String(text).split(RICH_RE);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const term = TERMS.find(([t]) => t === part);
    if (term) {
      const [, href] = term;
      const [path, hash] = href.split('#');
      if (used.has(href) || (here && path === here && !hash)) return part;
      used.add(href);
      const target = here && path === here ? `#${hash}` : href;
      return (
        <Link key={i} href={target} className="font-semibold text-[var(--color-axelis)] underline underline-offset-2 decoration-2 hover:decoration-[var(--color-axelis)]">
          {part}
        </Link>
      );
    }
    return (
      <mark key={i} className="bg-[#FFF1B8] text-[var(--color-navy)] font-bold rounded px-1 whitespace-nowrap">
        {part}
      </mark>
    );
  });
}

export function KeyFacts({ facts }) {
  if (!facts?.length) return null;
  return (
    <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {facts.map(([value, label]) => (
        <div key={label} className="rounded-2xl bg-[var(--color-navy)] text-white p-5 md:p-6">
          <p className="text-2xl md:text-4xl font-extrabold tracking-tight text-[#FFD84D] tabular-nums leading-tight">{value}</p>
          <p className="mt-2 text-sm md:text-base text-white/85 leading-snug">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function RelatedLinks({ here }) {
  const visas = VISA_SLUGS.filter((s) => `/student-visa/${s}` !== here);
  const schol = SCHOLARSHIP_SLUGS.filter((s) => `/scholarships/${s}` !== here);
  const more = [
    ['/student-visa', 'All student visa guides'],
    ['/scholarships', 'All scholarships'],
    ['/phdpays', 'PhDPays: funded PhDs abroad'],
    ['/france-alternance', 'France: study, then alternance'],
    ['/vocational', 'Ausbildung in Germany'],
    ['/pricing', 'Every Axelis fee'],
    ['/cost-index', 'Cost of studying, by country'],
    ['/test-prep', 'IELTS and PTE coaching'],
    ['/financing', 'Education loans'],
    ['/sessions', 'Real counselling sessions'],
    ['/university-finder', 'University finder'],
  ].filter(([h]) => h !== here);
  const chip = 'inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full border-2 border-[var(--color-rule)] bg-white text-base font-semibold text-[var(--color-navy)] hover:border-[var(--color-axelis)] hover:text-[var(--color-axelis)] transition-colors duration-200';
  return (
    <section className="relative sec-sm border-t border-[var(--color-rule)] bg-[var(--color-tint)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Student visa guides by country</h2>
          <ul className="flex flex-wrap gap-3">
            {visas.map((s) => (
              <li key={s}>
                <Link href={`/student-visa/${s}`} className={chip}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${COUNTRY_LANDING[s].flag}.svg`} alt="" width={22} height={16} className="rounded-sm" />
                  {COUNTRY_LANDING[s].name} visa
                </Link>
              </li>
            ))}
            {schol.map((s) => (
              <li key={`s-${s}`}>
                <Link href={`/scholarships/${s}`} className={chip}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${COUNTRY_LANDING[s].flag}.svg`} alt="" width={22} height={16} className="rounded-sm" />
                  {COUNTRY_LANDING[s].name} scholarships
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Also useful</h2>
          <ul className="flex flex-wrap gap-3">
            {more.map(([h, l]) => (
              <li key={h}><Link href={h} className={chip}>{l} <ArrowRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
