/**
 * ClTabelaErros — tabela de erros com linha, campo e mensagem, paginada (10 por página por padrão).
 * Componente genérico: não conhece o domínio. Quem chama monta os itens.
 */
import { ClColumn, ClDataTable } from "./ClDataTable";

export interface ItemErroTabela {
  linha?: number;
  campo?: string;
  mensagem: string;
}

export interface ClTabelaErrosProps {
  itens: ItemErroTabela[];
  titulo?: string;
  linhasPorPagina?: number;
  className?: string;
}

export function ClTabelaErros({ itens, titulo, linhasPorPagina = 10, className = "" }: ClTabelaErrosProps) {
  if (itens.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-2 ${className}`} aria-live="polite">
      {titulo && <p className="text-sm font-medium text-zinc-800">{titulo}</p>}
      <ClDataTable<ItemErroTabela>
        value={itens}
        paginator
        rows={linhasPorPagina}
        currentPageReportTemplate="{first} a {last} de {totalRecords} erros"
        paginatorTemplate="PrevPageLink CurrentPageReport NextPageLink"
      >
        <ClColumn field="linha" header="Linha" body={(item: ItemErroTabela) => item.linha ?? "—"} style={{ width: "6rem" }} />
        <ClColumn field="campo" header="Campo" body={(item: ItemErroTabela) => item.campo ?? "—"} style={{ width: "14rem" }} />
        <ClColumn field="mensagem" header="Mensagem" />
      </ClDataTable>
    </div>
  );
}
