// Lê as pastas de versão do site (vX.Y.Z) e gera site/versions.json com
// "latest" na frente e as versões em ordem decrescente.
//
// Uso: node scripts/generate-versions.mjs <diretorio-do-site>
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const siteDir = process.argv[2];
if (!siteDir) {
  console.error("Informe o diretório do site.");
  process.exit(1);
}

const pastas = readdirSync(siteDir, { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory() && /^v\d+\.\d+\.\d+$/.test(entrada.name))
  .map((entrada) => entrada.name)
  .sort(compararDesc);

const lista = ["latest", ...pastas];
writeFileSync(join(siteDir, "versions.json"), JSON.stringify(lista, null, 2) + "\n");
console.log("versions.json ->", lista.join(", "));

function compararDesc(a, b) {
  const pa = a.slice(1).split(".").map(Number);
  const pb = b.slice(1).split(".").map(Number);
  for (let i = 0; i < 3; i += 1) {
    const diferenca = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diferenca !== 0) {
      return diferenca;
    }
  }
  return 0;
}
