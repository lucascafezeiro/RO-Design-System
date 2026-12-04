/**
 * ClCheckboxGroup — grupo de checkboxes de múltipla escolha com legenda. Usa checkbox nativo, operável por teclado.
 * Valor e retorno são listas de valores (strings).
 */
import React from "react";
import { cn } from "@/lib/utils";

export interface ClCheckboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ClCheckboxGroupProps {
  label: string;
  options: ClCheckboxOption[];
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  orientacao?: "vertical" | "horizontal";
  className?: string;
}

export function ClCheckboxGroup({
  label,
  options,
  value,
  onChange,
  disabled = false,
  orientacao = "vertical",
  className,
}: ClCheckboxGroupProps) {
  const alternar = (opcao: string, marcado: boolean) => {
    const semOpcao = value.filter((item) => item !== opcao);
    onChange(marcado ? [...semOpcao, opcao] : semOpcao);
  };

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
              type="checkbox"
              className="size-4 rounded border-zinc-300"
              checked={value.includes(opcao.value)}
              disabled={opcao.disabled}
              onChange={(evento) => alternar(opcao.value, evento.target.checked)}
            />
            {opcao.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
