import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Bloco de código com botão de copiar. */
export function CodeBlock({ code }: { code: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(code);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1500);
    } catch {
      // Sem acesso à área de transferência: ignora silenciosamente.
    }
  }

  return (
    <div className="relative rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100">
      <button
        type="button"
        onClick={copiar}
        aria-label="Copiar código"
        className="absolute right-2 top-2 inline-flex h-8 items-center gap-1 rounded-md border border-zinc-700 px-2 text-xs text-zinc-300 hover:bg-zinc-800"
      >
        {copiado ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        {copiado ? "Copiado" : "Copiar"}
      </button>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
