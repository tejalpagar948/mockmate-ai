import FeatureCard from '../elements/feature-card';
import { BENTO_FEATURES } from '../utils/constants';

export default function BentoFeatures() {
  return (
    <section className="relative bg-warm-white py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="font-plex text-label-sm font-semibold uppercase text-accent">
            Why Mock Mate AI
          </p>
          <h2 className="text-balance font-display text-headline-md font-bold text-charcoal lg:text-headline-lg">
            Built for every round of the loop.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {BENTO_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
