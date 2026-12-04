/**
 * ClDataTable — wrapper de DataTable + Column do PrimeReact
 * Defaults: stripedRows, rowHover, className="p-datatable-sm", scrollable, paginator quando há mais de 20 linhas (rows=20)
 */
import React from "react";
import {
  DataTable as PrimeDataTable,
  type DataTableProps,
} from "primereact/datatable";
import {
  Column as PrimeColumn,
  type ColumnProps,
} from "primereact/column";

const LINHAS_POR_PAGINA_PADRAO = 20;

export const ClDataTable = React.forwardRef(function ClDataTable<T extends object>(
  { className = "", style, paginator, rows, ...props }: DataTableProps<T[]>,
  ref: React.Ref<PrimeDataTable<T[]>>
) {
  const totalLinhas = props.value?.length ?? 0;
  return (
    <PrimeDataTable<T[]>
      ref={ref}
      stripedRows
      rowHover
      scrollable
      paginator={paginator ?? totalLinhas > LINHAS_POR_PAGINA_PADRAO}
      rows={rows ?? LINHAS_POR_PAGINA_PADRAO}
      className={`cl-datatable p-datatable-sm ${className}`}
      style={{ fontSize: "0.875rem", ...style }}
      emptyMessage="Nenhum registro encontrado."
      {...props}
    />
  );
}) as <T extends object>(
  props: DataTableProps<T[]> & { ref?: React.Ref<PrimeDataTable<T[]>> }
) => React.ReactElement;

export function ClColumn(props: ColumnProps) {
  return <PrimeColumn {...props} />;
}
