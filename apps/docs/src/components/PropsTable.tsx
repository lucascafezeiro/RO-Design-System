import type { PropDoc } from "../registry";

/** Tabela de props de um componente. */
export function PropsTable({ props }: { props: PropDoc[] }) {
  if (props.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Prop</th>
            <th className="px-4 py-3 font-semibold">Tipo</th>
            <th className="px-4 py-3 font-semibold">Padrão</th>
            <th className="px-4 py-3 font-semibold">Descrição</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name} className="border-t border-zinc-100 align-top">
              <td className="px-4 py-3 font-mono text-xs text-blue-700">{prop.name}</td>
              <td className="px-4 py-3 font-mono text-xs text-zinc-700">{prop.type}</td>
              <td className="px-4 py-3 font-mono text-xs text-zinc-500">{prop.default ?? "—"}</td>
              <td className="px-4 py-3 text-zinc-700">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
