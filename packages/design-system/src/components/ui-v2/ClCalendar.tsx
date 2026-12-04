/**
 * ClCalendar — wrapper de Calendar do PrimeReact
 * Defaults: dateFormat="dd/mm/yy", showIcon=true, className="w-full"
 * Locale: pt-BR registrado globalmente.
 */
import React from "react";
import { Calendar as PrimeCalendar, type CalendarProps } from "primereact/calendar";
import { addLocale, locale as setLocale } from "primereact/api";

// Registra o locale pt-BR uma única vez (módulo carregado uma vez).
addLocale("pt-BR", {
  firstDayOfWeek: 0,
  dayNames: [
    "domingo",
    "segunda-feira",
    "terça-feira",
    "quarta-feira",
    "quinta-feira",
    "sexta-feira",
    "sábado",
  ],
  dayNamesShort: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"],
  dayNamesMin: ["D", "S", "T", "Q", "Q", "S", "S"],
  monthNames: [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ],
  monthNamesShort: [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ],
  today: "Hoje",
  clear: "Limpar",
  weekHeader: "Sm",
  dateFormat: "dd/mm/yy",
  choose: "Escolher",
  filter: "Filtrar",
  noFilter: "Sem filtro",
  apply: "Aplicar",
  cancel: "Cancelar",
  emptyMessage: "Nenhuma opção disponível",
  emptyFilterMessage: "Nenhum resultado encontrado",
});
setLocale("pt-BR");

export function ClCalendar({
  dateFormat = "dd/mm/yy",
  showIcon = true,
  className = "",
  placeholder = "DD/MM/AAAA",
  locale = "pt-BR",
  ...props
}: CalendarProps) {
  return (
    <PrimeCalendar
      dateFormat={dateFormat}
      showIcon={showIcon}
      className={`cl-calendar ${className}`}
      placeholder={placeholder}
      locale={locale}
      {...props}
    />
  );
}
