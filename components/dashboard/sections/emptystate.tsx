// components/dashboard/EmptyState.tsx
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function EmptyState({ icon, title, description, actions }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-warm-line bg-warm-card p-10 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
        {icon}
      </div>
      <h3 className="mb-1 font-display text-title-lg font-semibold text-charcoal">{title}</h3>
      <p className="max-w-sm text-body-md text-warm-muted">{description}</p>
      {actions && <div className="mt-5">{actions}</div>}
    </div>
  );
}
