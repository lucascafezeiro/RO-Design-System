import { useParams } from "react-router-dom";
import { registry } from "../registry";
import { CodeBlock } from "../components/CodeBlock";
import { ExampleCard } from "../components/ExampleCard";
import { PropsTable } from "../components/PropsTable";

export function ComponentPage() {
  const { slug } = useParams();
  const doc = registry.find((item) => item.slug === slug);

  if (!doc) {
    return (
      <p className="text-sm text-zinc-600">
        Componente não encontrado. Use o menu lateral para navegar.
      </p>
    );
  }

  return (
    <article className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-3 border-b border-zinc-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {doc.category}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          {doc.name}
        </h1>
        <p className="text-base text-zinc-600">{doc.description}</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-zinc-900">Importação</h2>
        <CodeBlock code={doc.importCode} />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900">Exemplos</h2>
        {doc.examples.map((example) => (
          <ExampleCard key={example.id} example={example} />
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-zinc-900">Props</h2>
        <PropsTable props={doc.props} />
      </section>
    </article>
  );
}
