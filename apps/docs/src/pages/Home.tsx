import { Link } from "react-router-dom";
import { ArrowRight, Github } from "lucide-react";
import { ClTag } from "@lucascafezeiro/ro-design-system";
import { CATEGORIES, registry } from "../registry";
import { CodeBlock } from "../components/CodeBlock";

const instalacao = `# configure o registry do GitHub Packages
npm config set @lucascafezeiro:registry https://npm.pkg.github.com

# instale a biblioteca
npm install @lucascafezeiro/ro-design-system`;

const uso = `import { ClButton } from "@lucascafezeiro/ro-design-system";
import "@lucascafezeiro/ro-design-system/style.css";

export function Exemplo() {
  return <ClButton label="Salvar" icon="pi pi-check" />;
}`;

export function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <section className="space-y-5">
        <ClTag value={`${registry.length} componentes`} severity="info" />
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
          RO Design System
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600">
          Componentes React + PrimeReact com a identidade visual RO. Reutilizáveis,
          acessíveis e documentados com exemplos funcionando.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to={`/components/${registry[0]?.slug ?? ""}`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
          >
            Explorar componentes <ArrowRight className="size-4" />
          </Link>
          <a
            href="https://github.com/lucascafezeiro/RO-Design-System"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-zinc-300 px-4 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
          >
            <Github className="size-4" /> GitHub
          </a>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { titulo: "Acessível", texto: "Foco visível, labels e navegação por teclado." },
          { titulo: "Consistente", texto: "Defaults de projeto sobre o PrimeReact." },
          { titulo: "Documentado", texto: "Exemplos funcionando em cada componente." },
        ].map((item) => (
          <div key={item.titulo} className="rounded-xl border border-zinc-200 p-5">
            <p className="font-semibold text-zinc-900">{item.titulo}</p>
            <p className="mt-1 text-sm text-zinc-600">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-zinc-900">Instalação</h2>
        <CodeBlock code={instalacao} />
        <p className="text-sm text-zinc-600">
          O pacote é publicado no GitHub Packages. O projeto consumidor precisa do
          token configurado, do Tailwind CSS e das classes do PrimeReact.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-zinc-900">Uso</h2>
        <CodeBlock code={uso} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-zinc-900">Categorias</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CATEGORIES.map((categoria) => {
            const itens = registry.filter((doc) => doc.category === categoria);
            const primeiro = itens[0];
            if (!primeiro) {
              return null;
            }
            return (
              <Link
                key={categoria}
                to={`/components/${primeiro.slug}`}
                className="group rounded-xl border border-zinc-200 p-5 hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-zinc-900">{categoria}</p>
                  <span className="text-xs text-zinc-500">{itens.length} comp.</span>
                </div>
                <p className="mt-2 flex items-center gap-1 text-sm text-blue-700">
                  Ver componentes
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
