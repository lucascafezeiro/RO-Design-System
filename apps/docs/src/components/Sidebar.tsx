import { NavLink } from "react-router-dom";
import { CATEGORIES, registry } from "../registry";

function itemClass(ativo: boolean): string {
  return [
    "flex h-9 items-center rounded-md px-3 text-sm transition-colors",
    ativo
      ? "bg-blue-50 font-medium text-blue-800"
      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
  ].join(" ");
}

/** Conteúdo da navegação lateral agrupada por categoria. */
export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Componentes" className="space-y-6">
      <NavLink to="/" onClick={onNavigate} className={({ isActive }) => itemClass(isActive)}>
        Visão geral
      </NavLink>

      {CATEGORIES.map((categoria) => {
        const itens = registry.filter((doc) => doc.category === categoria);
        if (itens.length === 0) {
          return null;
        }
        return (
          <div key={categoria}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              {categoria}
            </p>
            <ul className="space-y-0.5">
              {itens.map((doc) => (
                <li key={doc.slug}>
                  <NavLink
                    to={`/components/${doc.slug}`}
                    onClick={onNavigate}
                    className={({ isActive }) => itemClass(isActive)}
                  >
                    {doc.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
