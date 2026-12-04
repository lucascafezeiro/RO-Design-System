import type { KeyboardEvent } from "react";

export type ClTabItem = { id: string; label: string };

type ClTabsProps = {
  items: ClTabItem[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
};

export function ClTabs({ items, value, onChange, ariaLabel }: ClTabsProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = items.findIndex((item) => item.id === value);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? items.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    const next = items[nextIndex];
    if (!next) return;
    onChange(next.id);
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#${CSS.escape(`tab-${next.id}`)}`)?.focus();
  };

  return (
    <div role="tablist" aria-label={ariaLabel} className="flex overflow-x-auto border-b border-border">
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={handleKeyDown}
            className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${selected ? "border-blue-700 text-blue-800" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}