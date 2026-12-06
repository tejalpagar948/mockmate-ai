import { PROCESS_STEPS } from '../utils/constants';

export default function ProcessStrip() {
  return (
    <section
      id="process"
      className="relative scroll-mt-16 border-y border-warm-line bg-warm-low py-12">
      <div className="mx-auto max-w-7xl px-6">
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.n}
              className="flex flex-col gap-2 rounded-2xl border border-warm-line bg-warm-card p-6">
              <span className="font-plex text-label-sm font-semibold tabular-nums text-accent">
                STEP {step.n}
              </span>
              <h3 className="text-title-md font-semibold text-charcoal">{step.title}</h3>
              <p className="text-pretty text-body-sm text-warm-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
