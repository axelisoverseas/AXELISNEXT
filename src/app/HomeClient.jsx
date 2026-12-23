"use client";
import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const UniversityLogosSection = dynamic(() => import('../components/UniversityLogosSection'), { ssr: false });
const GoogleReviewsFloat = dynamic(() => import('../components/GoogleReviewsFloat'), { ssr: false });
import TeamGrid from '../components/TeamGrid';
const GoogleReviewsSection = dynamic(() => import('../components/GoogleReviewsSection'), { ssr: false });
import PhotoHero from '../components/scroll/PhotoHero';
import CountUpProof from '../components/scroll/CountUpProof';
import StoryDeck from '../components/scroll/StoryDeck';
import { useSmoothScroll } from '../components/scroll/useScrollKit';
import { STUDENT_STORIES, IMPACT_STATS, HERO_PHOTO, HERO_FLOATS, HERO_FACES } from '../data/studentStories';

import { BorderBeam } from '../components/ui/BorderBeam';
import { RevealText } from '../components/ui/RevealText';
import { TextEffect, TextEffectInView } from '../components/ui/TextEffect';

import { teamMembers, faqData } from '../data/siteData';
import { renderMarkdown } from '@/lib/markdown';
import { reviewsSummaryLine } from '@/data/googleReviews';

const STRONG = 'font-extrabold text-[var(--color-axelis)]';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const ordinal = (n) => {
  const suffix = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (suffix[(v - 20) % 10] || suffix[v] || suffix[0]);
};


export default function Home({ universities, destinations }) {
  useSmoothScroll();

  return (
    <div className="min-h-screen overflow-x-clip">
      {/* HERO: a photo window that opens to full bleed as you scroll.
          Same headline and promise as before; see src/components/scroll. */}
      <PhotoHero
        id="home-hero"
        eyebrow={`For students across India · ${destinations} destinations`}
        title="Study abroad, without guessing at the cost."
        lede="India’s study-abroad consultancy across 29 destination markets. One counsellor from shortlist to arrival, every fee published before you pay, and a refundable first fee on every student plan. The GST is not refunded."
        meta={[reviewsSummaryLine, `${universities.toLocaleString('en-IN')} universities in our finder`]}
        photo={HERO_PHOTO}
        floats={HERO_FLOATS}
        faces={HERO_FACES}
        length={200}
      >
        <Link href="/products" className="btn btn-primary btn-lg">
          See student plans
          <ArrowRight aria-hidden="true" className="ml-2" size={20} />
        </Link>
        <Link href="/bookings" className="btn btn-secondary btn-lg">Book a Discovery Call</Link>
      </PhotoHero>


      {/* Plans preview. GAC, EPC and ILC teasers, links to /products and /ivy-league */}
 <section className="relative sec overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[420px] h-[420px] bg-[var(--color-tint)] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute top-1/2 right-0 w-[420px] h-[420px] bg-[var(--dawn-glow)]/8 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-navy)] tracking-tight mb-3 text-balance">
              Three charters. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-navy)] to-[var(--dawn-glow)]">Pick your path.</span>
            </h2>
            <p className="text-[var(--color-navy)]/85 text-base md:text-lg">
              Global Admissions Charter (GAC) for paid global universities. Europe Public Charter (EPC) for tuition-free public Europe. Ivy League Charter (ILC) for the Ivy League, Ivy Plus, Public and Little Ivies. Every first fee is refundable, excluding GST.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/products#plans"
              className="group bg-white border-2 border-[var(--storm-electric)]/30 rounded-2xl shadow-e-3 p-6 md:p-7 flex flex-col gap-3 hover:-translate-y-1 hover:border-[var(--storm-electric)]/60 transition-[transform,color,background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-axelis)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              aria-label="Global Admissions Charter (GAC), nine thousand nine hundred ninety nine rupees, view details"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold text-[var(--color-navy)]">Global Admissions Charter <span className="text-sm font-semibold text-[var(--color-navy)]/80">(GAC)</span></h3>
                </div>
                <span className="text-3xl font-extrabold text-[var(--color-navy)]">₹9,999</span>
              </div>
              <p className="text-[var(--color-navy)] text-sm">
                Paid-tuition universities. <span className="text-emerald-700 font-semibold">₹9,999 refunded</span> (excluding GST) once you are placed, or if no offer comes.
              </p>
              <span className="inline-flex items-center gap-2 text-[var(--color-axelis)] font-semibold text-sm mt-1 group-hover:underline">
                See what&apos;s included
                <ArrowRight aria-hidden="true" size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/products#plans"
              className="group bg-white border-2 border-[var(--color-axelis)]/30 rounded-2xl shadow-e-3 p-6 md:p-7 flex flex-col gap-3 hover:-translate-y-1 hover:border-[var(--color-axelis)]/60 transition-[transform,color,background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dawn-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              aria-label="Europe Public Charter (EPC), nineteen thousand nine hundred ninety nine rupees, view details"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold text-[var(--color-navy)]">Europe Public Charter <span className="text-sm font-semibold text-[var(--color-navy)]/80">(EPC)</span></h3>
                </div>
                <span className="text-3xl font-extrabold text-[var(--color-navy)]">₹19,999</span>
              </div>
              <p className="text-[var(--color-navy)] text-sm">
                Public tuition-free Europe. <span className="text-emerald-700 font-semibold">₹19,999 refundable</span> (excluding GST) if zero offers.
              </p>
              <span className="inline-flex items-center gap-2 text-[var(--color-axelis)] font-semibold text-sm mt-1 group-hover:underline">
                See what&apos;s included
                <ArrowRight aria-hidden="true" size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/ivy-league"
              className="group bg-white border-2 border-[var(--color-axelis)]/30 rounded-2xl shadow-e-3 p-6 md:p-7 flex flex-col gap-3 hover:-translate-y-1 hover:border-[var(--color-axelis)]/60 transition-[transform,color,background-color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-axelis)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              aria-label="Ivy League Charter (ILC), nineteen thousand nine hundred ninety nine rupees, view details"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold text-[var(--color-navy)]">Ivy League Charter <span className="text-sm font-semibold text-[var(--color-navy)]/80">(ILC)</span></h3>
                </div>
                <span className="text-3xl font-extrabold text-[var(--color-navy)]">₹19,999</span>
              </div>
              <p className="text-[var(--color-navy)] text-sm">
                Ivy League, Ivy Plus, Public and Little Ivies. <span className="text-emerald-700 font-semibold">₹19,999 refundable</span> (excluding GST) if zero offers; the big fee only on one of those 49.
              </p>
              <span className="inline-flex items-center gap-2 text-[var(--color-axelis)] font-semibold text-sm mt-1 group-hover:underline">
                See what&apos;s included
                <ArrowRight aria-hidden="true" size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/products#comparison"
              className="inline-flex items-center gap-2 min-h-[44px] text-[var(--color-navy)] hover:text-[var(--color-navy)] text-sm font-semibold underline-offset-4 hover:underline transition-colors"
            >
              Compare Global Admissions Charter vs Europe Public Charter side by side
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact: each figure counts in turn while its photo wipes open.
          The university count is the finder's own, not a round number. */}
      <CountUpProof
        id="home-impact"
        eyebrow="By the numbers"
        title="Real impact, counted."
        stats={IMPACT_STATS}
        extra={[
          { value: `${destinations}`, label: 'destinations' },
          { value: universities.toLocaleString('en-IN'), label: 'universities in our finder' },
          { value: '\u20b93+ Cr', label: 'scholarships won' },
        ]}
        length={340}
      />


      {/* Destinations grid: 9 feature countries + 20 compact tiles. All 29 photographed. */}
 <section className="relative sec overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-navy)] tracking-tight mb-3 text-balance">
              Twenty-nine countries. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-axelis)]">Twenty-nine photos.</span>
            </h2>
            <p className="text-[var(--color-dim)] text-base md:text-lg">
              Every destination we place students into, pictured. The first nine carry the bulk of our volume; the remaining twenty run on the same plans.
            </p>
          </div>

          {/* Feature tier: 9 large cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mb-10">
            {[
              { name: 'United Kingdom', href: '/guide/study-in-uk', flag: '🇬🇧', plan: 'GAC', img: '/photos/photo-1513635269975-59663e0ac1ad-1200.jpg' },
              { name: 'United States', href: '/guide/study-in-usa', flag: '🇺🇸', plan: 'GAC', img: '/photos/photo-1485871981521-5b1fd3805eee-1200.jpg' },
              { name: 'Canada', href: '/guide/study-in-canada', flag: '🇨🇦', plan: 'GAC', img: '/photos/photo-1517935706615-2717063c2225-1200.jpg' },
              { name: 'Ireland', href: '/guide/study-in-ireland', flag: '🇮🇪', plan: 'GAC', img: '/photos/photo-1590089415225-401ed6f9db8e-1200.jpg' },
              { name: 'Germany', href: '/guide/study-in-germany', flag: '🇩🇪', plan: 'EPC', img: '/photos/photo-1527866959252-deab85ef7d1b-1200.jpg' },
              { name: 'Finland', href: '/guide/study-in-finland', flag: '🇫🇮', plan: 'EPC', img: '/photos/photo-1531366936337-7c912a4589a7-1200.jpg' },
              { name: 'Australia', href: '/guide/study-in-australia', flag: '🇦🇺', plan: 'GAC', img: '/photos/photo-1506973035872-a4ec16b8e8d9-1200.jpg' },
              { name: 'France', href: '/guide/study-in-france', flag: '🇫🇷', plan: 'EPC', img: '/photos/photo-1502602898657-3e91760cbb34-1200.jpg' },
              { name: 'Netherlands', href: '/guide/study-in-netherlands', flag: '🇳🇱', plan: 'EPC', img: '/photos/photo-1512470876302-972faa2aa9a4-1200.jpg' },
            ].map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="group relative block aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 hover:border-[var(--storm-electric)]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-axelis)] focus-visible:ring-offset-2"
              >
                <img
                  src={d.img}
                  alt={`Iconic skyline of ${d.name}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--storm-deep)] via-[var(--storm-deep)]/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-bold mb-1">
                      <span className="text-white">{d.plan}</span>
                      <span className="text-white">·</span>
                      <span className="text-white">Plan</span>
                    </div>
                    <h3 className="text-white text-base md:text-lg font-bold leading-tight">
                      {d.name} <span aria-hidden="true">{d.flag}</span>
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Compact tier: remaining 20 countries */}
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            <span className="text-[10px] text-[var(--color-axelis)] font-bold">
              Plus twenty more on the same plans
            </span>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {[
              { name: 'New Zealand', href: '/guide/study-in-new-zealand', flag: '🇳🇿', plan: 'GAC', img: '/photos/photo-1469854523086-cc02fe5d8800-800.jpg' },
              { name: 'Singapore', href: '/guide/study-in-singapore', flag: '🇸🇬', plan: 'GAC', img: '/photos/photo-1565967511849-76a60a516170-800.jpg' },
              { name: 'Italy', href: '/guide/study-in-italy', flag: '🇮🇹', plan: 'EPC', img: '/photos/photo-1525874684015-58379d421a52-800.jpg' },
              { name: 'Spain', href: '/guide/study-in-spain', flag: '🇪🇸', plan: 'EPC', img: '/photos/photo-1509840841025-9088ba78a826-800.jpg' },
              { name: 'Sweden', href: '/guide/study-in-sweden', flag: '🇸🇪', plan: 'EPC', img: '/photos/photo-1509356843151-3e7d96241e11-800.jpg' },
              { name: 'Norway', href: '/guide/study-in-norway', flag: '🇳🇴', plan: 'EPC', img: '/photos/photo-1601439678777-b2b3c56fa627-800.jpg' },
              { name: 'Denmark', href: '/guide/study-in-denmark', flag: '🇩🇰', plan: 'EPC', img: '/photos/photo-1513622470522-26c3c8a854bc-800.jpg' },
              { name: 'Poland', href: '/guide/study-in-poland', flag: '🇵🇱', plan: 'EPC', img: '/photos/photo-1607427293702-036933bbf746-800.jpg' },
              { name: 'Switzerland', href: '/guide/study-in-switzerland', flag: '🇨🇭', plan: 'GAC', img: '/photos/photo-1530122037265-a5f1f91d3b99-800.jpg' },
              { name: 'Austria', href: '/guide/study-in-austria', flag: '🇦🇹', plan: 'EPC', img: '/photos/photo-1516550893923-42d28e5677af-800.jpg' },
              { name: 'Belgium', href: '/guide/study-in-belgium', flag: '🇧🇪', plan: 'EPC', img: '/photos/photo-1559113202-c916b8e44373-800.jpg' },
              { name: 'Czech Republic', href: '/guide/study-in-czech-republic', flag: '🇨🇿', plan: 'EPC', img: '/photos/photo-1519677100203-a0e668c92439-800.jpg' },
              { name: 'Hungary', href: '/guide/study-in-hungary', flag: '🇭🇺', plan: 'EPC', img: '/photos/photo-1565008576549-57569a49371d-800.jpg' },
              { name: 'Portugal', href: '/guide/study-in-portugal', flag: '🇵🇹', plan: 'EPC', img: '/photos/photo-1555881400-74d7acaacd8b-800.jpg' },
              { name: 'Malta', href: '/guide/study-in-malta', flag: '🇲🇹', plan: 'GAC', img: '/photos/photo-1551801841-ecad875a5142-800.jpg' },
              { name: 'UAE', href: '/guide/study-in-uae', flag: '🇦🇪', plan: 'GAC', img: '/photos/photo-1512453979798-5ea266f8880c-800.jpg' },
              { name: 'Malaysia', href: '/guide/study-in-malaysia', flag: '🇲🇾', plan: 'GAC', img: '/photos/photo-1596422846543-75c6fc197f07-800.jpg' },
              { name: 'South Korea', href: '/guide/study-in-south-korea', flag: '🇰🇷', plan: 'GAC', img: '/photos/photo-1517154421773-0529f29ea451-800.jpg' },
              { name: 'Japan', href: '/guide/study-in-japan', flag: '🇯🇵', plan: 'GAC', img: '/photos/photo-1540959733332-eab4deabeeaf-800.jpg' },
              { name: 'Hong Kong', href: '/university-finder', flag: '🇭🇰', plan: 'GAC', img: '/photos/photo-1536599018102-9f803c140fc1-800.jpg' },
            ].map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="group relative block aspect-[4/3] rounded-xl overflow-hidden border border-white/15 hover:border-[var(--storm-electric)]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-axelis)] focus-visible:ring-offset-2"
              >
                <img
                  src={d.img}
                  alt={`Skyline of ${d.name}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--storm-deep)] via-[var(--storm-deep)]/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2.5 md:p-3">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold mb-0.5">
                    <span className="text-white">{d.plan}</span>
                  </div>
                  <h3 className="text-white text-xs md:text-sm font-bold leading-tight">
                    {d.name} <span aria-hidden="true">{d.flag}</span>
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/products#plans"
              className="inline-flex items-center gap-2 min-h-[44px] text-[var(--color-axelis)] hover:text-[var(--color-navy)] text-sm font-semibold underline-offset-4 hover:underline transition-colors"
            >
              See plans &amp; pricing across all 29 countries
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Students: nine real placements, dealt one card at a time. */}
      <StoryDeck id="home-stories" eyebrow="The students" stories={STUDENT_STORIES} perCard={55} />

      {/* University Portfolio: 100+ universities across 29 countries */}
      <UniversityLogosSection />

      {/* Google Reviews: verified 3rd-party proof from Bilaspur branch */}
      <GoogleReviewsSection compact />

      {/* Team Section */}
      <TeamGrid teamMembers={teamMembers} />




      {/* Quick FAQ Section: dawn phase */}
 <section className="sec relative overflow-hidden">
        {/* Dawn ambient */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-40 right-20 w-80 h-80 bg-[var(--dawn-glow)] rounded-full blur-3xl translate-x-1/2"></div>
          <div className="absolute bottom-40 left-20 w-80 h-80 bg-[var(--storm-electric)] rounded-full blur-3xl -translate-x-1/2"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <TextEffectInView as="h2" per="word" preset="blur" className="text-3xl md:text-5xl font-bold text-[var(--color-navy)] mb-6">Common Questions</TextEffectInView>
            <p className="text-[var(--color-navy)] text-lg">Clear up your doubts instantly. For full details, visit our <Link href="/faq" className="text-[var(--color-axelis)] hover:underline">FAQ Help Center</Link>.</p>
          </div>

          <div className="space-y-4">
            {faqData.slice(0, 5).map((faq, index) => (
              <motion.details
                key={faq.id}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group glass-dawn rounded-2xl overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="text-lg font-bold text-[var(--color-navy)] group-hover:text-[var(--color-axelis)] transition-colors">{faq.question}</span>
                  <div className="w-8 h-8 rounded-full bg-[var(--dawn-horizon)] flex items-center justify-center text-[var(--color-axelis)] group-open:rotate-180 transition-transform duration-300">
                    <ChevronDown aria-hidden="true" size={18} />
                  </div>
                </summary>
                <div className="px-6 pb-6 text-[var(--color-navy)] leading-relaxed border-t border-[var(--color-rule)] pt-4">
                  <div className="whitespace-pre-wrap">{renderMarkdown(faq.answer, { strongClassName: STRONG })}</div>
                </div>
              </motion.details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center min-h-[44px] text-[var(--color-axelis)] font-bold hover:text-[var(--color-navy)] transition-colors group"
            >
              <span>View All 30+ Questions</span>
              <ArrowRight aria-hidden="true" className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </section>
 <section className="sec-lg bg-dawn-glow relative overflow-hidden">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-6xl mx-auto px-4 relative z-10"
        >
          <div className="bg-[var(--dawn-horizon)] rounded-[2.5rem] overflow-hidden shadow-e-lift border border-[var(--dawn-glow)]/20 flex flex-col md:flex-row">
            {/* Image Pane */}
            <div className="md:w-5/12 h-64 md:h-auto relative">
              <img src="/photos/photo-1523240795612-9a054b0db644-1000.jpg" alt="Graduation Joy" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--dawn-horizon)] md:bg-gradient-to-l opacity-80 md:opacity-40"></div>
            </div>
            
            {/* Content Pane */}
            <div className="md:w-7/12 p-12 md:p-20 relative z-10 text-center md:text-left flex flex-col justify-center items-center md:items-start">
              <TextEffectInView as="h2" per="word" preset="blur" className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight relative z-10">Ready when you are.</TextEffectInView>
              <p className="text-xl text-white mb-10 max-w-2xl relative z-10 leading-relaxed md:text-left">Tell us where you want to study. We&apos;ll tell you what it actually takes: honest, transparent, no upsell.</p>
              <Link
                href="/bookings"
                className="btn btn-primary relative overflow-hidden text-lg z-10 group"
              >
                <span className="relative z-10 inline-flex items-center">
                  Apply Now - Start Journey
                  <ArrowRight aria-hidden="true" className="ml-3 group-hover:translate-x-1 transition-transform" size={24} />
                </span>
                <BorderBeam size={160} duration={9} colorFrom="#9EC0FF" colorTo="#FFFFFF" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Floating Google Reviews badge, bottom-left to avoid the WhatsApp widget */}
      <GoogleReviewsFloat position="bottom-left" />
    </div>
  );
}
