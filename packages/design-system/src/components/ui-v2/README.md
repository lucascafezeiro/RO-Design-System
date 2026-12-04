# ui-v2

Catálogo dos componentes do design system. Importe sempre pelo barrel: `import { ClSideMenu } from "@/components/ui-v2";`.

## ClDialog

Wrapper de `Dialog` do PrimeReact. Defaults: `draggable=false`, `resizable=false`, `modal=true`. Por padrão, ao fechar (X, Esc ou clique no overlay) com alterações não salvas, exibe uma confirmação antes de chamar `onHide`.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `visible` | `boolean` | obrigatório | Controla a exibição do diálogo |
| `onHide` | `() => void` | obrigatório | Chamado quando o diálogo deve fechar (já após a confirmação de descarte) |
| `header` | `ReactNode` | - | Título do diálogo |
| `footer` | `ReactNode \| ((solicitarFechamento) => ReactNode)` | - | Footer fixo ou função que recebe o fechamento já protegido pela confirmação |
| `confirmarDescarte` | `boolean` | `true` | Pede confirmação antes de descartar alterações |
| `alteracoesPendentes` | `boolean` | detecção automática | Força o estado "tem alterações"; sobrepõe a detecção por `input`/`change` |
| `mensagemDescarte` | `string` | texto padrão | Texto da confirmação de descarte |
| `rotuloDescartar` | `string` | `"Descartar"` | Rótulo do botão que confirma o descarte |
| `rotuloContinuarEditando` | `string` | `"Continuar editando"` | Rótulo do botão que mantém o diálogo aberto |
| `className` | `string` | - | Classes extras no diálogo |

Variantes: `severity` dos botões da confirmação é fixa (secundário para continuar, perigo para descartar).

```tsx
<ClDialog
  header="Adicionar exame previsto"
  visible={aberto}
  onHide={() => setAberto(false)}
  alteracoesPendentes={formularioPreenchido}
  footer={(solicitarFechamento) => (
    <div className="flex flex-wrap justify-end gap-2">
      <ClButton label="Cancelar" severity="secondary" outlined onClick={solicitarFechamento} />
      <ClButton type="submit" form="form-exame" label="Adicionar" icon="pi pi-check" />
    </div>
  )}
>
  <form id="form-exame" onSubmit={salvar}>…</form>
</ClDialog>
```

Estados: fechado (não renderiza), aberto sem alterações (fecha direto), aberto com alterações (abre "Descartar alterações?"). Botões do footer devem chamar `solicitarFechamento` para também passar pela confirmação; setters diretos de estado fecham sem confirmar.

## ClSideMenu

Menu de seções. Em md+ fica na coluna da esquerda; abaixo de md vira faixa horizontal rolável acima do conteúdo. Alvos com 40px de altura.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `items` | `ClSideMenuItem[]` | obrigatório | `{ id, label, icon? }` por seção |
| `value` | `string` | obrigatório | `id` da seção ativa |
| `onChange` | `(value: string) => void` | obrigatório | Chamado ao selecionar uma seção |
| `ariaLabel` | `string` | obrigatório | Nome acessível da navegação |
| `className` | `string` | - | Classes extras no `nav` |

Ícones são repassados como nó React; o componente aplica `size-4` em `svg` filhos.

```tsx
<div className="flex flex-col gap-6 md:flex-row">
  <ClSideMenu items={secoes} value={secao} onChange={setSecao} ariaLabel="Seções" />
  <div className="min-w-0 flex-1">{conteudo}</div>
</div>
```

Estados: a seção ativa usa `aria-current="true"`. Não há estado vazio ou de carregamento próprio.

## ClSortableList

Lista reordenável. Arrastar (HTML5) é complemento; os botões "Mover para cima" e "Mover para baixo" são o caminho de teclado e toque (alvo de 40px). Botões são desabilitados nas extremidades.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `items` | `T[]` | obrigatório | Itens na ordem atual |
| `getKey` | `(item, indice) => string` | obrigatório | Chave estável de cada item |
| `renderItem` | `(item, indice) => ReactNode` | obrigatório | Conteúdo de cada linha |
| `onChange` | `(items: T[]) => void` | obrigatório | Recebe a nova ordem |
| `ariaLabel` | `string` | obrigatório | Nome acessível da lista |
| `className` | `string` | - | Classes extras no `ul` |

```tsx
<ClSortableList
  items={campos}
  getKey={(campo) => campo.id}
  renderItem={(campo) => campo.rotulo}
  onChange={setCampos}
  ariaLabel="Campos do formulário"
/>
```

Estados: lista vazia renderiza `ul` sem itens. Não há estado de carregamento próprio.

## ClCheckboxGroup

Grupo de checkboxes de múltipla escolha com legenda. Usa checkbox nativo, operável por teclado.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `label` | `string` | obrigatório | Legenda do grupo |
| `options` | `{ label, value }[]` | obrigatório | Opções disponíveis |
| `value` | `string[]` | obrigatório | Valores marcados |
| `onChange` | `(value: string[]) => void` | obrigatório | Recebe a lista de valores marcados |
| `disabled` | `boolean` | `false` | Desabilita o grupo inteiro |
| `orientacao` | `"vertical" \| "horizontal"` | `"vertical"` | Disposição das opções |
| `className` | `string` | - | Classes extras no `fieldset` |

```tsx
<ClCheckboxGroup
  label="Exames"
  options={[{ label: "Audiometria", value: "audiometria" }]}
  value={selecionados}
  onChange={setSelecionados}
/>
```

Estados: sem opções renderiza só a legenda. `disabled` impede alteração.

## ClCheckbox

Checkbox único com rótulo associado e descrição opcional. Usa input nativo, operável por teclado.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `label` | `string` | obrigatório | Rótulo associado ao input |
| `descricao` | `string` | - | Texto auxiliar abaixo do rótulo |
| `checked` | `boolean` | - | Estado controlado |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | - | Recebe a mudança do input |
| `disabled` | `boolean` | `false` | Desabilita o checkbox |
| `className` | `string` | - | Classes extras no `label` |

```tsx
<ClCheckbox
  label="Exame condicionado a idade ou sexo"
  descricao="Define condições de elegibilidade do exame"
  checked={condicionado}
  onChange={(evento) => setCondicionado(evento.target.checked)}
/>
```

Estados: marcado, desmarcado e desabilitado (com opacidade reduzida). Alvo de 40px de altura.

## ClRadioGroup

Grupo de botões de rádio para escolha única, com legenda. Usa radio nativo, operável por teclado.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `label` | `string` | obrigatório | Legenda do grupo |
| `options` | `{ label, value }[]` | obrigatório | Opções disponíveis |
| `value` | `string \| null` | obrigatório | Valor marcado, ou `null` |
| `onChange` | `(value: string) => void` | obrigatório | Recebe o valor escolhido |
| `disabled` | `boolean` | `false` | Desabilita o grupo inteiro |
| `className` | `string` | - | Classes extras no `fieldset` |

```tsx
<ClRadioGroup
  label="Turno"
  options={[{ label: "Manhã", value: "manha" }]}
  value={turno}
  onChange={setTurno}
/>
```

Estados: sem opções renderiza só a legenda. `disabled` impede alteração.

## ClEstadoAviso

Painel de estado vazio, erro ou acesso restrito, com mensagem e ação opcional. Erro usa `role="alert"`; os demais usam `role="status"`.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `tipo` | `"vazio" \| "erro" \| "sem-permissao"` | `"vazio"` | Define ícone e cor |
| `titulo` | `string` | obrigatório | Texto principal |
| `descricao` | `string` | - | Texto de apoio |
| `acao` | `ReactNode` | - | Botão ou link de ação |
| `className` | `string` | - | Classes extras no `div` |

```tsx
<ClEstadoAviso
  tipo="erro"
  titulo="Não foi possível carregar"
  acao={<ClButton label="Tentar novamente" outlined onClick={recarregar} />}
/>
```

Estados: é o próprio estado. Use uma instância por área da tela.

## ClAutoComplete

Campo de texto com sugestões carregadas de forma assíncrona. Wrapper de `AutoComplete` do PrimeReact. Defaults: `delay=300`, `minLength=2`, `forceSelection=false` e `dropdown=false`, então o usuário pode manter um texto que não esteja na lista de sugestões.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `value` | `string` | - | Texto atual do campo (controlado) |
| `suggestions` | `T[]` | - | Sugestões exibidas; use `string[]` para texto puro |
| `completeMethod` | `(event) => void` | - | Busca assíncrona; recebe `{ originalEvent, query }` |
| `onChange` | `(event) => void` | - | Recebe `event.value` digitado ou selecionado |
| `onSelect` | `(event) => void` | - | Opcional, quando `suggestions` são objetos |
| `field` | `string` | - | Propriedade exibida quando as sugestões são objetos |
| `inputId` | `string` | - | `id` do input, usado pelo `label htmlFor` |
| `maxLength` | `number` | - | Limite de caracteres do texto |
| `placeholder` | `string` | - | Texto de apoio vazio |
| `disabled` | `boolean` | `false` | Desabilita o campo |
| `emptyMessage` | `string` | `"Nenhuma sugestão encontrada"` | Mensagem quando a busca não retorna itens |
| `delay` | `number` | `300` | Debounce da busca em ms |
| `minLength` | `number` | `2` | Caracteres mínimos para disparar a busca |
| `forceSelection` | `boolean` | `false` | Se `true`, descarta texto fora das sugestões |
| `dropdown` | `boolean` | `false` | Exibe o botão que abre todas as sugestões |
| `scrollHeight` | `string` | `"240px"` | Altura máxima da lista |
| `className` / `inputClassName` / `panelClassName` | `string` | - | Classes extras no container, input e painel |

```tsx
<ClAutoComplete
  inputId="exame-descricao"
  maxLength={191}
  value={descricao}
  suggestions={sugestoes}
  completeMethod={({ query }) => buscarSugestoes(query)}
  onChange={(evento) => setDescricao(typeof evento.value === "string" ? evento.value : "")}
  placeholder="Pesquise o procedimento ou digite o exame"
/>
```

Estados: carregando aparece como sugestão pendente do `completeMethod`; busca sem resultado mostra `emptyMessage`; `forceSelection=false` mantém texto livre, inclusive quando a lista está vazia; `disabled` impede edição e busca.

## ClDataTable

Wrapper de `DataTable` do PrimeReact com `scrollable`, listras e hover. Use `ClColumn` para as colunas. Paginação é padrão: quando `value` tem mais de 20 linhas, o paginador aparece com 20 linhas por página; com 20 ou menos, a tabela mostra tudo.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `value` | `T[]` | - | Linhas da tabela |
| `paginator` | `boolean` | `value.length > 20` | Força ou remove o paginador |
| `rows` | `number` | `20` | Linhas por página |
| `loading` | `boolean` | - | Mostra o estado de carregamento |
| `emptyMessage` | `string` | `"Nenhum registro encontrado."` | Texto quando não há linhas |

Demais props do `DataTable` do PrimeReact (`sortField`, `sortOrder`, `onSort`, `dataKey`) são repassadas.

```tsx
<ClDataTable value={linhas} dataKey="id">
  <ClColumn field="nome" header="Nome" />
</ClDataTable>
```

Estados: `loading` mostra o indicador do PrimeReact. Sem linhas, mostra `emptyMessage`.
# ui-v2 — catálogo de componentes

Componentes de design system reutilizáveis do clidap-external. Importe sempre pelo barrel:

```ts
import { ClTabelaErros, ClAreaEnvioArquivo, ClDialogEtapas } from "@/components/ui-v2";
```

Regras: `ui-v2` não importa páginas, módulos nem tipos de domínio. Use `cn` de `@/lib/utils` para classes. Não use hex em TSX.

## ClTabelaErros

Tabela de erros com colunas Linha, Campo e Mensagem. Pagina de 10 em 10 por padrão. Não renderiza nada quando `itens` está vazio. Sobre o `ClDataTable`.

| Prop | Tipo | Obrigatória | Descrição |
| --- | --- | --- | --- |
| `itens` | `{ linha?: number; campo?: string; mensagem: string }[]` | sim | Itens exibidos em ordem; linha ou campo ausentes aparecem como "—" |
| `titulo` | `string` | não | Título acima da tabela |
| `linhasPorPagina` | `number` | não | Padrão `10` |
| `className` | `string` | não | Classes extras |

Uso: erros da validação de planilha. O botão de download da lista completa fica no chamador.

## ClAreaEnvioArquivo

Área para escolher um arquivo, com nome e tamanho do arquivo escolhido, botão de remover e texto de ajuda ou erro. Não valida tipo nem tamanho: o chamador faz a validação e passa o erro em `erro`.

| Prop | Tipo | Obrigatória | Descrição |
| --- | --- | --- | --- |
| `id` | `string` | sim | Id do input de arquivo e base dos ids de ajuda e erro |
| `rotulo` | `string` | sim | Rótulo visível acima da área |
| `ajuda` | `string` | sim | Texto de ajuda sempre visível |
| `accept` | `string` | sim | Valor do atributo `accept` do input |
| `arquivo` | `File \| null` | não | Arquivo já escolhido |
| `onSelecionar` | `(arquivo: File \| null) => void` | sim | Recebe o arquivo escolhido, ou `null` ao remover |
| `erro` | `string \| null` | não | Mensagem de erro, anunciada com `role="alert"` |
| `desabilitado` | `boolean` | não | Desabilita escolha e remoção |

## ClDialogEtapas

Diálogo com indicador de etapas. Em telas pequenas mostra "Etapa N de M". Com `bloqueado`, o diálogo não fecha por X, Esc ou clique na máscara.

| Prop | Tipo | Obrigatória | Descrição |
| --- | --- | --- | --- |
| `header` | `string` | sim | Título do diálogo |
| `visible` | `boolean` | sim | Controla a exibição |
| `onHide` | `() => void` | sim | Chamado ao fechar |
| `etapas` | `{ id: string; rotulo: string; habilitada?: boolean }[]` | sim | Etapas na ordem |
| `etapaAtual` | `string` | sim | Id da etapa atual |
| `bloqueado` | `boolean` | não | Impede fechar durante processamento |
| `footer` | `ReactNode` | não | Rodapé com botões |
| `children` | `ReactNode` | não | Conteúdo da etapa |
| `className` | `string` | não | Classes extras |

Uso: importação de absenteísmo em lote (`src/pages/ocorrencias/importacao-absenteismo`).
