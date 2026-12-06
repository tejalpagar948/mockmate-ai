import type { BentoFeature } from '../utils/types';

type FeatureCardProps = BentoFeature;

export default function FeatureCard({ icon: Icon, title, desc }: FeatureCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-warm-line bg-warm-card p-8">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="text-title-lg font-semibold text-charcoal">{title}</h3>
        <p className="text-pretty text-body-md text-warm-muted">{desc}</p>
      </div>
    </article>
  );
}
