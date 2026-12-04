/**
 * ClSortableList — lista reordenável por arrastar (HTML5) ou pelos botões "Mover para cima" e "Mover para baixo".
 * Os botões são o caminho de teclado e toque; o arrastar é apenas complemento.
 */
import React, { useState } from "react";
import { ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ClSortableListProps<T> {
  items: T[];
  getKey: (item: T, indice: number) => string;
  renderItem: (item: T, indice: number) => React.ReactNode;
  onChange: (items: T[]) => void;
  ariaLabel: string;
  className?: string;
}

function moverItem<T>(lista: T[], de: number, para: number): T[] {
  const copia = [...lista];
  const [item] = copia.splice(de, 1);
  copia.splice(para, 0, item);
  return copia;
}

export function ClSortableList<T>({
  items,
  getKey,
  renderItem,
  onChange,
  ariaLabel,
  className,
}: ClSortableListProps<T>) {
  const [indiceArrastado, setIndiceArrastado] = useState<number | null>(null);
  const ultimo = items.length - 1;

  const mover = (de: number, para: number) => {
    if (para < 0 || para > ultimo || de === para) return;
    onChange(moverItem(items, de, para));
  };

  return (
    <ul aria-label={ariaLabel} className={cn("flex flex-col gap-2", className)}>
      {items.map((item, indice) => (
        <li
          key={getKey(item, indice)}
          draggable
          onDragStart={() => setIndiceArrastado(indice)}
          onDragOver={(evento) => evento.preventDefault()}
          onDrop={(evento) => {
            evento.preventDefault();
            if (indiceArrastado !== null) mover(indiceArrastado, indice);
            setIndiceArrastado(null);
          }}
          onDragEnd={() => setIndiceArrastado(null)}
          className={cn(
            "flex items-center gap-2 rounded-md border border-zinc-300 bg-white p-2 shadow-sm",
            indiceArrastado === indice && "opacity-60"
          )}
        >
          <GripVertical aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />
          <div className="min-w-0 flex-1">{renderItem(item, indice)}</div>
          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              aria-label="Mover para cima"
              disabled={indice === 0}
              onClick={() => mover(indice, indice - 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-300 text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronUp className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Mover para baixo"
              disabled={indice === ultimo}
              onClick={() => mover(indice, indice + 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-300 text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronDown className="size-4" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
