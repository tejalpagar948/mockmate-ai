import { SignUp } from '@clerk/nextjs';
import { Montserrat } from 'next/font/google';
import { Stars } from '@/components/common/stars';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ fallbackRedirectUrl?: string }>;
}) {
  const { fallbackRedirectUrl } = await searchParams;

  return (
    <main className={`relative min-h-dvh flex flex-col items-center justify-center px-4 overflow-hidden bg-[#040404] ${montserrat.variable}`}>
      {/* Radial glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, #21160E 0%, #040404 55%)',
        }}
      />

      <Stars />

      {/* Clerk card */}
      <div className="relative z-10">
        <SignUp
          fallbackRedirectUrl={fallbackRedirectUrl}
          signInFallbackRedirectUrl={fallbackRedirectUrl}
          appearance={{
            variables: {
              colorPrimary: '#FF5000',
              colorBackground: '#040404',
              colorText: '#ffffff',
              colorInputBackground: '#131315',
              colorInputText: '#ffffff',
              fontFamily: 'var(--font-montserrat)',
              borderRadius: '0.5rem',
            },
            elements: {
              footer: 'hidden',
              card: 'bg-[#040404] border border-white/5 shadow-2xl shadow-black/90 rounded-[0.5rem]',
              headerTitle: 'text-white font-bold text-xl tracking-tight font-montserrat',
              headerSubtitle: 'text-white/60 text-sm',
              formButtonPrimary: 'bg-[#FF5000] hover:bg-[#FF6A24] text-white rounded-[0.5rem] font-medium py-2 px-4 transition-colors duration-200 cursor-pointer shadow-none border-none',
              formFieldInput: 'bg-[#131315] border border-white/10 text-white rounded-[0.5rem] focus:border-[#FF5000] focus:ring-1 focus:ring-[#FF5000] transition-colors duration-150',
              formFieldLabel: 'text-white/70 text-xs font-semibold uppercase tracking-wide',
              identityPreviewText: 'text-white',
              socialButtonsBlockButton: 'bg-[#131315] border border-white/10 text-white hover:bg-white/5 rounded-[0.5rem] transition-colors',
              dividerLine: 'bg-white/10',
              dividerText: 'text-white/40 text-xs uppercase tracking-wider',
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

