#!/usr/bin/env bash
#
# Monta o diretório `site/` com a documentação versionada:
#   site/latest/        -> build atual
#   site/v<versao>/     -> build atual (imutável por release)
#   site/<versões antigas> -> preservadas da branch gh-pages
#   site/versions.json  -> lista de versões para o dropdown
#   site/index.html     -> redireciona para latest
#
# Uso: bash scripts/assemble-docs.sh <versao>
set -euo pipefail

VERSAO="${1:?Informe a versao (sem 'v'). Ex.: 1.2.0}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/apps/docs/dist"
SITE="$ROOT/site"

if [ ! -d "$DIST" ]; then
  echo "ERRO: build da documentação não encontrado em $DIST" >&2
  exit 1
fi

rm -rf "$SITE"
mkdir -p "$SITE"

# Preserva versões anteriores publicadas na branch gh-pages (se existir).
if git ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
  git fetch --depth=1 origin gh-pages
  git archive FETCH_HEAD | tar -x -C "$SITE"
  rm -rf "$SITE/latest" "$SITE/v$VERSAO" "$SITE/versions.json" "$SITE/index.html"
fi

mkdir -p "$SITE/latest" "$SITE/v$VERSAO"
cp -R "$DIST"/. "$SITE/latest"/
cp -R "$DIST"/. "$SITE/v$VERSAO"/

node "$ROOT/scripts/generate-versions.mjs" "$SITE"

cat > "$SITE/index.html" <<'HTML'
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>RO Design System</title>
    <meta http-equiv="refresh" content="0; url=./latest/" />
    <link rel="canonical" href="./latest/" />
  </head>
  <body>
    <p>Redirecionando para a documentação: <a href="./latest/">latest</a>.</p>
  </body>
</html>
HTML

echo "Site montado em $SITE (latest + v$VERSAO)."
