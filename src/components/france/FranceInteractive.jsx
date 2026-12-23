'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import s from './france.module.css';

const FOCUS = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-axelis)]';

/** Runs `fn` on scroll and resize, at most once a frame. */
function useScrollFrame(fn) {
  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; fn(); };
    const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Thin reading bar at the top, and section dots on wide screens. */
export function PageGuide({ sections }) {
  const bar = useRef(null);
  const [now, setNow] = useState(sections[0][0]);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    let cur = sections[0][0];
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id;
    });
    setNow(cur);
  });
  return (
    <>
      <div ref={bar} className={s.progress} aria-hidden="true" />
      <nav className={s.dots} aria-label="On this page">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} aria-current={now === id ? 'true' : undefined} className={FOCUS}>
            <span aria-hidden="true">{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

/** Fades content in the first time it scrolls into view. Without script it is simply there. */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.classList.add(s.wait);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add(s.show);
      el.classList.remove(s.wait);
      io.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => { io.disconnect(); el.classList.remove(s.wait); };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Steps as full-screen slides, driven by scroll or by the step buttons. The France page uses the defaults. */
export function RouteStory({ steps, id = 'route', title = 'How the route works', height }) {
  const ref = useRef(null);
  const [now, setNow] = useState(0);
  const track = () => ref.current.offsetHeight - window.innerHeight;
  useScrollFrame(() => {
    if (!ref.current) return;
    const p = -ref.current.getBoundingClientRect().top / Math.max(track(), 1);
    setNow(Math.max(0, Math.min(steps.length - 1, Math.floor(p * steps.length))));
  });
  const go = (i) => {
    const top = window.scrollY + ref.current.getBoundingClientRect().top;
    window.scrollTo({ top: top + track() * ((i + 0.5) / steps.length), behavior: 'smooth' });
  };
  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-h`} className={`relative bg-white ${s.route}`} style={height ? { '--route-h': height, '--step-min': '56px' } : undefined}>
      <div className={`${s.stage}`}>
        <div className={s.stageInner}>
          <div className={`${s.stageHead} mb-8`}>
            <h2 id={`${id}-h`} className="text-3xl md:text-4xl font-black tracking-tight">{title}</h2>
          </div>
          <ol className={s.steps}>
            {steps.map((st, i) => (
              <li key={st.title} className={`${s.step} ${i <= now ? s.seen : ''} ${i === now ? s.on : ''}`}>
                <div className={s.photo}>
                  <Image src={st.img} alt={st.alt} fill sizes="(min-width: 700px) 50vw, 100vw" style={{ objectPosition: st.at || '50% 50%' }} />
                </div>
                <div className={`${s.copy} mt-5 min-[700px]:mt-0`}>
                  <p className="text-base font-bold text-[var(--color-axelis)]">Step {i + 1} of {steps.length}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl xl:text-4xl font-black tracking-tight leading-tight text-balance">{st.title}</h3>
                  <p className="mt-4 text-lg xl:text-xl leading-relaxed text-[var(--color-navy)]/90">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={s.stepper} role="group" aria-label="Go to a step">
            {steps.map((st, i) => (
              <button key={st.title} type="button" onClick={() => go(i)} aria-label={`Step ${i + 1}: ${st.title}`} aria-current={i === now ? 'step' : undefined} data-done={i <= now ? '' : undefined} className={FOCUS}>
                {st.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PAY = [
  { age: '21 to 25', amount: 1005.6, share: '53% of the French minimum wage' },
  { age: '26 to 29', amount: 1897.35, share: 'the full French minimum wage' },
];
const FUNDS = 877.5;
const eur = (n) => `€${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Legal minimum pay by age, next to the living costs France asks a student to show. */
export function PayByAge() {
  const [i, setI] = useState(0);
  const p = PAY[i];
  return (
    <div>
      <fieldset>
        <legend className="text-base font-bold text-white">Your age when the contract starts</legend>
        <div className="mt-3 inline-flex rounded-xl bg-white/10 p-1">
          {PAY.map((x, k) => (
            <label key={x.age} className={`relative cursor-pointer rounded-lg px-5 min-h-11 inline-flex items-center text-base font-bold transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${i === k ? 'bg-white text-[var(--color-navy)]' : 'text-white hover:bg-white/10'}`}>
              <input type="radio" name="fr-age" className="absolute inset-0 opacity-0 cursor-pointer" checked={i === k} onChange={() => setI(k)} />
              {x.age}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-6">
        <p className="text-5xl md:text-6xl font-black tracking-tight tabular-nums text-[#FFD84D]">{eur(p.amount)}</p>
        <p className="mt-2 text-lg text-white/90">a month at least, before deductions, in the first contract year. That is {p.share}.</p>
      </div>
      <dl className="mt-7 space-y-4 text-base text-white/90">
        <div>
          <dt className="flex justify-between gap-4"><span>Minimum pay</span><b className="tabular-nums text-white">{eur(p.amount)}</b></dt>
          <dd className={`${s.bar} mt-2`} aria-hidden="true"><i style={{ background: '#FFD84D', transform: `scaleX(${p.amount / PAY[1].amount})` }} /></dd>
        </div>
        <div>
          <dt className="flex justify-between gap-4"><span>Monthly funds France asks you to show for the visa</span><b className="tabular-nums text-white">{eur(FUNDS)}</b></dt>
          <dd className={`${s.bar} mt-2`} aria-hidden="true"><i style={{ background: 'var(--color-axelis-light)', transform: `scaleX(${FUNDS / PAY[1].amount})` }} /></dd>
        </div>
      </dl>
    </div>
  );
}

const QUESTIONS = [
  { q: 'Will you be 29 or younger when a year 2 contract starts?', no: 'An apprenticeship contract has to start at 29 or younger. We would look at a regular master’s in France with you instead.', stop: true },
  { q: 'Do you have a bachelor’s degree, or will you before the course starts?', no: 'You need a bachelor’s degree to start a master’s. We can plan for the year you finish it.', stop: true },
  { q: 'Is your French at B1, or can you study it daily for the next year?', no: 'Most employers expect about B2 French. Without it, plan for a regular master’s and no paid year.' },
  { q: 'Can you fund year 1 tuition and living costs?', no: 'Year 1 is always paid by you. We can check loan options before you apply.' },
  { q: 'Can you fund year 2 as well, if no employer signs you?', no: 'No one can promise a contract, so year 2 needs a backup budget or a loan.' },
];

const FRANCE_FIT = {
  match: 'You match the main conditions',
  stop: 'Alternance does not fit yet',
  gaps: 'Possible, with gaps to close',
  ok: 'The employer and the school still decide. On the call we look at programmes that accept apprentices in year 2.',
  note: null,
  href: '/bookings',
  cta: 'Book a free France call',
};

/** Yes/no questions. Nothing is stored or sent. The France page uses the defaults. */
export function FitCheck({ questions = QUESTIONS, text = FRANCE_FIT }) {
  const [answers, setAnswers] = useState([]);
  const head = useRef(null);
  const moved = useRef(false);
  const n = answers.length;
  const done = n === questions.length;
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [n]);
  const set = (next) => { moved.current = true; setAnswers(next); };
  const gaps = questions.filter((_, i) => answers[i] === false);
  const verdict = gaps.length === 0
    ? text.match
    : gaps.some((g) => g.stop) ? text.stop : text.gaps;
  return (
    <div className="rounded-3xl border-2 border-[var(--color-rule)] bg-white p-6 md:p-8 min-h-[22rem] flex flex-col">
      <div className="flex gap-1.5" aria-hidden="true">
        {questions.map((x, i) => <span key={x.q} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < n ? 'bg-[var(--color-axelis)]' : 'bg-[var(--color-rule)]'}`} />)}
      </div>
      {!done ? (
        <div key={n} className={`${s.q} flex flex-1 flex-col`}>
          <div className="mt-4 flex min-h-11 items-center justify-between">
            <p className="text-base font-bold text-[var(--color-dim)]">Question {n + 1} of {questions.length}</p>
            {n > 0 && <button type="button" onClick={() => set(answers.slice(0, -1))} className={`min-h-11 px-2 text-base font-bold text-[var(--color-axelis)] hover:underline cursor-pointer ${FOCUS}`}>Back</button>}
          </div>
          <h3 ref={head} tabIndex={-1} className="mt-2 text-2xl md:text-3xl font-black tracking-tight leading-snug text-balance outline-none">{questions[n].q}</h3>
          <div className="mt-auto pt-8 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => set([...answers, true])} className={`btn btn-primary btn-lg justify-center cursor-pointer ${FOCUS}`}><Check size={20} aria-hidden="true" /> Yes</button>
            <button type="button" onClick={() => set([...answers, false])} className={`btn btn-secondary btn-lg justify-center cursor-pointer ${FOCUS}`}><X size={20} aria-hidden="true" /> No</button>
          </div>
        </div>
      ) : (
        <div className={`${s.q} flex flex-1 flex-col`}>
          <h3 ref={head} tabIndex={-1} className="mt-6 text-2xl md:text-3xl font-black tracking-tight leading-snug outline-none">{verdict}</h3>
          {gaps.length === 0
            ? <p className="mt-3 text-lg leading-relaxed text-[var(--color-navy)]/90">{text.ok}</p>
            : <ul className="mt-4 space-y-3">{gaps.map((g) => <li key={g.q} className="rounded-xl bg-[var(--color-tint)] px-4 py-3 text-base md:text-lg leading-relaxed">{g.no}</li>)}</ul>}
          {text.note && <p className="mt-4 text-base leading-relaxed text-[var(--color-dim)]">{text.note}</p>}
          <div className="mt-auto pt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href={text.href} className={`btn btn-primary btn-lg ${FOCUS}`}>{text.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
            <button type="button" onClick={() => set([])} className={`inline-flex min-h-11 items-center gap-2 font-bold text-[var(--color-axelis)] hover:underline cursor-pointer ${FOCUS}`}><RotateCcw size={17} aria-hidden="true" /> Start again</button>
          </div>
        </div>
      )}
    </div>
  );
}
