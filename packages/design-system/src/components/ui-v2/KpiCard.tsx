/**
 * KpiCard — card de indicador com rótulo, valor e ícone.
 * Renderiza `button` só com `onClick`; sem ele, renderiza `div`.
 */
import React from "react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color?: "blue" | "yellow" | "green" | "red";
  onClick?: () => void;
  className?: string;
}

const colorMap = {
  blue:   { bg: "bg-blue-50",   border: "border-blue-200",   icon: "text-blue-500",   value: "text-blue-700" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-200", icon: "text-yellow-500", value: "text-yellow-700" },
  green:  { bg: "bg-green-50",  border: "border-green-200",  icon: "text-green-500",  value: "text-green-700" },
  red:    { bg: "bg-red-50",    border: "border-red-200",    icon: "text-red-500",    value: "text-red-700" },
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  icon,
  color = "blue",
  onClick,
  className,
}) => {
  const c = colorMap[color];
  const classes = cn(
    "flex items-center gap-4 p-5 rounded-xl border shadow-sm w-full text-left transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400",
    c.bg,
    c.border,
    onClick ? "cursor-pointer" : "cursor-default",
    className,
  );
  const conteudo = (
    <>
      <span className={`text-3xl ${c.icon}`}>{icon}</span>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className={`text-3xl font-bold ${c.value}`}>{value}</p>
      </div>
    </>
  );
  if (!onClick) return <div className={classes}>{conteudo}</div>;
  return (
    <button type="button" onClick={onClick} className={classes}>
      {conteudo}
    </button>
  );
};
