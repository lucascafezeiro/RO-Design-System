/**
 * StatusBadge — selo de status com rótulo e severidade configuráveis.
 * Genérico: receba `labels`/`severities` para mapear os status do seu domínio.
 */
import { ClTag, type TagSeverityType } from "./ClTag";

export type StatusBadgeVariant = "ocorrencia" | "acao";

export interface StatusBadgeProps {
  status: string;
  variant?: StatusBadgeVariant;
  labels?: Record<string, string>;
  severities?: Record<string, TagSeverityType>;
  className?: string;
}

const SEVERIDADES_PADRAO: Record<StatusBadgeVariant, Record<string, TagSeverityType>> = {
  ocorrencia: {
    nova_ocorrencia: "warning",
    plano_de_acao_definido: "success",
    nenhuma_acao_requerida: "secondary",
  },
  acao: {
    pendente: "warning",
    concluida: "success",
    cancelada: "danger",
  },
};

const ROTULOS_PADRAO: Record<StatusBadgeVariant, Record<string, string>> = {
  ocorrencia: {
    nova_ocorrencia: "Nova ocorrência",
    plano_de_acao_definido: "Plano de ação definido",
    nenhuma_acao_requerida: "Nenhuma ação requerida",
  },
  acao: {
    pendente: "Pendente",
    concluida: "Concluída",
    cancelada: "Cancelada",
  },
};

export function StatusBadge({
  status,
  variant = "ocorrencia",
  labels,
  severities,
  className,
}: StatusBadgeProps) {
  const severity =
    severities?.[status] ?? SEVERIDADES_PADRAO[variant][status] ?? "info";
  const label = labels?.[status] ?? ROTULOS_PADRAO[variant][status] ?? status;

  return (
    <ClTag
      value={label}
      severity={severity}
      className={className ? `text-xs ${className}` : "text-xs"}
    />
  );
}
