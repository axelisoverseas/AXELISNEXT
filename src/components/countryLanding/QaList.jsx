import { Rich, Source } from './Parts';

/** Question headings with the sourced facts that answer them. */
export default function QaList({ items, here }) {
  return (
    <div className="divide-y divide-[var(--color-rule)] rounded-2xl border-2 border-[var(--color-rule)] bg-white">
      {items.map((it) => (
        <div key={it.id} id={`q-${it.id}`} className="p-5 md:p-6 scroll-mt-24">
          <h3 className="text-xl font-bold mb-3 text-[var(--color-navy)]">{it.q}</h3>
          {it.lead && <p className="text-lg text-[var(--color-navy)]/90 leading-relaxed mb-3">{it.lead}</p>}
          <ul className="space-y-3">
            {it.facts.map((f) => (
              <li key={`${f.label}-${f.text}`.slice(0, 80)} className="text-lg text-[var(--color-navy)]/90 leading-relaxed">
                {f.label && <span className="font-bold">{f.label}: </span>}
                <Rich text={f.text} here={here} /> <Source url={f.source} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
