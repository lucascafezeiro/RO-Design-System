/**
 * ClDialogEtapas — diálogo com indicador de etapas. Bloqueado impede fechar por X, Esc ou máscara.
 * Desktop mostra a lista de etapas; mobile mostra "Etapa N de M".
 */
import type { ReactNode } from "react";
import { ClDialog } from "./ClDialog";
import { cn } from "@/lib/utils";

export interface EtapaDialog {
  id: string;
  rotulo: string;
  habilitada?: boolean;
}

export interface ClDialogEtapasProps {
  header: string;
  visible: boolean;
  onHide: () => void;
  etapas: EtapaDialog[];
  etapaAtual: string;
  bloqueado?: boolean;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function ClDialogEtapas({
  header,
  visible,
  onHide,
  etapas,
  etapaAtual,
  bloqueado = false,
  footer,
  children,
  className = "",
}: ClDialogEtapasProps) {
  const indiceAtual = Math.max(
    0,
    etapas.findIndex((etapa) => etapa.id === etapaAtual),
  );
  const etapaCorrente = etapas[indiceAtual];

  return (
    <ClDialog
      header={header}
      visible={visible}
      onHide={onHide}
      closable={!bloqueado}
      closeOnEscape={!bloqueado}
      dismissableMask={!bloqueado}
      footer={footer}
      className={cn("w-full sm:max-w-2xl", className)}
    >
      <ol aria-label="Etapas" className="mb-4 hidden gap-2 md:flex">
        {etapas.map((etapa, indice) => {
          const atual = indice === indiceAtual;
          const concluida = indice < indiceAtual;
          const habilitada = etapa.habilitada !== false;
          return (
            <li
              key={etapa.id}
              aria-current={atual ? "step" : undefined}
              aria-disabled={!habilitada || undefined}
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-2 text-sm",
                atual && "border-blue-300 bg-blue-50 font-medium text-blue-800",
                concluida && "border-green-300 bg-green-50 text-green-800",
                !atual && !concluida && "border-zinc-200 bg-white text-zinc-600",
                !habilitada && "opacity-50",
              )}
            >
              <span className="font-semibold">{indice + 1}.</span>
              <span>{etapa.rotulo}</span>
            </li>
          );
        })}
      </ol>

      <p className="mb-4 text-sm font-medium text-zinc-700 md:hidden">
        Etapa {indiceAtual + 1} de {etapas.length}: {etapaCorrente?.rotulo}
      </p>

      {children}
    </ClDialog>
  );
}
