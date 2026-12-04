# RO Design System

Monorepo com a biblioteca de componentes **RO Design System** e o **site de
documentação** (estilo PrimeReact: menu lateral, seletor de versão no topo e
exemplos funcionando).

- **Biblioteca**: `@lucascafezeiro/ro-design-system` — componentes React +
  PrimeReact com a identidade RO (base: `ui-v2`).
- **Documentação**: app Vite + React Router, com uma página por componente,
  exemplos ao vivo, código copiável e tabela de props.

## Estrutura

```
RO-Design-System/
├── packages/design-system/        # biblioteca publicável
│   ├── src/index.ts               # barrel público (+ import do CSS)
│   ├── src/components/ui-v2/      # componentes, ui-v2.css e README do catálogo
│   ├── src/lib/utils.ts           # cn (clsx + tailwind-merge)
│   └── vite.config.ts             # build em modo library (ES + CJS + .d.ts)
├── apps/docs/                     # site de documentação (não publicado no npm)
│   ├── src/registry.ts            # metadados, props e exemplos por componente
│   ├── src/demos.tsx              # demos funcionando (uma por componente)
│   ├── src/components/            # TopBar, Sidebar, VersionSelect, CodeBlock...
│   └── src/pages/                 # Home e ComponentPage
├── scripts/                       # montagem do site versionado (CI)
├── .github/workflows/release.yml  # release + publicação + deploy da doc
└── .releaserc.json                # semantic-release
```

## Requisitos

- Node.js 20+ (o CI usa Node 20)
- npm 9+ (workspaces)

## Desenvolvimento

```bash
npm install       # instala todas as workspaces
npm run dev       # sobe o site de documentação em http://localhost:5174
npm run build     # build da biblioteca + build do site
npm run typecheck # typecheck de biblioteca e site
```

O site consome a biblioteca **direto do código-fonte** (alias do Vite para
`packages/design-system/src`), então hot reload funciona sem rebuildar a lib.

## Publicação e versionamento

O release é automático via GitHub Actions em push para `main`:

1. `npm install`
2. `npm run build:lib` (typecheck + build)
3. **semantic-release**: calcula a próxima versão a partir dos commits
   (Conventional Commits), atualiza `package.json`/`CHANGELOG.md`, cria a tag e
   a Release, e publica no **GitHub Packages**.
4. `npm run build:docs` e montagem do site versionado (`latest` + `vX.Y.Z`).
5. Deploy do site na branch `gh-pages` (GitHub Pages).

Use mensagens de commit no padrão **Conventional Commits**:

| Prefixo | Efeito na versão |
|---|---|
| `fix:` | patch |
| `feat:` | minor |
| `feat!:` / `BREAKING CHANGE:` | major |
| `docs:` / `chore:` / `refactor:` | sem release |

### Documentação versionada

- Cada release gera `docs/<versao>/` imutável e atualiza `docs/latest/`.
- O `versions.json` na raiz lista as versões e alimenta o dropdown do topo.
- Versões antigas são preservadas a partir da branch `gh-pages`.

O site usa `HashRouter` + `base: "./"`, então o **mesmo build** funciona tanto em
`/latest/` quanto em `/v1.2.0/`, sem precisar buildar por versão.

### Habilitar o GitHub Pages

O deploy publica na branch `gh-pages`. Para o site ficar acessível:

1. Repositório → **Settings → Pages**.
2. Em **Source**, selecione **Deploy from a branch** → branch `gh-pages`, pasta
   `/ (root)`.
3. URL: `https://<usuario>.github.io/RO-Design-System/` (redireciona para
   `latest/`).

> Observação: este repositório é **privado**. No plano gratuito do GitHub, o
> Pages para repositórios privados não é servido publicamente — é preciso
> GitHub Pro/Team/Enterprise, ou tornar o repositório público, ou apontar o
> `gh-pages` para outra hospedagem. O workflow continuará publicando a branch
> normalmente.

## Consumindo a biblioteca

```bash
# registry do GitHub Packages
npm config set @lucascafezeiro:registry https://npm.pkg.github.com
# token com read:packages
npm config set //npm.pkg.github.com/:_authToken $GITHUB_TOKEN
# instala
npm install @lucascafezeiro/ro-design-system
```

```tsx
import { ClButton, ClDataTable, ClColumn } from "@lucascafezeiro/ro-design-system";
import "@lucascafezeiro/ro-design-system/style.css";
```

O consumidor precisa do **Tailwind CSS** e do tema do **PrimeReact**
(`primereact/resources/themes/...` + `primeicons/primeicons.css`).

## Componentes

O catálogo detalhado (props, variantes e exemplos) fica em
[`packages/design-system/src/components/ui-v2/README.md`](packages/design-system/src/components/ui-v2/README.md)
e no site de documentação.

- **Formulários**: ClButton, ClInputText, ClTextarea, ClDropdown, ClAutoComplete,
  ClCalendar, ClCheckbox, ClCheckboxGroup, ClRadioGroup, ClAreaEnvioArquivo
- **Feedback e estado**: ClTag, StatusBadge, ClEstadoAviso, ClTabelaErros, KpiCard
- **Navegação e estrutura**: ClTabs, ClSideMenu, ClStepper, ClDivider
- **Dados**: ClDataTable / ClColumn
- **Diálogos e fluxo**: ClDialog, ClDialogEtapas
- **Listas**: ClSortableList

## Adicionando um componente ao site

1. Exporte o componente em `packages/design-system/src/components/ui-v2/index.ts`.
2. Crie o demo em `apps/docs/src/demos.tsx`.
3. Adicione a entrada em `apps/docs/src/registry.ts` (metadados, props, exemplos).
4. `npm run dev` e valide em 375px, 768px e 1280px.
