import AiFinderEmbed from '@/components/AiFinderEmbed';

export const metadata = {
  title: 'AI Course Finder',
  description:
    'Tell us what you want to study and where, or describe your profile, and see matching universities and courses with the Axelis charter that gets you there.',
  alternates: { canonical: '/ai-finder' },
};

export default function AiFinderPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-[var(--color-tint)] to-white px-6 pt-32 pb-8 text-[var(--color-navy)] border-b border-[var(--color-rule)]">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">AI Course Finder.</h1>
          <p className="mt-4 max-w-2xl text-lg">
            Say what you want to study and where, in your own words. Or describe your profile and we will match courses to it. Each result shows the Axelis charter that covers it.
          </p>
        </div>
      </section>
      <AiFinderEmbed audience="student" />
    </div>
  );
}
