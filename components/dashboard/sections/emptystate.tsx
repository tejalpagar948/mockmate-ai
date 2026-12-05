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
    <div className="bg-[#0E0E10] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 border border-white/[0.07] rounded-2xl p-10 flex flex-col items-center text-center">
      <div className="w-11 h-11 rounded-full bg-[#FF5000]/10 border border-[#FF5000]/20 flex items-center justify-center mb-4 text-[#FF6A24]">
        {icon}
      </div>
      <h3 className="text-white font-medium text-base mb-1">{title}</h3>
      <p className="text-white/40 text-sm max-w-sm leading-relaxed">
        {description}
      </p>
      {actions && <div className="mt-5">{actions}</div>}
    </div>
  );
}
