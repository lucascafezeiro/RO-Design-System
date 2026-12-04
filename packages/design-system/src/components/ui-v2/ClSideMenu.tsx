import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Menu de seções à esquerda em md+; vira faixa horizontal rolável abaixo de md.
 * Use para subseções de uma aba. Diferente de ClTabs, ocupa uma coluna lateral.
 */
export type ClSideMenuItem = { id: string; label: string; icon?: ReactNode };

interface ClSideMenuProps {
  items: ClSideMenuItem[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
}

export function ClSideMenu({ items, value, onChange, ariaLabel, className }: ClSideMenuProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("md:w-56 md:shrink-0", className)}>
      <ul className="flex gap-1 overflow-x-auto border-b border-border pb-2 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-3">
        {items.map((item) => {
          const selecionado = item.id === value;
          return (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-current={selecionado ? "true" : undefined}
                onClick={() => onChange(item.id)}
                className={cn(
                  "flex h-10 w-full items-center gap-2 whitespace-nowrap rounded-md px-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&>svg]:size-4 [&>svg]:shrink-0",
                  selecionado
                    ? "bg-blue-50 text-blue-800"
                    : "text-muted-foreground hover:bg-zinc-100 hover:text-foreground",
                )}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
