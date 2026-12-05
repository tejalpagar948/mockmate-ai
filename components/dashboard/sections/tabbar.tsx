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
    <div className="flex gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.06] mb-5 w-fit max-w-full overflow-x-auto">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-4 sm:px-5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              active
                ? 'bg-[#FF5000] text-white shadow-lg shadow-black/40'
                : 'text-white/40 hover:text-white/70'
            }`}>
            {tab.label}
            {typeof tab.count === 'number' && (
              <span
                className={`ml-2 text-xs ${
                  active ? 'text-white/80' : 'text-white/30'
                }`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
