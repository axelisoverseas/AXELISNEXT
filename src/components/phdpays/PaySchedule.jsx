'use client';

import React, { useState } from 'react';

const GST = 1.18;
const money = (n) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** What each size costs with GST, and when each part is due. */
export function PaySchedule({ plans }) {
  const [i, setI] = useState(Math.max(0, plans.findIndex((p) => p.usual)));
  const p = plans[i];
  const success = p.success * GST;
  const parts = [
    ['After our check, once you sign', money(p.start * GST), 'Start fee'],
    ['Within 7 days of accepting a funded offer', money(success * 0.3), '30% of the success fee'],
    ['Within 7 days of your visa', money(success * 0.7), '70% of the success fee'],
  ];
  return (
    <div className="rounded-3xl bg-[var(--color-navy)] text-white p-6 md:p-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">What you pay, and when</h3>
          <p className="mt-2 text-lg text-white/90">Amounts here include 18% GST.</p>
        </div>
        <fieldset>
          <legend className="sr-only">Choose a size</legend>
          <div className="inline-flex rounded-xl bg-white/10 p-1">
            {plans.map((x, k) => (
              <label key={x.id} className={`relative cursor-pointer rounded-lg px-5 min-h-11 inline-flex items-center text-base font-bold transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${i === k ? 'bg-white text-[var(--color-navy)]' : 'text-white hover:bg-white/10'}`}>
                <input type="radio" name="phd-size" className="absolute inset-0 opacity-0 cursor-pointer" checked={i === k} onChange={() => setI(k)} />
                {x.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <ol aria-live="polite" className="mt-8 grid gap-4 md:grid-cols-3">
        {parts.map(([when, amount, what], k) => (
          <li key={when} className={`rounded-2xl p-5 md:p-6 ${k ? 'bg-white/10' : 'bg-white text-[var(--color-navy)]'}`}>
            <p className={`text-base font-bold ${k ? 'text-[#FFD84D]' : 'text-[var(--color-axelis)]'}`}>{what}</p>
            <p className="mt-2 text-3xl font-black tracking-tight tabular-nums">{amount}</p>
            <p className={`mt-2 text-base ${k ? 'text-white/90' : 'text-[var(--color-navy)]/90'}`}>{when}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-lg text-white/90">If you never accept a funded offer, you pay only the start fee.</p>
    </div>
  );
}
