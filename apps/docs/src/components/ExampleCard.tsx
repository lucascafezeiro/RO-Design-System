import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import type { ExampleDoc } from "../registry";

/** Cartão de exemplo: prévia funcionando + código opcional. */
export function ExampleCard({ example }: { example: ExampleDoc }) {
  const [verCodigo, setVerCodigo] = useState(false);
  const { Component } = example;

  return (
    <section className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <header className="border-b border-zinc-100 px-5 py-4">
        <h3 className="text-base font-semibold text-zinc-900">{example.title}</h3>
        {example.description && (
          <p className="mt-1 text-sm text-zinc-600">{example.description}</p>
        )}
      </header>

      <div className="bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.06)_1px,transparent_0)] [background-size:16px_16px] p-5">
        <Component />
      </div>

      <footer className="border-t border-zinc-100 px-5 py-3">
        <button
          type="button"
          onClick={() => setVerCodigo((valor) => !valor)}
          className="text-sm font-medium text-blue-700 hover:underline"
        >
          {verCodigo ? "Ocultar código" : "Ver código"}
        </button>
        {verCodigo && (
          <div className="mt-3">
            <CodeBlock code={example.code} />
          </div>
        )}
      </footer>
    </section>
  );
}
