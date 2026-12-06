// components/dashboard/TabBar.tsx
"use client"

interface TabBarProps<T extends string> {
  tabs: { id: T; label: string; count?: number }[];
  activeTab: T;
  onChange: (tab: T) => void;
}

export function TabBar<T extends string>({
  tabs,
  activeTab,
  onChange,
}: TabBarProps<T>) {
  return (
    <div
      role="tablist"
      aria-label="Dashboard sections"
      className="mb-6 inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-warm-line bg-warm-stone p-1">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2 text-label-lg font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              active
                ? 'bg-charcoal text-warm-white'
                : 'text-warm-muted hover:text-charcoal'
            }`}>
            {tab.label}
            {typeof tab.count === 'number' && (
              <span className="font-plex text-label-sm font-semibold tabular-nums">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
