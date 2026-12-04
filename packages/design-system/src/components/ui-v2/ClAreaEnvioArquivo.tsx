/**
 * ClAreaEnvioArquivo — escolha de um arquivo com nome, tamanho, ajuda e erro.
 * Não valida tipo nem tamanho: a validação fica com quem chama.
 */
import { useRef, type ChangeEvent } from "react";
import { ClButton } from "./ClButton";
import { cn } from "@/lib/utils";

export interface ClAreaEnvioArquivoProps {
  id: string;
  rotulo: string;
  ajuda: string;
  accept: string;
  arquivo?: File | null;
  onSelecionar: (arquivo: File | null) => void;
  erro?: string | null;
  desabilitado?: boolean;
}

function formatarTamanho(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function ClAreaEnvioArquivo({
  id,
  rotulo,
  ajuda,
  accept,
  arquivo = null,
  onSelecionar,
  erro = null,
  desabilitado = false,
}: ClAreaEnvioArquivoProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const idAjuda = `${id}-ajuda`;
  const idErro = `${id}-erro`;
  const descricoes = [idAjuda, erro ? idErro : null].filter(Boolean).join(" ");

  const aoMudarArquivo = (evento: ChangeEvent<HTMLInputElement>) => {
    const escolhido = evento.target.files?.[0];
    evento.target.value = "";
    if (escolhido) {
      onSelecionar(escolhido);
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-900">
        {rotulo}
      </label>
      <div
        className={cn(
          "flex flex-col gap-3 rounded-md border border-dashed p-4",
          erro ? "border-red-400 bg-red-50" : "border-zinc-300 bg-zinc-50",
        )}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          className="hidden"
          disabled={desabilitado}
          onChange={aoMudarArquivo}
        />

        {arquivo && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="break-all text-sm text-zinc-900">
              {arquivo.name} ({formatarTamanho(arquivo.size)})
            </span>
            <ClButton
              type="button"
              icon="pi pi-times"
              aria-label="Remover arquivo"
              text
              className="h-10 w-10"
              disabled={desabilitado}
              onClick={() => onSelecionar(null)}
            />
          </div>
        )}

        <div>
          <ClButton
            type="button"
            label="Escolher arquivo"
            icon="pi pi-folder-open"
            outlined
            className="h-10"
            disabled={desabilitado}
            aria-describedby={descricoes}
            onClick={() => inputRef.current?.click()}
          />
        </div>

        <p id={idAjuda} className="text-xs text-zinc-600">
          {ajuda}
        </p>
        {erro && (
          <p id={idErro} role="alert" className="text-sm text-red-700">
            {erro}
          </p>
        )}
      </div>
    </div>
  );
}
