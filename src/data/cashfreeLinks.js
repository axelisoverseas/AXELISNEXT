// ---------------------------------------------------------------------------
// CASHFREE PAYMENT LINKS. D2C (overseeducation.com)
// ---------------------------------------------------------------------------
//
// Cashfree payment links ARE hosted payment pages. We do not build a checkout
// form, take an order-creation API or run a webhook: doing any of that would
// re-implement what Cashfree already hosts, and would pull card data into our
// own pages for no gain. One map, and the existing CTAs point at it.
//
// TO GO LIVE: mint the link in the Cashfree dashboard for the exact amount
// below, then paste its URL into `url`. Nothing else changes. Until a `url`
// is set the product falls back to the enquiry form, so a half-configured
// catalogue never shows a dead checkout button.
//
// Amounts are duplicated here deliberately, they are what you must key into
// the dashboard, and `assertAmountsMatchCatalogue()` below fails loudly if
// this file and the catalogue ever disagree.
// ---------------------------------------------------------------------------

/** slug -> { amount (paise-free INR), url }. url stays null until minted. */
export const cashfreeLinks = {
  // --- Student Plans (/products) ------------------------------------------
  // `disclosure` renders on the checkout form before payment. The EPC Success
  // Fee is a further ₹1,80,000 liability; a student who pays ₹19,999 without
  // being told that has a clean unfair-trade-practice claim under the
  // Consumer Protection Act 2019. It must be on the surface that takes money,
  // not only in the charter they receive afterwards.
  'global-admissions-charter': {
    amount: 9999, url: 'https://payments.cashfree.com/forms/axelis-global-admissions-charter', label: 'Global Admissions Charter (GAC)',
    disclosure: 'This ₹9,999 is refunded once your visa is granted, you have arrived, and you have paid your university tuition in full, or if no university on your preference list makes you an offer. The ₹1,799.82 GST is never refunded. See Section 3 of the Global Admissions Charter v2.1. GAC carries no other Axelis fee. Europe Public Charter students do not pay this deposit.',
  },
  'europe-public-charter': {
    amount: 19999, url: 'https://payments.cashfree.com/forms/axelis-europe-public-charter', label: 'Europe Public Charter (EPC)',
    disclosure: 'EPC is a two-part fee. This ₹19,999 Service Fee is payable now. It is refunded if no university on your preference list makes you an offer, or if your visa is filed for a Global Admissions Charter university (paid within 20 working days of your visa and arrival). GST is never refunded. The Global Admissions Charter is included free: no deposit, no extra fee. A Success Fee of ₹1,80,000 becomes payable only if and when you accept an offer from a tuition-free public university. Total ₹1,99,999 plus GST. No offer, or an offer you decline, means no Success Fee.',
  },

  // Ausbildung (Germany) D2C. Same two-part shape as EPC and the same figures
  // published on /vocational (vocationalFees.d2c): ₹19,999 now, ₹1,80,000 only
  // on visa completion. Its own form so a candidate is never asked to pay
  // through a page titled "Europe Public Charter".
  'ausbildung-charter': {
    amount: 19999, url: 'https://payments.cashfree.com/forms/axelis-ausbildung-charter', label: 'Ausbildung Charter (Germany)',
    disclosure: 'The Ausbildung Charter is a two-part fee. This ₹19,999 onboarding fee is payable now. A success fee of ₹1,80,000 becomes payable only on visa completion, meaning your visa has been granted: not on an invitation letter and not on an offer. Total ₹1,99,999 plus GST. Language training, exam fees, APS, translations, blocked account and visa fees are paid to third parties and are listed on overseeducation.com/vocational.',
  },

  'ivy-league-charter': {
    amount: 19999, url: 'https://payments.cashfree.com/forms/axelis-ivy-league-charter', label: 'Ivy League Charter (ILC)',
    disclosure: 'ILC is a two-part fee. This ₹19,999 Service Fee is payable now. It is refunded if no university on your preference list makes you an offer, or if your visa is filed for a university not on the ILC list (paid within 20 working days of your visa and arrival). A Success Fee of ₹1,80,000 becomes payable only if and when you accept an offer from a university on the ILC list (the Ivy League, Ivy Plus, Public Ivies and Little Ivies, 49 universities, Annex A of the charter v1.3); other US universities on your list carry no success fee. If your F-1 visa is refused for a reason not down to you, half the success fee (₹90,000) is refunded; if you defer an accepted offer to a later intake, none of it is. GST is never refunded. Total ₹1,99,999 plus GST. No admission, scholarship or visa is guaranteed.',
  },

  // --- Option Sheet 2 (/products#option-sheet-2) --------------------------
  // The one product here whose price is GST-INCLUSIVE. ₹499 is what the payer
  // is charged (₹422.88 + ₹76.12 GST), matching the hosted form, which has no
  // GST rate set, and the AX/STU invoices. `gstInclusive` stops the checkout
  // panel and the order API adding 18% on top and quoting ₹589.
  // One reusable form for every student; the payer's own details identify
  // the payment. Optional, never a condition of enrolling in a charter.
  'option-sheet-2': {
    amount: 499, gstInclusive: true, termsHref: null,
    url: 'https://payments.cashfree.com/forms/axelis-option-sheet-2', label: 'Option Sheet 2',
    disclosure: 'Option Sheet 2 costs ₹499, GST included. Your first option sheet and your first counselling session are free. This ₹499 is adjusted in full against your charter fee when you onboard with Axelis. If you do not onboard, it lapses and is not refunded. It is optional: you can enrol in a charter without it.',
  },

  // --- Certification programmes (/certifications) -------------------------
  'global-career-launch': { url: 'https://payments.cashfree.com/forms/axelis-global-career-launch-fee', amount: 200000, label: 'Global Career Launch' },
  'phd-fellowship-concierge': { url: 'https://payments.cashfree.com/forms/axelis-phd-fellowship-fee', amount: 250000, label: 'PhD & Fellowship Concierge' },
  'executive-mba-concierge': { url: 'https://payments.cashfree.com/forms/axelis-executive-mba-fee', amount: 300000, label: 'Executive MBA Concierge' },

  // --- Student services (/services) ----------------------------------------
  // Apostille and translation are priced PER DOCUMENT. There is no honest
  // fixed-amount hosted form for them: a candidate needing six documents and
  // one needing one document owe different totals, and a single-price form
  // would overcharge the first or undercharge us on the second. The page
  // therefore computes the exact total from a document count and hands it to
  // a counsellor, which is how these are already sold in practice.
  'mea-apostille': {
    amount: 1500, url: null, perUnit: true, unit: 'document', label: 'MEA apostille',
  },
  'sworn-translation': {
    amount: 2500, url: null, perUnit: true, unit: 'document', label: 'Certified translation',
  },

  // --- Visa filing ---------------------------------------------------------
  // Sold on both sides. This is the same service and the same price as
  // `visa-filing-tourist-uk` in the B2B map on axelisoverseas.com; if one
  // moves, move both. Filed in-house by Axelis.
  'visa-filing-tourist-uk': { url: 'https://payments.cashfree.com/forms/axelis-uk-tourist-visa-filing', amount: 10000, label: 'Tourist visa filing (UK)' },
};

/**
 * Ceiling on a per-document order. Shared by the stepper and the order API so
 * the two cannot disagree: a limit enforced only in the browser is a
 * suggestion, and a limit only on the server is a form that fails after the
 * buyer has filled it in.
 */
export const MAX_UNITS = 20;

/** The hosted link for a product, or null when it has not been minted yet. */
export function payLink(slug) {
  return cashfreeLinks[slug]?.url || null;
}

/**
 * Guards the one failure mode that actually costs money: this file and the
 * catalogue disagreeing, so a student is charged an amount the page never
 * quoted. Called from the certifications data module at import time.
 */
export function assertAmountsMatchCatalogue(programs) {
  const mismatches = programs
    .filter((p) => cashfreeLinks[p.slug] && cashfreeLinks[p.slug].amount !== p.price)
    .map((p) => `${p.slug}: catalogue ₹${p.price} vs cashfreeLinks ₹${cashfreeLinks[p.slug].amount}`);

  if (mismatches.length) {
    throw new Error(
      `Cashfree link amounts disagree with the catalogue:\n  ${mismatches.join('\n  ')}`,
    );
  }
  return true;
}

// ---------------------------------------------------------------------------
// RAZORPAY -> CASHFREE MIGRATION
// ---------------------------------------------------------------------------
//
// Razorpay currently carries 21 live payment surfaces: 19 Test Prep packs and
// the two student plans. Cashfree is to replace them.
//
// The order matters. Pulling Razorpay before the Cashfree form exists would
// leave a priced card with no way to pay it, which costs real enrolments. So
// both rails run side by side, and Razorpay is withdrawn per item, only once
// that item has a Cashfree form. `payRails()` below enforces that: it will not
// return an item with no rail at all, whatever the flags say.
//
// TO FINISH THE MIGRATION: paste each minted form URL into the maps below.
// When every value is filled, set SHOW_RAZORPAY to false and Razorpay
// disappears everywhere in one edit.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// GST
// ---------------------------------------------------------------------------
//
// 18% is charged on top of every listed price, on every surface. The page copy
// was changed to say so before any form was minted, because the page is the
// offer: a form that adds tax the page did not mention is a price the buyer
// never agreed to.
//
// In particular the /services promise block used to read "Every price here is
// what you pay Axelis. Nothing else is added later." That sentence could not
// survive this ruling and has been rewritten rather than quietly dropped.
//
// Every hosted Cashfree form carries this as its GST Rate, so tax is itemised
// on the receipt instead of being buried in the total.
// ---------------------------------------------------------------------------
export const GST_RATE = 18;

/** Net, tax and gross for a listed price. Rounded to the rupee. */
export function withGst(amount, rate = GST_RATE) {
  const gst = Math.round((amount * rate) / 100);
  return { net: amount, gst, gross: amount + gst, rate };
}

/**
 * What one catalogue item actually charges, for the checkout panel and the
 * order API alike. Almost everything is listed net and taxed on top. An item
 * marked `gstInclusive` is listed gross, so the tax is split out of the price
 * (to the paisa, because it has to match an invoice) instead of added to it.
 */
export function chargeFor(item, qty = 1, rate = GST_RATE) {
  const listed = item.amount * qty;
  if (!item.gstInclusive) return { ...withGst(listed, rate), inclusive: false };
  const net = Math.round((listed / (1 + rate / 100)) * 100) / 100;
  const gst = Math.round((listed - net) * 100) / 100;
  return { net, gst, gross: listed, rate, inclusive: true };
}

/** The line that must appear anywhere a net price is shown. */
export const GST_NOTE = `+ ${GST_RATE}% GST`;

/** Set false once every item below has a Cashfree form. */
export const SHOW_RAZORPAY = false;

// WHAT AMOUNT EACH TEST PREP FORM CHARGES
//
// The packs are not priced the same way as each other, so one rule would be
// wrong for most of them. Three cases, decided from what /test-prep actually
// promises the buyer:
//
//   Fixed per student (IELTS, PTE)     -> the listed price. "12 sessions,
//                                         Rs 6,000 per student" is one price
//                                         for one commitment.
//   Minimum sessions with a total      -> the stated total. SAT reads "Min 16
//     (SAT, Spoken English)               sessions, from Rs 12,160", so the
//                                         form charges Rs 12,160. Charging one
//                                         session would let someone think
//                                         Rs 760 bought the course.
//   Genuinely per session, no minimum  -> the per-session price. TOEFL, French
//     (TOEFL, French, German)             and German are sold session by
//                                         session and the page says so.
//
// GST at 18% is set on every form, so the receipt itemises it.

/** Test Prep packs, keyed by the pack code shown on /test-prep. */
export const cashfreeTestPrepForms = {
  'BL-103': 'https://payments.cashfree.com/forms/axelis-ielts-1on1-crash', // IELTS 1-on-1 Crash        ₹6,000
  'BL-101': 'https://payments.cashfree.com/forms/axelis-ielts-couple-batch', // IELTS Couple Batch        ₹5,300
  'BL-102': 'https://payments.cashfree.com/forms/axelis-ielts-batch-of-3', // IELTS Batch of 3          ₹6,000
  'BL-106': 'https://payments.cashfree.com/forms/axelis-pte-1on1-crash', // PTE 1-on-1 Crash          ₹5,300
  'BL-104': 'https://payments.cashfree.com/forms/axelis-pte-couple-batch', // PTE Couple Batch          ₹4,600
  'BL-105': 'https://payments.cashfree.com/forms/axelis-pte-batch-of-3', // PTE Batch of 3            ₹5,300
  'BL-110': 'https://payments.cashfree.com/forms/axelis-toefl-1on1-session', // TOEFL 1-on-1              ₹625 per session
  'BL-201': 'https://payments.cashfree.com/forms/axelis-sat-1on1', // SAT 1-on-1                ₹760 per session
  'BL-202': 'https://payments.cashfree.com/forms/axelis-sat-batch-of-2', // SAT Batch of 2            ₹1,175 per session
  'BL-203': 'https://payments.cashfree.com/forms/axelis-sat-batch-of-3', // SAT Batch of 3            ₹1,600 per session
  'BL-109': 'https://payments.cashfree.com/forms/axelis-spoken-english-1on1', // Spoken English 1-on-1     ₹460 per session
  'BL-108': 'https://payments.cashfree.com/forms/axelis-spoken-english-batch-of-2', // Spoken English Batch of 2 ₹620 per session
  'BL-107': 'https://payments.cashfree.com/forms/axelis-spoken-english-batch-of-3', // Spoken English Batch of 3 ₹920 per session
  'FR-1': 'https://payments.cashfree.com/forms/axelis-french-delf-1on1',   // French DELF 1-on-1        ₹900 per session
  'FR-2': 'https://payments.cashfree.com/forms/axelis-french-delf-batch-of-2',   // French DELF Batch of 2    ₹1,300 per session
  'FR-3': 'https://payments.cashfree.com/forms/axelis-french-delf-batch-of-3',   // French DELF Batch of 3    ₹1,725 per session
  'DE-1': 'https://payments.cashfree.com/forms/axelis-german-goethe-1on1',   // German Goethe 1-on-1      ₹900 per session
  'DE-2': 'https://payments.cashfree.com/forms/axelis-german-goethe-batch-of-2',   // German Goethe Batch of 2  ₹1,300 per session
  'DE-3': 'https://payments.cashfree.com/forms/axelis-german-goethe-batch-of-3',   // German Goethe Batch of 3  ₹1,725 per session
};

/**
 * Which rails to show for one item.
 *
 * Razorpay is hidden only when Cashfree can actually take the payment. That
 * invariant is the point of this function: flipping SHOW_RAZORPAY can never
 * strand an item with no way to pay.
 */
export function payRails({ razorpayUrl = null, cashfreeUrl = null }) {
  const cashfree = cashfreeUrl || null;
  const razorpay = razorpayUrl || null;
  const showRazorpay = razorpay && (SHOW_RAZORPAY || !cashfree);
  return {
    cashfree,
    razorpay: showRazorpay ? razorpay : null,
    count: (cashfree ? 1 : 0) + (showRazorpay ? 1 : 0),
  };
}
