import Navbar from '@/components/homepage/sections/navbar';
import Footer from '@/components/homepage/sections/footer';
import PageHeader from '@/components/common/page-header';

export default function HowItWorksPage() {
  return (
    <>
      <Navbar variant="dashboard" />
      <main className="flex-1">
        <PageHeader eyebrow="Getting started" title="How It Works?" />
        <div className="mx-auto w-full max-w-7xl px-6 py-8">
          <div className="rounded-2xl border border-warm-line bg-warm-card p-8">
            <p className="font-plex text-label-sm font-semibold uppercase text-warm-muted">Coming soon...</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
