"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import plansData from "@/app/data/prizing-plans.json";

type BillingCycle = "monthly" | "yearly";

interface PlanFeature {
  label: string;
  included: boolean;
}

interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  featured: boolean;
  cta: string;
  paymentLink: {
    monthly: string | null;
    yearly: string | null;
  };
  features: PlanFeature[];
}

const { plans } = plansData as { billingOptions: BillingCycle[]; plans: Plan[] };

interface UpgradeClientProps {
  userEmail: string;
}

export default function UpgradeClient({ userEmail }: UpgradeClientProps) {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  const handleUpgrade = (plan: Plan) => {
    const link = plan.paymentLink[billing];
    if (!link) return; // Free plan or no link available
    window.location.href = `${link}?prefilled_email=${userEmail}`;
  };

  return (
    <>
      {/* Charcoal header band */}
      <section className="border-b border-charcoal-line bg-charcoal text-warm-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-12 text-center sm:py-16">
          <div className="inline-flex items-center gap-2 self-center rounded-full border border-charcoal-line bg-charcoal-surface px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-plex text-label-sm font-semibold uppercase text-warm-white/90">
              Simple pricing · No surprises
            </span>
          </div>
          <h1 className="text-balance font-display text-display-sm font-bold text-warm-white lg:text-display-lg">
            Level up your <span className="text-accent">interview prep.</span>
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-body-lg text-stone-muted">
            Unlock unlimited mock interviews, deeper AI feedback, and real-time
            coaching — before it counts.
          </p>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 py-12">
        {/* Billing toggle */}
        <div
          role="group"
          aria-label="Billing cycle"
          className="inline-flex items-center gap-1 rounded-full border border-warm-line bg-warm-stone p-1">
          {(["monthly", "yearly"] as const).map((cycle) => (
            <button
              key={cycle}
              type="button"
              aria-pressed={billing === cycle}
              onClick={() => setBilling(cycle)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-label-lg font-semibold capitalize transition-colors ${
                billing === cycle
                  ? "bg-charcoal text-warm-white"
                  : "text-warm-muted hover:text-charcoal"
              }`}
            >
              {cycle}
              {cycle === "yearly" && (
                <span
                  className={`rounded-full px-2 py-0.5 font-plex text-label-sm font-semibold ${
                    billing === cycle ? "bg-accent text-charcoal" : "bg-accent-soft text-accent-ink"
                  }`}
                >
                  Save 20%
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Plans */}
        <section className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
            const link = plan.paymentLink[billing];
            const isDisabled = !link;
            const dark = plan.featured;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  dark
                    ? "border-charcoal-line bg-charcoal text-warm-white"
                    : "border-warm-line bg-warm-card text-charcoal"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-plex text-label-sm font-semibold uppercase text-charcoal">
                    <span className="h-1.5 w-1.5 rounded-full bg-charcoal" aria-hidden="true" />
                    Most popular
                  </span>
                )}

                <span className={`font-plex text-label-sm font-semibold uppercase ${dark ? "text-accent" : "text-accent-deep"}`}>
                  {plan.name}
                </span>
                <p className={`mt-2 min-h-[44px] text-body-md ${dark ? "text-stone-muted" : "text-warm-muted"}`}>
                  {plan.description}
                </p>

                <div className="mt-4 mb-6 flex items-baseline gap-1.5">
                  <span className="font-display text-headline-lg font-bold tabular-nums">₹{price}</span>
                  <span className={`text-body-sm ${dark ? "text-stone-muted" : "text-warm-muted"}`}>/ month</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleUpgrade(plan)}
                  disabled={isDisabled}
                  className={`mb-7 w-full rounded-xl py-3 text-label-lg font-semibold transition-colors ${
                    dark
                      ? "bg-accent text-charcoal hover:bg-warm-white"
                      : "border border-warm-line bg-warm-white text-charcoal hover:border-charcoal"
                  } ${isDisabled ? "cursor-not-allowed opacity-60 hover:border-warm-line" : ""}`}
                >
                  {plan.cta}
                </button>

                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.label}
                      className={`flex items-start gap-2.5 text-body-md ${
                        feature.included
                          ? dark ? "text-warm-white" : "text-charcoal"
                          : dark ? "text-stone-muted/60 line-through" : "text-warm-muted/70 line-through"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
                          feature.included
                            ? "bg-accent-soft text-accent-ink"
                            : dark ? "bg-charcoal-elevated text-stone-muted" : "bg-warm-stone text-warm-muted"
                        }`}
                      >
                        {feature.included ? <Check size={11} aria-hidden="true" /> : <X size={11} aria-hidden="true" />}
                      </span>
                      {feature.label}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <p className="text-center font-plex text-label-sm font-semibold uppercase text-warm-muted">
          Cancel anytime · Prices in INR · Billed {billing}
        </p>
      </div>
    </>
  );
}
