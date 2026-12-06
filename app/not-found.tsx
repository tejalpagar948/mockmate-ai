import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/homepage/sections/navbar';
import Footer from '@/components/homepage/sections/footer';
import { InterviewModalProvider } from './context/interview-modal-context';

export default function notFound() {
    return (
        <InterviewModalProvider>
            <Navbar variant='landing' />
            <main className="flex flex-1 items-center justify-center bg-charcoal px-6 py-24 text-center text-warm-white">
                <div className="flex flex-col items-center gap-4">
                    <span className="font-plex text-label-sm font-semibold uppercase text-accent">Error 404</span>
                    <h1 className="font-display text-display-sm font-bold lg:text-display-lg">
                        Page <span className="text-accent">not found.</span>
                    </h1>
                    <p className="max-w-md text-body-lg text-stone-muted">
                        The page you&apos;re looking for doesn&apos;t exist or has moved.
                    </p>
                    <Link
                        href="/"
                        className="mt-2 inline-flex items-center gap-2 rounded-md border border-charcoal-line px-4 py-3 text-label-lg font-semibold text-warm-white transition-colors hover:border-accent">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back to home
                    </Link>
                </div>
            </main>
            <Footer variant='landing' />
        </InterviewModalProvider>
    );
}
