import { Mic } from 'lucide-react';

type FooterProps = {
  // "landing" is the homepage footer (logo mark + name); "default" is the
  // compact mono footer used on dashboard / feedback / app pages.
  variant?: 'default' | 'landing';
};

export default function Footer({ variant = 'default' }: FooterProps) {
  const year = new Date().getFullYear();

  if (variant === 'landing') {
    return (
      <footer className="relative border-t border-charcoal-line bg-charcoal py-6 text-warm-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-charcoal">
              <Mic className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="font-display text-label-lg font-semibold text-warm-white">
              Mock Mate AI
            </span>
          </div>
          <p className="text-body-sm text-stone-muted">
            © {year} Mock Mate AI. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-auto border-t border-charcoal-line bg-charcoal py-6 text-warm-white/75">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 font-plex text-label-sm font-semibold sm:flex-row">
        <span className="text-warm-white">MOCK MATE AI</span>
        <span>© {year} Mock Mate AI. All rights reserved.</span>
      </div>
    </footer>
  );
}
