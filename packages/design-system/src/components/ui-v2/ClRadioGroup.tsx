/**
 * ClRadioGroup — grupo de botões de rádio para escolha única, com legenda. Usa radio nativo, operável por teclado.
 * Valor e retorno são um único valor (string) ou null quando nada está marcado.
 */
import React, { useId } from "react";
import { cn } from "@/lib/utils";
import type { ClCheckboxOption } from "./ClCheckboxGroup";

export interface ClRadioGroupProps {
  label: string;
  options: ClCheckboxOption[];
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
  orientacao?: "vertical" | "horizontal";
  className?: string;
}

export function ClRadioGroup({
  label,
  options,
  value,
  onChange,
  disabled = false,
  orientacao = "vertical",
  className,
}: ClRadioGroupProps) {
  const nome = useId();

  return (
    <fieldset disabled={disabled} className={cn("flex flex-col gap-2", className)}>
      <legend className="text-sm font-medium text-zinc-800">{label}</legend>
      <div className={cn("flex gap-2", orientacao === "horizontal" ? "flex-row flex-wrap gap-x-6" : "flex-col")}>
        {options.map((opcao) => (
          <label
            key={opcao.value}
            className={cn(
              "flex min-h-10 items-center gap-2 text-sm",
              opcao.disabled ? "cursor-not-allowed text-zinc-400" : "cursor-pointer text-zinc-700",
            )}
          >
            <input
              type="radio"
              name={nome}
              value={opcao.value}
              className="size-4 border-zinc-300"
              checked={value === opcao.value}
              disabled={opcao.disabled}
              onChange={() => onChange(opcao.value)}
            />
            {opcao.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
