import React from 'react';
import PageHero from '@/components/PageHero';
import Link from 'next/link';
import { ArrowRight, Check, X, FileText, Scale, Undo2 } from 'lucide-react';

import { PLANS, YOUR_PART, LEGAL, CHARTER_DOCS, CHARTER_DOCS_PREVIOUS, GST_NOT_REFUNDED, CHARTER_EFFECTIVE } from '@/data/charterPromises';

/**
 * Every promise in the two student charters, on one page.
 *
 * Students asked for a clear picture of what they are agreeing to. The charters
 * were PDFs linked from payment pages, which is the one place nobody reads
 * before paying. This page states the same terms in plain language, plan by
 * plan, with the money-back conditions and the no-refund conditions given
 * equal weight: a page that only lists the good half is a sales page, not a
 * statement of terms.
 *
 * Source and the two unresolved disagreements are documented in
 * src/data/charterPromises.js.
 */

const CANONICAL = 'https://www.overseeducation.com/charters';

export const metadata = {
  title: 'Our Promises, in Writing',
  description:
    'Every promise in the Global Admissions Charter, the Europe Public Charter and the Ivy League Charter: what we do, what you pay and when, exactly when you get your money back, and when you do not.',
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
};

function SectionHead({ label, title, children }) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="label">{label}</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--color-navy)] sm:text-3xl text-balance">
        {title}
      </h2>
      {children && <p className="mt-3 leading-relaxed text-[var(--color-dim)] measure">{children}</p>}
    </div>
  );
}

function PlanTag({ plan }) {
  return (
    <div className="flex items-baseline justify-between gap-3 pb-4 mb-5 border-b border-[var(--color-rule)]">
      <h3 className="text-lg font-bold text-[var(--color-navy)]">
        {plan.name} <span className="text-[var(--color-dim)] font-semibold">({plan.short})</span>
      </h3>
      {plan.formerly ? (
        <span className="text-xs text-[var(--color-dim)] whitespace-nowrap">formerly {plan.formerly}</span>
      ) : null}
    </div>
  );
}

export default function ChartersPage() {
  return (
    <div className="bg-white">
      {/* ---------- Hero ---------- */}
      <PageHero photo="/photos/photo-1455390582262-044cdead277a-1600.jpg" at="50% 60%">
          <p className="label text-[#9EC0FF] mb-4">Student plans</p>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white tracking-tight text-balance mb-6">
            Every promise, in writing, before you pay.
          </h1>
          <p className="text-lg leading-relaxed text-white/90">
            Three plans. For each one: what we do for you, what you pay and when, exactly when
            your money comes back, and when it does not. This is the same agreement you accept
            at checkout, written so you can read it in five minutes.
          </p>
      </PageHero>
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-tint)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.key}
                className="rounded-[var(--radius-lg)] bg-white p-6 ring-1 ring-[var(--color-rule)] shadow-[var(--shadow-e-2)]"
              >
                <p className="text-xs font-bold uppercase tracking-[.12em] text-[var(--color-axelis)]">
                  {p.name}
                </p>
                <p className="mt-3 text-4xl font-black tracking-tight text-[var(--color-navy)] tabular-nums">
                  {p.headline}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-navy)]">{p.headlineNote}</p>
                <p className="mt-3 text-sm text-[var(--color-dim)] leading-relaxed">{p.for}</p>
                <a
                  href={`#${p.key}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-axelis)] underline underline-offset-4"
                >
                  Read every term
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- What you pay ---------- */}
      <section className="sec">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead label="Payment terms" title="What you pay, and exactly when.">
            Nothing is added later. 18% GST is added on top of every fee and shown on your receipt. Every amount below is on the checkout form before you pay. {GST_NOT_REFUNDED}
          </SectionHead>

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.key} id={p.key} className="scroll-mt-28">
                <PlanTag plan={p} />
                <div className="overflow-x-auto rounded-[var(--radius-lg)] ring-1 ring-[var(--color-rule)]">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[var(--color-tint)] text-left">
                        <th className="p-3 font-semibold text-[var(--color-dim)] text-xs uppercase tracking-wide">Fee</th>
                        <th className="p-3 font-semibold text-[var(--color-dim)] text-xs uppercase tracking-wide text-right">Amount</th>
                        <th className="p-3 font-semibold text-[var(--color-dim)] text-xs uppercase tracking-wide">When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.pay.map((row) => (
                        <tr key={row.what} className="border-t border-[var(--color-rule)] align-top">
                          <td className="p-3">
                            <span className="font-semibold text-[var(--color-navy)]">{row.what}</span>
                            <span className="block text-xs text-[var(--color-dim)] mt-0.5">{row.note}</span>
                          </td>
                          <td className="p-3 text-right font-bold text-[var(--color-navy)] tabular-nums whitespace-nowrap">
                            {row.amount}
                            {row.gst && <span className="block text-xs font-medium text-[var(--color-dim)]">{row.gst}</span>}
                          </td>
                          <td className="p-3 text-[var(--color-dim)]">{row.when}</td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-[var(--color-navy)]">
                        <td className="p-3 font-bold text-[var(--color-navy)]">The most you ever pay</td>
                        <td className="p-3 text-right font-bold text-[var(--color-navy)]" colSpan={2}>
                          {p.total}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Money back ---------- */}
      <section className="sec border-t border-[var(--color-rule)] bg-[var(--color-tint)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead label="Refunds" title="When your money comes back, and when it does not.">
            Both lists matter equally. Read the second one as carefully as the first. {GST_NOT_REFUNDED}
          </SectionHead>

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.key} className="rounded-[var(--radius-lg)] bg-white p-6 ring-1 ring-[var(--color-rule)]">
                <PlanTag plan={p} />

                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-emerald-700">
                  <Undo2 size={14} aria-hidden="true" /> You get it back
                </p>
                <ul className="mt-3 space-y-4 list-none p-0">
                  {p.refundYes.map((r) => (
                    <li key={r.title} className="flex gap-3">
                      <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[var(--color-navy)]">{r.title}</p>
                        <p className="text-sm text-[var(--color-dim)] leading-relaxed mt-0.5">{r.body}</p>
                        {r.note && <p className="text-xs text-[var(--color-dim)] mt-1.5 italic">{r.note}</p>}
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[#9A2222]">
                  <X size={14} aria-hidden="true" /> No refund if
                </p>
                <ul className="mt-3 space-y-2.5 list-none p-0">
                  {p.refundNo.map((r) => (
                    <li key={r} className="flex gap-3 text-sm text-[var(--color-dim)] leading-relaxed">
                      <X size={16} className="mt-0.5 shrink-0 text-[#9A2222]" aria-hidden="true" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-4 border-t border-[var(--color-rule)] text-sm text-[var(--color-navy)]">
                  <span className="font-semibold">How fast: </span>
                  {p.timeline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Scope ---------- */}
      <section className="sec border-t border-[var(--color-rule)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead label="What we do" title="What your plan includes." />
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.key}>
                <PlanTag plan={p} />
                <ul className="space-y-3 list-none p-0">
                  {p.scope.map((s) => (
                    <li key={s} className="flex gap-3 text-sm text-[var(--color-navy)] leading-relaxed">
                      <Check size={17} className="mt-0.5 shrink-0 text-[var(--color-axelis)]" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Your part ---------- */}
      <section className="sec border-t border-[var(--color-rule)] bg-[var(--color-tint)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead label="Your part" title="What we ask of you, on every plan." />
          <div className="grid gap-5 md:grid-cols-3">
            {YOUR_PART.map((y) => (
              <div key={y.title} className="rounded-[var(--radius-lg)] bg-white p-6 ring-1 ring-[var(--color-rule)]">
                <p className="font-bold text-[var(--color-navy)]">{y.title}</p>
                <p className="mt-2 text-sm text-[var(--color-dim)] leading-relaxed">{y.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Legal ---------- */}
      <section className="sec border-t border-[var(--color-rule)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead label="The legal part" title="How the agreement works." />
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {LEGAL.map((l) => (
              <div key={l.k} className="flex gap-3">
                <Scale size={17} className="mt-1 shrink-0 text-[var(--color-dim)]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[var(--color-navy)]">{l.k}</dt>
                  <dd className="m-0 mt-1 text-sm text-[var(--color-dim)] leading-relaxed">{l.v}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/products" className="btn btn-primary btn-lg">
              Choose a plan
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={CHARTER_DOCS.gac} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              <FileText size={17} aria-hidden="true" /> GAC charter (PDF)
            </a>
            <a href={CHARTER_DOCS.epc} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              <FileText size={17} aria-hidden="true" /> EPC charter (PDF)
            </a>
            <a href={CHARTER_DOCS.ilc} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              <FileText size={17} aria-hidden="true" /> ILC charter (PDF)
            </a>
          </div>
          <p className="mt-6 text-sm text-[var(--color-dim)]">
            Signed before {CHARTER_EFFECTIVE}? The visa-filing refund in the Refunds section above applies to you too, on the same terms. Everything else in your agreement stays as in the version you accepted:{' '}
            <a href={CHARTER_DOCS_PREVIOUS.gac} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GAC v2.0</a>,{' '}
            <a href={CHARTER_DOCS_PREVIOUS.epc} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">EPC v2.0</a>,{' '}
            <a href={CHARTER_DOCS_PREVIOUS.ilc} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">ILC v1.2</a>.
          </p>
          <p className="mt-3 text-sm text-[var(--color-dim)]">
            Questions before you pay: <a href="mailto:info@overseeducation.com" className="underline underline-offset-4">info@overseeducation.com</a> or +91 88823 20522.
          </p>
        </div>
      </section>
    </div>
  );
}
