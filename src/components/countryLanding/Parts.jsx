import Link from 'next/link';
import { ArrowRight, ExternalLink, PlayCircle } from 'lucide-react';
import { cashfreeLinks } from '@/data/cashfreeLinks';
import { getSession, formatDuration } from '@/data/sessions';
import { hostOf } from '@/data/countryLanding';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export function Source({ url }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs text-[var(--color-dim)] hover:text-[var(--color-axelis)] underline underline-offset-2 break-all"
    >
      {hostOf(url)} <ExternalLink size={11} aria-hidden="true" className="shrink-0" />
    </a>
  );
}

export function Breadcrumb({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[var(--color-dim)] mb-6">
      {trail.map((t, i) => (
        <span key={t.label}>
          {i > 0 && <span className="mx-1.5" aria-hidden="true">/</span>}
          {t.href ? (
            <Link href={t.href} className="hover:text-[var(--color-navy)]">{t.label}</Link>
          ) : (
            <span className="text-[var(--color-navy)]">{t.label}</span>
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
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">{title}</h2>
        {intro && <p className="text-[var(--color-navy)]/85 max-w-3xl mb-6">{intro}</p>}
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
              <h3 className="text-lg font-bold">{c.label}</h3>
              <p className="mt-3">
                <span className="text-2xl font-extrabold tabular-nums text-[var(--color-axelis)]">{inr(c.amount)}</span>
                <span className="ml-1.5 text-xs font-semibold text-[var(--color-dim)]">plus 18% GST</span>
              </p>
              <details className="mt-3">
                <summary className="text-xs text-[var(--color-axelis)] cursor-pointer py-2">Read before paying</summary>
                <p className="mt-1 text-xs text-[var(--color-navy)]/85 leading-relaxed">{c.disclosure}</p>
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
      {note && <p className="mt-4 text-sm text-[var(--color-navy)]/85 max-w-3xl">{note}</p>}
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
            <h3 className="font-bold leading-snug group-hover:text-[var(--color-axelis)]">{s.title}</h3>
            <p className="mt-2 text-sm text-[var(--color-navy)]/80 leading-relaxed">{s.hook}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="space-y-5 max-w-4xl">
      {items.map((f) => (
        <div key={f.q}>
          <h3 className="font-bold mb-1.5">{f.q}</h3>
          <p className="text-[var(--color-navy)]/85 leading-relaxed">{f.a}</p>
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
