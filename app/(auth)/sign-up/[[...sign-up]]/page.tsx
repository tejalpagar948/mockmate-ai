import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';
import { AudioLines } from 'lucide-react';

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ fallbackRedirectUrl?: string }>;
}) {
  const { fallbackRedirectUrl } = await searchParams;

  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-center gap-6 overflow-hidden bg-charcoal px-4 py-10">
      {/* Soft accent glow, as in the studio hero */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,107,53,0.10),transparent_70%)]"
        aria-hidden="true"
      />

      <Link
        href="/"
        className="relative z-10 flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/60 bg-charcoal-elevated text-accent">
          <AudioLines className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="font-display text-title-md font-semibold text-warm-white">Mock Mate AI</span>
      </Link>

      {/* Clerk card */}
      <div className="relative z-10">
        <SignUp
          fallbackRedirectUrl={fallbackRedirectUrl}
          signInFallbackRedirectUrl={fallbackRedirectUrl}
          appearance={{
            variables: {
              colorPrimary: '#FF6B35',
              colorBackground: '#202020',
              colorText: '#F5F2EB',
              colorTextSecondary: '#A8A29E',
              colorInputBackground: '#171717',
              colorInputText: '#F5F2EB',
              fontFamily: 'var(--font-plus-jakarta)',
              borderRadius: '0.375rem',
            },
            elements: {
              footer: 'hidden',
              card: 'bg-charcoal-surface border border-charcoal-line shadow-2xl shadow-black/50 rounded-2xl',
              headerTitle: 'font-display text-warm-white font-bold text-xl',
              headerSubtitle: 'text-stone-muted text-sm',
              formButtonPrimary: 'bg-accent hover:opacity-90 text-charcoal rounded-md font-semibold py-2 px-4 transition-opacity cursor-pointer shadow-none border-none',
              formFieldInput: 'bg-charcoal border border-charcoal-line text-warm-white placeholder:!text-warm-white/80 rounded-md focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150',
              // Labels hidden visually (placeholders carry the hint) but kept for screen readers.
              formFieldLabel: 'sr-only',
              identityPreviewText: 'text-warm-white',
              socialButtonsBlockButton: 'bg-charcoal-elevated border border-charcoal-line text-warm-white hover:border-stone-muted rounded-md transition-colors',
              dividerLine: 'bg-charcoal-line',
              dividerText: 'font-plex text-stone-muted text-[11px] uppercase tracking-wider',
            },
          }}
        />
      </div>
      {/* Sign in link */}
      {/* <p className="relative z-10 mt-4 text-sm text-white/35 font-sora">
        Already have an account?{' '}
        <a
          href="/sign-in"
          className="text-[#FF5000] font-medium hover:text-[#FF6A24] transition-colors duration-200">
          Sign in
        </a>
      </p> */}

      {/* Tagline */}
      {/* <p className="relative z-10 mt-6 text-[11px] tracking-[0.6px] uppercase text-white/20 font-sora">
        AI-powered interview coaching
      </p> */}
    </main>
  );
}

