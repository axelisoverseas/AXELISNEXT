import { Download } from 'lucide-react';
import PageHero from '@/components/PageHero';
import StudyAbroadGuides from '../../components/StudyAbroadGuides';
import GuideLeadCapture from '../../components/GuideLeadCapture';
import Link from 'next/link';
import { GUIDES as COUNTRY_GUIDES, GUIDE_SLUGS } from '../../data/countryGuides';

export const metadata = {
  title: 'Free Study-Abroad Guides & Resources',
  description:
    'Download free study-abroad guides: scholarships, cost of living, intake calendar, English requirements, visa checklist and more, for students and parents.',
  alternates: { canonical: '/resources' },
};

const DODGER = '#1D4ED8';

const GUIDES = [
  { title: 'Scholarship Guide', description: 'Merit, government and university scholarships across destinations.', file: '/guides/scholarship-guide.pdf' },
  { title: 'Cost of Living Guide', description: 'Monthly living costs by country and city.', file: '/guides/cost-of-living-guide.pdf' },
  { title: 'Intake Calendar', description: 'Application windows and intake months, destination by destination.', file: '/guides/intake-calendar.pdf' },
  { title: 'English Language Requirements', description: 'IELTS, TOEFL and PTE score bands by country and level.', file: '/guides/english-language-requirements.pdf' },
  { title: 'Student Visa Checklist', description: 'Documents and steps for each student visa route.', file: '/guides/student-visa-checklist.pdf' },
  { title: 'University Accreditation List', description: 'Accredited institutions you can apply to with confidence.', file: '/guides/university-accreditation-list.pdf' },
  { title: 'Student Journey Infographic', description: 'The path from first call to landing abroad, on one page.', file: '/guides/student-journey-infographic.pdf' },
  { title: 'Student FAQ', description: 'The questions students ask most, answered.', file: '/guides/student-faq.pdf' },
  { title: 'Parent FAQ', description: 'Reassurance and answers for parents.', file: '/guides/parent-faq.pdf' },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
 <PageHero photo="/photos/photo-1481627834876-b7833e8f5570-1600.jpg" at="50% 50%">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9EC0FF] mb-4">Free downloads</p>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white tracking-tight text-balance mb-6">
            Study-abroad guides & resources.
          </h1>
          <p className="text-lg leading-relaxed text-white/90">
            Free guides for students and parents, from scholarships and cost of living to visa
            checklists and intake calendars.
          </p>
      </PageHero>

 <section className="px-6 sec-sm ">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <a
              key={g.file}
              href={g.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-e-1 transition-all hover:-translate-y-0.5 hover:shadow-e-2"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(53,144,243,0.1)', color: DODGER }}>
                <Download className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">{g.title}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[var(--color-dim)]">{g.description}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* The only in-site links to the country guides; without them the
          guides were reachable from the sitemap alone. */}
      <section className="px-6 pb-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Country guides</h2>
          <p className="mb-4 text-[var(--foreground)]">
            Comparing the money first?{' '}
            <Link href="/cost-index" className="font-semibold text-[var(--color-axelis)] hover:underline">
              The Cost Index prices every destination side by side
            </Link>
            .
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {GUIDE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/guide/${slug}`}
                  className="block rounded-xl border border-[var(--color-rule)] bg-white px-4 py-3 text-sm font-semibold text-[var(--color-navy)] hover:border-[var(--color-axelis)]"
                >
                  Study in {COUNTRY_GUIDES[slug].short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <StudyAbroadGuides />

      {/* Asked for after the guides, not in front of them. */}
      <section className="sec-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GuideLeadCapture />
        </div>
      </section>
    </div>
  );
}
