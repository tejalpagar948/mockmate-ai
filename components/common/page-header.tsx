import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/** Charcoal header band shared by the app's secondary pages. */
export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="border-b border-charcoal-line bg-charcoal text-warm-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-8">
        <span className="font-plex text-label-sm font-semibold uppercase text-accent">{eyebrow}</span>
        <h1 className="font-display text-headline-md font-bold text-warm-white lg:text-headline-lg">
          {title}
        </h1>
        {description && <p className="max-w-2xl text-body-md text-warm-white/75">{description}</p>}
        {children}
      </div>
    </section>
  );
}
