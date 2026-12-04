import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

/** Raiz do site, derivada do pathname. Ex.: /RO-Design-System/latest/ -> /RO-Design-System/ */
function siteRoot(): string {
  const parts = window.location.pathname.split("/").filter(Boolean);
  if (parts.length === 0) {
    return "/";
  }
  parts.pop();
  return "/" + (parts.length ? parts.join("/") + "/" : "");
}

/** Versão atual, lida do último segmento do pathname. Ex.: /latest/ -> "latest" */
function versaoAtual(): string {
  const parts = window.location.pathname.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "latest";
}

/**
 * Dropdown de versões no topo do site. Lê `versions.json` na raiz do site
 * (gerado no deploy) e navega para `/<versao>/`.
 */
export function VersionSelect() {
  const [versoes, setVersoes] = useState<string[]>(["latest"]);
  const atual = versaoAtual();

  useEffect(() => {
    fetch(`${siteRoot()}versions.json`)
      .then((resposta) => (resposta.ok ? resposta.json() : ["latest"]))
      .then((lista: unknown) => {
        if (Array.isArray(lista) && lista.length > 0) {
          setVersoes(lista.map(String));
        }
      })
      .catch(() => setVersoes(["latest"]));
  }, []);

  const opcoes = useMemo(() => {
    const conjunto = new Set<string>(["latest", atual, ...versoes]);
    return Array.from(conjunto);
  }, [versoes, atual]);

  function trocarVersao(versao: string) {
    if (versao === atual) {
      return;
    }
    window.location.href = `${siteRoot()}${versao}/`;
  }

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Versão da documentação</span>
      <select
        value={atual}
        onChange={(evento) => trocarVersao(evento.target.value)}
        className="h-9 appearance-none rounded-md border border-zinc-300 bg-white pl-3 pr-8 text-sm font-medium text-zinc-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
      >
        {opcoes.map((versao) => (
          <option key={versao} value={versao}>
            {versao === "latest" ? "latest" : versao}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2 size-4 text-zinc-500"
        aria-hidden="true"
      />
    </label>
  );
}
