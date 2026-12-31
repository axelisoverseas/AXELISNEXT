import Image from 'next/image';
import Link from 'next/link';
import { COUNTRY_PHOTOS } from '@/data/countryPhotos';
import PageHero from '@/components/PageHero';
import { ArrowRight } from 'lucide-react';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import { COUNTRY_LANDING, VISA_SLUGS, SCHOLARSHIP_SLUGS } from '@/data/countryLanding';
import { Breadcrumb, RelatedLinks, FinalCta, breadcrumbLd } from '@/components/countryLanding/Parts';

const URL = `${SITE_URL}/student-visa`;

export const metadata = {
  title: 'Student Visa from India: Fees, Funds and Documents by Country (2027)',
  description:
    'Student visa fees, proof of funds, processing times and work rights for Indian students, country by country. Every figure links to the official source.',
  alternates: { canonical: '/student-visa' },
};

export default function StudentVisaIndex() {
  const trail = [{ label: 'Home', href: '/' }, { label: 'Student visas' }];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${URL}#page`, url: URL, name: metadata.title, publisher: { '@id': ORG_ID } },
      {
        '@type': 'ItemList',
        '@id': `${URL}#list`,
        itemListElement: VISA_SLUGS.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${COUNTRY_LANDING[s].name} student visa from India`,
          url: `${SITE_URL}/student-visa/${s}`,
        })),
      },
      breadcrumbLd(URL, trail, SITE_URL),
    ],
  };
  return (
    <main className="min-h-screen text-[var(--color-navy)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero photo="/photos/photo-1436491865332-7a61a109cc05-1600.jpg" at="70% 50%">
          <Breadcrumb trail={trail} light />
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white tracking-tight text-balance mb-6">
            Student visa from India, country by country
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-4xl">
            Visa fee, proof of funds, processing time and work rights for {VISA_SLUGS.length} countries. Every figure links
            to the government page it comes from, checked in December 2026.
          </p>
      </PageHero>
      <section className="relative sec-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VISA_SLUGS.map((s) => {
              const c = COUNTRY_LANDING[s];
              const [photo, place] = COUNTRY_PHOTOS[s] || [];
              return (
                <li key={s}>
                  <Link
                    href={`/student-visa/${s}`}
                    className="group block h-full overflow-hidden rounded-2xl border-2 border-[var(--color-rule)] bg-white hover:border-[var(--color-axelis)] transition-colors duration-200"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      {photo ? (
                        <Image src={photo} alt={place} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                      ) : (
                        /* No true photo of this country in the library yet: show its flag, not someone else's landscape. */
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/flags/${c.flag}.svg`} alt="" className="absolute inset-0 w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/flags/${c.flag}.svg`} alt="" width={36} height={27} className="rounded-sm border border-[var(--color-rule)]" />
                      <h2 className="text-2xl font-bold group-hover:text-[var(--color-axelis)]">{c.name}</h2>
                    </div>
                    <dl className="space-y-2">
                      {(c.keyFacts || []).slice(0, 2).map(([v, l]) => (
                        <div key={l}>
                          <dt className="sr-only">{l}</dt>
                          <dd className="text-lg">
                            <mark className="bg-[#FFF1B8] text-[var(--color-navy)] font-bold rounded px-1">{v}</mark>{' '}
                            <span className="text-[var(--color-navy)]/80">{l}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-5 inline-flex items-center gap-1.5 text-lg font-semibold text-[var(--color-axelis)]">
                      Fees, funds and documents <ArrowRight size={18} aria-hidden="true" />
                    </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          {SCHOLARSHIP_SLUGS.length > 0 && (
            <p className="mt-10 text-lg">
              Scholarships checked for 2027:{' '}
              {SCHOLARSHIP_SLUGS.map((s, i) => (
                <span key={s}>
                  {i > 0 && ', '}
                  <Link href={`/scholarships/${s}`} className="font-semibold text-[var(--color-axelis)] underline underline-offset-2">
                    {COUNTRY_LANDING[s].name}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>
      <RelatedLinks here="/student-visa" />
      <FinalCta
        heading="Not sure which country fits your budget?"
        body="The first call is free. Bring your marks, test scores and budget, and we compare the visa, funds and work rules for your shortlist."
      />
    </main>
  );
}
