// Turns the sourced facts in src/data/countryQa/<slug>.json into the questions
// Indian students type. A question appears only when there is a verified fact to
// answer it with; a null in the JSON means the question is not shown.
//
// Shape of every fact: { value, source, quote, label? }. `quote` is kept in the
// JSON as evidence and is not rendered.

const ok = (f) => Boolean(f && (f.value || f.answer) && f.source);
const list = (x) => (Array.isArray(x) ? x : x ? [x] : []).filter(ok);
const fact = (f, label) => ({ label: f.label || label || null, text: f.value || f.answer, source: f.source });

function item(id, q, facts, lead) {
  const f = facts.filter(Boolean);
  if (!f.length && !lead) return null;
  return { id, q, lead: lead || null, facts: f };
}

/** @param name form after "in" ("the UK"); @param short bare label ("UK") */
export function studyQuestions(d, { name, short }) {
  if (!d) return [];
  const m = d.masters || {};
  const a = d.after_12th || {};
  const mbaFact = ok(m.mba) ? m.mba : null;
  return [
    item('masters-cost', `How much does a master's in ${name} cost for Indian students?`,
      list(m.tuition).map((t) => fact(t))),
    item('masters-requirements', `What are the requirements for a master's in ${name} after graduation?`, [
      ok(m.entry) && fact(m.entry, 'Degree'),
      ok(m.language) && fact(m.language, 'Language'),
      ok(m.english_taught) && fact(m.english_taught, 'Taught in English'),
    ]),
    item('masters-duration', `How many years is a master's in ${name}? Course duration`,
      [ok(m.duration) && fact(m.duration)]),
    item('mba', `What does an MBA in ${name} cost?`, [mbaFact && fact(mbaFact)]),
    item('after-12th', `Can you study in ${name} after 12th?`, [
      ok(a.entry) && fact(a.entry, 'Entry'),
      ok(a.language) && fact(a.language, 'Language'),
    ]),
    item('bachelors-cost', `What does a bachelor's in ${name} cost after 12th?`, list(a.tuition).map((t) => fact(t))),
    item('free', `Is public university education in ${name} free for Indian students?`, [ok(d.free) && fact(d.free)]),
    item('without-ielts', `Can you study or do a master's in ${name} without IELTS?`,
      [ok(d.without_ielts) && fact(d.without_ielts)]),
    item('medicine', `Can Indian students study medicine (MBBS) in ${name}, and what does it cost?`,
      [ok(d.medicine) && fact(d.medicine)]),
    item('nursing', `Can you study nursing in ${name}, and what does it cost?`, [ok(d.nursing) && fact(d.nursing)]),
    item('accommodation', `What does student accommodation in ${name} cost per month?`,
      list(d.accommodation).map((t) => fact(t))),
    item('scholarships', `What scholarships can Indian students get in ${name}?`,
      (d.scholarships || []).filter((x) => x.url).map((x) => ({
        label: x.name,
        text: [x.amount || x.covers, x.deadline && `Deadline: ${x.deadline}`].filter(Boolean).map((t) => t.replace(/\.$/, '')).join('. ') + '.',
        source: x.url,
      }))),
  ].filter(Boolean).map((x) => ({ ...x, short }));
}

/** Questions about the visa itself. Used on /student-visa/<c>, or on the guide when there is no visa page. */
export function visaQuestions(d, { name, short }) {
  if (!d) return [];
  const v = d.visa || {};
  const sp = d.spouse || v.spouse;
  return [
    item('visa-time', `How long does ${short} student visa processing take?`,
      [ok(v.processing_time) && fact(v.processing_time)]),
    item('visa-success', `What is the ${short} student visa success rate for Indian students?`, [
      ok(v.success_rate) && fact(v.success_rate),
      ok(v.common_refusal_reasons) && fact(v.common_refusal_reasons, 'What gets files refused'),
    ], ok(v.success_rate) ? null
      : `We do not have an official ${short} approval rate for Indian students to show you. If someone quotes you a percentage, ask which government page it comes from. What decides a file is whether it meets the published requirements.`),
    item('visa-age', `Is there an age limit for the ${short} student visa?`, [ok(v.age_limit) && fact(v.age_limit)]),
    item('visa-spouse', `Can you bring your spouse to ${name} on a student visa?`, [ok(sp) && fact(sp)]),
  ].filter(Boolean);
}

export const answerText = (q) =>
  [q.lead, ...q.facts.map((f) => (f.label ? `${f.label}: ${f.text}` : f.text))].filter(Boolean).join(' ');

export const qaFaq = (qs) => qs.map((q) => ({ q: q.q, a: answerText(q) }));
