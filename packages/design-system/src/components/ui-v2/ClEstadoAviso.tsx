/**
 * ClEstadoAviso — painel de estado vazio, erro ou acesso restrito, com ação opcional.
 * Use no lugar de texto solto quando a área não tem dados para exibir.
 */
import React from "react";
import { cn } from "@/lib/utils";

export type ClEstadoAvisoTipo = "vazio" | "erro" | "sem-permissao";

export interface ClEstadoAvisoProps extends React.HTMLAttributes<HTMLDivElement> {
  tipo?: ClEstadoAvisoTipo;
  titulo: string;
  descricao?: string;
  acao?: React.ReactNode;
}

const ICONES: Record<ClEstadoAvisoTipo, string> = {
  vazio: "pi pi-inbox",
  erro: "pi pi-exclamation-triangle",
  "sem-permissao": "pi pi-lock",
};

const ESTILOS_ICONE: Record<ClEstadoAvisoTipo, string> = {
  vazio: "bg-zinc-100 text-zinc-500",
  erro: "bg-red-50 text-red-600",
  "sem-permissao": "bg-yellow-50 text-yellow-700",
};

export function ClEstadoAviso({ tipo = "vazio", titulo, descricao, acao, className, ...props }: ClEstadoAvisoProps) {
  return (
    <div
      role={tipo === "erro" ? "alert" : "status"}
      className={cn(
        "flex flex-col items-center gap-3 rounded-xl border border-zinc-200 px-6 py-10 text-center",
        className
      )}
      {...props}
    >
      <span className={cn("flex size-12 items-center justify-center rounded-full text-xl", ESTILOS_ICONE[tipo])}>
        <i className={ICONES[tipo]} aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <p className="font-medium text-zinc-900">{titulo}</p>
        {descricao && <p className="text-sm text-zinc-600">{descricao}</p>}
      </div>
      {acao}
    </div>
  );
}
