import { Check } from "lucide-react";

export type ClStepperStatus = "completed" | "current" | "upcoming";

export type ClStepperItem = {
  id: number | string;
  label: string;
  status: ClStepperStatus;
};

type ClStepperProps = {
  items: ClStepperItem[];
  activeId: number | string;
  onChange: (id: number | string) => void;
  panelId: string;
  ariaLabel?: string;
};

export function ClStepper({ items, activeId, onChange, panelId, ariaLabel = "Etapas" }: ClStepperProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <nav aria-label={ariaLabel} className="flex min-w-max items-start">
        {items.map((item, index) => {
          const selected = item.id === activeId;
          const concluida = item.status === "completed";
          const estado = concluida ? "Concluída" : item.status === "current" ? "Etapa atual" : "Pendente";

          return (
            <div key={item.id} className="flex items-start">
              <button
                type="button"
                id={`${panelId}-tab-${item.id}`}
                aria-current={selected ? "step" : undefined}
                aria-controls={panelId}
                onClick={() => onChange(item.id)}
                className={`group flex w-36 flex-col items-center gap-2 rounded-sm px-2 py-1 text-center outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${selected ? "text-blue-800" : "text-muted-foreground hover:text-foreground"}`}
              >
                <span className={`flex size-8 items-center justify-center rounded-full border text-sm font-semibold ${concluida ? "border-emerald-700 bg-emerald-50 text-emerald-800" : selected ? "border-blue-700 bg-blue-700 text-white" : "border-border bg-background text-muted-foreground group-hover:border-foreground"}`}>
                  {concluida ? <Check className="size-4" aria-hidden="true" /> : index + 1}
                </span>
                <span className="text-sm font-medium leading-tight">{item.label}</span>
                <span className="text-xs capitalize text-muted-foreground">{estado}</span>
              </button>
              {index < items.length - 1 && (
                <span aria-hidden="true" className={`mt-4 h-px w-8 shrink-0 ${concluida ? "bg-emerald-700" : "bg-border"}`} />
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}