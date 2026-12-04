/**
 * ClCheckbox — checkbox único com rótulo associado. Usa input nativo, operável por teclado.
 * Use para ligar/desligar uma opção ou revelar um painel; para listas de opções, use ClCheckboxGroup.
 */
import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ClCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  descricao?: string;
}

export function ClCheckbox({
  label,
  descricao,
  id,
  className,
  disabled = false,
  ...props
}: ClCheckboxProps) {
  const gerado = useId();
  const inputId = id ?? gerado;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "flex min-h-10 cursor-pointer items-start gap-2 text-sm text-zinc-700",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      <input
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className="mt-1 size-4 rounded border-zinc-300 accent-blue-600"
        {...props}
      />
      <span className="flex flex-col gap-0.5">
        <span className="font-medium text-zinc-800">{label}</span>
        {descricao && <span className="text-xs text-zinc-500">{descricao}</span>}
      </span>
    </label>
  );
}
