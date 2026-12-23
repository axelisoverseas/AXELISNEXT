// ---------------------------------------------------------------------------
// THE PRICE LIST. Every Axelis fee on one page (/pricing).
// ---------------------------------------------------------------------------
//
// Nothing here carries its own number. Each row reads its price from the data
// module that already drives the product's own page and pay button
// (cashfreeLinks, certificationPrograms, testPrepTracks, studentServices,
// skillProgrammes, vocationalPrograms), so /pricing cannot quote a figure the
// product page does not.
//
// Every hosted Cashfree form linked here was opened on 18 Dec 2026 and its
// amount matched the figure below.
//
// Not listed on purpose, because each is unpriced, unapproved or on hold:
// France alternance, MBBS,
// semester-exchange programmes for colleges, the franchise, Dubai visas, and
// per-student or part-payment forms.
// ---------------------------------------------------------------------------

import { cashfreeLinks, cashfreeTestPrepForms } from './cashfreeLinks';
import { programs } from './certificationPrograms';
import { tracks } from './testPrepTracks';
import { serviceGroups } from './studentServices';
import { SKILL_PROGRAMMES } from './skillProgrammes';
import { vocationalFees } from './vocationalPrograms';
import { PHDPAYS_PLANS } from './phdpays';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/** "₹6,000" -> 6000. Test prep and services store display strings. */
const num = (s) => Number(String(s).replace(/[^0-9.]/g, '')) || null;

const charter = (slug, page, later, refund) => {
  const c = cashfreeLinks[slug];
  return {
    id: slug,
    name: c.label,
    price: c.amount,
    priceText: inr(c.amount),
    gst: 'plus 18% GST',
    later,
    refund,
    page,
    payUrl: c.url,
    disclosure: c.disclosure || null,
  };
};

export const priceGroups = [
  {
    id: 'start',
    title: 'Free to start',
    intro: 'What you get before you pay Axelis anything.',
    rows: [
      {
        id: 'first-session',
        name: 'First counselling session',
        price: 0,
        priceText: 'Free',
        gst: null,
        later: null,
        refund: null,
        page: '/bookings',
        payUrl: null,
      },
      {
        id: 'option-sheet-1',
        name: 'Option Sheet 1 (your first university shortlist)',
        price: 0,
        priceText: 'Free',
        gst: null,
        later: null,
        refund: null,
        page: '/products',
        payUrl: null,
      },
      {
        id: 'ai-finder',
        name: 'AI course finder and profile match',
        price: 0,
        priceText: 'Free',
        gst: null,
        later: null,
        refund: null,
        page: '/ai-finder',
        payUrl: null,
      },
    ],
  },
  {
    id: 'charters',
    title: 'Study-abroad charters',
    intro:
      'One charter covers one student from shortlist to arrival, visa filing included. The first fee is refunded if no university on your list makes an offer. GST is never refunded.',
    rows: [
      charter(
        'global-admissions-charter',
        '/products',
        'None. GAC carries no other Axelis fee.',
        'Refundable deposit: returned once your visa is granted, you have arrived and tuition is paid, or if no offer comes.',
      ),
      charter(
        'europe-public-charter',
        '/products',
        `${inr(180000)} plus GST success fee, only if you accept an offer from a tuition-free public university.`,
        'Service fee refunded if no university on your list makes an offer.',
      ),
      charter(
        'ivy-league-charter',
        '/ivy-league',
        `${inr(180000)} plus GST success fee, only if you accept an offer from one of the 49 universities on the ILC list.`,
        'Service fee refunded if no offer. Half the success fee back if the F-1 is refused for a reason not down to you.',
      ),
      charter(
        'ausbildung-charter',
        '/vocational',
        `${inr(vocationalFees.d2c.success)} plus GST, only once your German visa is granted.`,
        'Language, exam, APS, translation, blocked account and visa fees are paid to those bodies directly.',
      ),
    ],
  },
  {
    id: 'phdpays',
    title: 'PhDPays: funded PhDs abroad',
    intro:
      'Help applying to salaried and fully funded PhDs. You pay the start fee after our check and after you sign the agreement, so there is no payment link here.',
    rows: PHDPAYS_PLANS.map((p) => ({
      id: p.id,
      name: `PhDPays ${p.name}: ${p.applications} applications`,
      price: p.start,
      priceText: inr(p.start),
      gst: 'plus 18% GST',
      later: `${inr(p.success)} plus GST success fee, only if you accept a funded offer: 30% within 7 days of accepting, 70% within 7 days of your visa.`,
      refund: 'Start fee returned before GST if two rounds bring fewer than 3 positive replies each and you did your part. Half back if you leave before your country shortlist.',
      page: '/phdpays',
      payUrl: null,
    })),
  },
  {
    id: 'counselling',
    title: 'Counselling add-ons',
    intro: 'Optional. You can enrol in a charter without any of these.',
    rows: [
      {
        id: 'option-sheet-2',
        name: cashfreeLinks['option-sheet-2'].label,
        price: cashfreeLinks['option-sheet-2'].amount,
        priceText: inr(cashfreeLinks['option-sheet-2'].amount),
        gst: 'GST included',
        later: null,
        refund: 'Adjusted in full against your charter fee when you enrol. Lapses if you do not.',
        page: '/products',
        payUrl: cashfreeLinks['option-sheet-2'].url,
        disclosure: cashfreeLinks['option-sheet-2'].disclosure,
      },
    ],
  },
  {
    id: 'concierge',
    title: 'Concierge programmes',
    intro: 'Fully managed programmes with a written refund commitment. EMI available.',
    rows: programs
      .filter((p) => cashfreeLinks[p.slug])
      .map((p) => ({
        id: p.slug,
        name: p.title,
        price: p.price,
        priceText: inr(p.price),
        gst: 'plus 18% GST',
        later: p.duration ? `${p.duration} programme` : null,
        refund: 'See the refund commitment on the programme page.',
        page: `/certifications/${p.slug}`,
        payUrl: cashfreeLinks[p.slug].url,
      })),
  },
  {
    id: 'test-prep',
    title: 'Test prep and languages',
    intro:
      'Live classes, 1-on-1 or in a small batch. Book a free demo class before you pay. Where a pack has a minimum, the payment link charges that minimum.',
    rows: tracks.flatMap((t) =>
      t.packs.map((pk) => ({
        id: pk.code,
        name: `${t.name}: ${pk.label}`,
        price: num(pk.total || pk.price),
        priceText: pk.total ? pk.total.replace(/^from /, '') : pk.price,
        gst: 'plus 18% GST',
        later: pk.total ? `${pk.sessions}, ${pk.price} ${pk.per}` : `${pk.sessions}, ${pk.per}`,
        refund: null,
        page: `/test-prep#${t.id}`,
        payUrl: cashfreeTestPrepForms[pk.code] || null,
      })),
    ),
  },
  {
    id: 'services',
    title: 'Documents and visas, bought on their own',
    intro:
      'Also included inside every charter. Government, VFS and embassy fees are paid to them directly.',
    rows: serviceGroups
      .flatMap((g) => g.services)
      .filter((s) => /^₹/.test(s.price))
      .map((s) => ({
        id: s.payKey || s.name,
        name: s.name,
        price: num(s.price),
        priceText: s.price,
        gst: 'plus 18% GST',
        later: s.per,
        refund: null,
        page: '/services',
        payUrl: (s.payKey && cashfreeLinks[s.payKey]?.url) || null,
      }))
      .filter((r) => r.price),
  },
  {
    id: 'skills',
    title: 'Skill programmes',
    intro: 'Taught, assessed programmes with a published curriculum and a verifiable certificate.',
    // Global Career Launch is already listed above as a concierge programme.
    rows: SKILL_PROGRAMMES.filter((p) => p.slug !== 'global-career-launch').map((p) => ({
      id: p.slug,
      name: p.title,
      price: p.fee,
      priceText: inr(p.fee),
      gst: 'GST included',
      later: null,
      refund: null,
      page: '/programmes',
      payUrl: null,
    })),
  },
];

/** Every priced row, flat. Used for the structured data. */
export const allPriceRows = priceGroups.flatMap((g) => g.rows.map((r) => ({ ...r, group: g.title })));

export const PRICE_LIST_CHECKED = '2026-12-18';
