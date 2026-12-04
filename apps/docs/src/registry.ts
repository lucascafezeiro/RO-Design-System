import type { ComponentType } from "react";
import {
  DemoAreaEnvioArquivo,
  DemoAutoComplete,
  DemoButton,
  DemoCalendar,
  DemoCheckbox,
  DemoCheckboxGroup,
  DemoDataTable,
  DemoDialog,
  DemoDialogEtapas,
  DemoDivider,
  DemoDropdown,
  DemoEstadoAviso,
  DemoInputText,
  DemoKpiCard,
  DemoRadioGroup,
  DemoSideMenu,
  DemoSortableList,
  DemoStatusBadge,
  DemoStepper,
  DemoTabelaErros,
  DemoTabs,
  DemoTag,
  DemoTextarea,
} from "./demos";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface ExampleDoc {
  id: string;
  title: string;
  description?: string;
  code: string;
  Component: ComponentType;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  importCode: string;
  props: PropDoc[];
  examples: ExampleDoc[];
}

export const CATEGORIES = [
  "Formulários",
  "Feedback e estado",
  "Navegação e estrutura",
  "Dados",
  "Diálogos e fluxo",
  "Listas",
];

const importar = (nomes: string) =>
  `import { ${nomes} } from "@lucascafezeiro/ro-design-system";`;

export const registry: ComponentDoc[] = [
  /* ------------------------------ Formulários ----------------------------- */
  {
    slug: "cl-button",
    name: "ClButton",
    category: "Formulários",
    summary: "Botão com defaults do projeto.",
    description:
      "Wrapper de Button do PrimeReact. Define type=\"button\" para evitar submit acidental em formulários. Aceita as severidades e variantes do PrimeReact (outlined, text, secondary, danger...).",
    importCode: importar("ClButton"),
    props: [
      { name: "label", type: "string", description: "Texto do botão." },
      { name: "severity", type: "string", default: "primary", description: "Cor semântica do botão." },
      { name: "outlined", type: "boolean", default: "false", description: "Usa a variante de contorno." },
      { name: "text", type: "boolean", default: "false", description: "Usa a variante de texto." },
      { name: "type", type: "'button' | 'submit'", default: "'button'", description: "Tipo do botão." },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilita o botão." },
    ],
    examples: [
      {
        id: "variantes",
        title: "Variantes",
        description: "Primário, secundário, contorno, texto, perigo e desabilitado.",
        code: `<ClButton label="Primário" icon="pi pi-check" />
<ClButton label="Secundário" severity="secondary" />
<ClButton label="Contorno" outlined />
<ClButton label="Texto" text />
<ClButton label="Perigo" severity="danger" />`,
        Component: DemoButton,
      },
    ],
  },
  {
    slug: "cl-input-text",
    name: "ClInputText",
    category: "Formulários",
    summary: "Campo de texto simples.",
    description:
      "Wrapper de InputText do PrimeReact com w-full por padrão. Use sempre com um label associado via htmlFor/id.",
    importCode: importar("ClInputText"),
    props: [
      { name: "value", type: "string", description: "Valor controlado do campo." },
      { name: "onChange", type: "(event) => void", description: "Recebe a mudança de texto." },
      { name: "placeholder", type: "string", description: "Texto de apoio quando vazio." },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilita o campo." },
    ],
    examples: [
      {
        id: "controlado",
        title: "Campo controlado",
        code: `const [valor, setValor] = useState("");

<label htmlFor="nome">Nome completo</label>
<ClInputText
  id="nome"
  value={valor}
  onChange={(evento) => setValor(evento.target.value)}
  placeholder="Digite o nome"
/>`,
        Component: DemoInputText,
      },
    ],
  },
  {
    slug: "cl-textarea",
    name: "ClTextarea",
    category: "Formulários",
    summary: "Área de texto com auto-resize.",
    description:
      "Wrapper de InputTextarea do PrimeReact. Auto-resize ligado por padrão e largura total.",
    importCode: importar("ClTextarea"),
    props: [
      { name: "value", type: "string", description: "Valor controlado." },
      { name: "onChange", type: "(event) => void", description: "Recebe a mudança de texto." },
      { name: "autoResize", type: "boolean", default: "true", description: "Ajusta a altura ao conteúdo." },
      { name: "rows", type: "number", description: "Altura inicial em linhas." },
    ],
    examples: [
      {
        id: "basico",
        title: "Observações",
        code: `<label htmlFor="obs">Observações</label>
<ClTextarea
  id="obs"
  rows={3}
  value={texto}
  onChange={(evento) => setTexto(evento.target.value)}
/>`,
        Component: DemoTextarea,
      },
    ],
  },
  {
    slug: "cl-dropdown",
    name: "ClDropdown",
    category: "Formulários",
    summary: "Seleção única em lista.",
    description:
      "Wrapper de Dropdown do PrimeReact com w-full. Use options no formato { label, value }.",
    importCode: importar("ClDropdown"),
    props: [
      { name: "options", type: "{ label, value }[]", description: "Opções disponíveis." },
      { name: "value", type: "T | null", description: "Valor selecionado." },
      { name: "onChange", type: "(event) => void", description: "Recebe event.value." },
      { name: "placeholder", type: "string", description: "Texto quando nada está selecionado." },
      { name: "inputId", type: "string", description: "Id do input para o label." },
    ],
    examples: [
      {
        id: "prioridade",
        title: "Prioridade",
        code: `const opcoes = [
  { label: "Baixa", value: "baixa" },
  { label: "Média", value: "media" },
  { label: "Alta", value: "alta" },
];

<ClDropdown
  inputId="prioridade"
  value={valor}
  options={opcoes}
  onChange={(evento) => setValor(evento.value)}
  placeholder="Selecione a prioridade"
/>`,
        Component: DemoDropdown,
      },
    ],
  },
  {
    slug: "cl-auto-complete",
    name: "ClAutoComplete",
    category: "Formulários",
    summary: "Campo com sugestões assíncronas.",
    description:
      "Wrapper de AutoComplete do PrimeReact. Defaults: delay=300, minLength=2, forceSelection=false e dropdown=false — o usuário pode manter texto fora da lista.",
    importCode: importar("ClAutoComplete"),
    props: [
      { name: "value", type: "string", description: "Texto controlado." },
      { name: "suggestions", type: "T[]", description: "Sugestões exibidas." },
      { name: "completeMethod", type: "(event) => void", description: "Busca; recebe event.query." },
      { name: "onChange", type: "(event) => void", description: "Recebe event.value." },
      { name: "delay", type: "number", default: "300", description: "Debounce da busca (ms)." },
      { name: "minLength", type: "number", default: "2", description: "Caracteres mínimos para buscar." },
    ],
    examples: [
      {
        id: "exames",
        title: "Busca de exames",
        code: `const itens = ["Audiometria", "Espirometria", "Hemograma"];

<ClAutoComplete
  value={valor}
  suggestions={sugestoes}
  completeMethod={({ query }) =>
    setSugestoes(itens.filter((i) => i.toLowerCase().includes(query.toLowerCase())))
  }
  onChange={(evento) => setValor(evento.value)}
  placeholder="Busque um exame"
/>`,
        Component: DemoAutoComplete,
      },
    ],
  },
  {
    slug: "cl-calendar",
    name: "ClCalendar",
    category: "Formulários",
    summary: "Seleção de data com locale pt-BR.",
    description:
      "Wrapper de Calendar do PrimeReact. dateFormat=\"dd/mm/yy\", showIcon e locale pt-BR registrados globalmente.",
    importCode: importar("ClCalendar"),
    props: [
      { name: "value", type: "Date | null", description: "Data selecionada." },
      { name: "onChange", type: "(event) => void", description: "Recebe event.value." },
      { name: "dateFormat", type: "string", default: "'dd/mm/yy'", description: "Formato exibido." },
      { name: "showIcon", type: "boolean", default: "true", description: "Exibe o ícone do calendário." },
    ],
    examples: [
      {
        id: "data",
        title: "Data",
        code: `const [data, setData] = useState<Date | null>(null);

<ClCalendar
  value={data}
  onChange={(evento) => setData(evento.value)}
/>`,
        Component: DemoCalendar,
      },
    ],
  },
  {
    slug: "cl-checkbox",
    name: "ClCheckbox",
    category: "Formulários",
    summary: "Checkbox único com rótulo e descrição.",
    description:
      "Checkbox nativo acessível, operável por teclado. Use para ligar/desligar uma opção; para listas, use ClCheckboxGroup.",
    importCode: importar("ClCheckbox"),
    props: [
      { name: "label", type: "string", description: "Rótulo associado ao input." },
      { name: "descricao", type: "string", description: "Texto auxiliar abaixo do rótulo." },
      { name: "checked", type: "boolean", description: "Estado controlado." },
      { name: "onChange", type: "ChangeEventHandler", description: "Recebe a mudança do input." },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilita o checkbox." },
    ],
    examples: [
      {
        id: "basico",
        title: "Opção condicional",
        code: `<ClCheckbox
  label="Exame condicionado à idade ou sexo"
  descricao="Define condições de elegibilidade do exame"
  checked={marcado}
  onChange={(evento) => setMarcado(evento.target.checked)}
/>`,
        Component: DemoCheckbox,
      },
    ],
  },
  {
    slug: "cl-checkbox-group",
    name: "ClCheckboxGroup",
    category: "Formulários",
    summary: "Grupo de múltipla escolha.",
    description:
      "Grupo de checkboxes com legenda. Valor e retorno são listas de strings.",
    importCode: importar("ClCheckboxGroup"),
    props: [
      { name: "label", type: "string", description: "Legenda do grupo." },
      { name: "options", type: "{ label, value }[]", description: "Opções disponíveis." },
      { name: "value", type: "string[]", description: "Valores marcados." },
      { name: "onChange", type: "(value: string[]) => void", description: "Recebe a lista marcada." },
      { name: "orientacao", type: "'vertical' | 'horizontal'", default: "'vertical'", description: "Disposição das opções." },
    ],
    examples: [
      {
        id: "exames",
        title: "Exames do PCMSO",
        code: `<ClCheckboxGroup
  label="Exames do PCMSO"
  options={opcoes}
  value={selecionados}
  onChange={setSelecionados}
/>`,
        Component: DemoCheckboxGroup,
      },
    ],
  },
  {
    slug: "cl-radio-group",
    name: "ClRadioGroup",
    category: "Formulários",
    summary: "Escolha única com legenda.",
    description:
      "Grupo de rádios nativo, operável por teclado. Valor e retorno são um único string ou null.",
    importCode: importar("ClRadioGroup"),
    props: [
      { name: "label", type: "string", description: "Legenda do grupo." },
      { name: "options", type: "{ label, value }[]", description: "Opções disponíveis." },
      { name: "value", type: "string | null", description: "Valor marcado." },
      { name: "onChange", type: "(value: string) => void", description: "Recebe o valor escolhido." },
      { name: "orientacao", type: "'vertical' | 'horizontal'", default: "'vertical'", description: "Disposição das opções." },
    ],
    examples: [
      {
        id: "turno",
        title: "Turno",
        code: `<ClRadioGroup
  label="Turno"
  options={opcoes}
  value={turno}
  onChange={setTurno}
  orientacao="horizontal"
/>`,
        Component: DemoRadioGroup,
      },
    ],
  },
  {
    slug: "cl-area-envio-arquivo",
    name: "ClAreaEnvioArquivo",
    category: "Formulários",
    summary: "Seleção de arquivo com ajuda e erro.",
    description:
      "Área para escolher um arquivo, com nome, tamanho, remoção e mensagem de erro. Não valida tipo nem tamanho — a validação é do chamador.",
    importCode: importar("ClAreaEnvioArquivo"),
    props: [
      { name: "id", type: "string", description: "Id do input de arquivo." },
      { name: "rotulo", type: "string", description: "Rótulo visível." },
      { name: "ajuda", type: "string", description: "Texto de ajuda sempre visível." },
      { name: "accept", type: "string", description: "Valor do atributo accept." },
      { name: "arquivo", type: "File | null", description: "Arquivo escolhido." },
      { name: "onSelecionar", type: "(arquivo: File | null) => void", description: "Recebe o arquivo ou null." },
      { name: "erro", type: "string | null", description: "Mensagem de erro." },
    ],
    examples: [
      {
        id: "importacao",
        title: "Importação de planilha",
        code: `<ClAreaEnvioArquivo
  id="importacao"
  rotulo="Planilha de importação"
  ajuda="Aceita arquivos .xlsx até 2 MB."
  accept=".xlsx,.xls"
  arquivo={arquivo}
  onSelecionar={selecionar}
  erro={erro}
/>`,
        Component: DemoAreaEnvioArquivo,
      },
    ],
  },

  /* --------------------------- Feedback e estado -------------------------- */
  {
    slug: "cl-tag",
    name: "ClTag",
    category: "Feedback e estado",
    summary: "Selo de categoria ou status.",
    description:
      "Wrapper de Tag do PrimeReact com tipagem centralizada das severidades.",
    importCode: importar("ClTag"),
    props: [
      { name: "value", type: "string", description: "Texto do selo." },
      { name: "severity", type: "'success' | 'info' | 'warning' | 'danger' | 'secondary'", description: "Cor semântica." },
    ],
    examples: [
      {
        id: "severidades",
        title: "Severidades",
        code: `<ClTag value="Sucesso" severity="success" />
<ClTag value="Alerta" severity="warning" />
<ClTag value="Perigo" severity="danger" />`,
        Component: DemoTag,
      },
    ],
  },
  {
    slug: "status-badge",
    name: "StatusBadge",
    category: "Feedback e estado",
    summary: "Status com rótulo e cor a partir de um mapa.",
    description:
      "Selo de status configurável. Por padrão cobre ocorrências e ações, mas aceita labels/severities para mapear o seu domínio.",
    importCode: importar("StatusBadge"),
    props: [
      { name: "status", type: "string", description: "Chave do status." },
      { name: "variant", type: "'ocorrencia' | 'acao'", default: "'ocorrencia'", description: "Conjunto de rótulos/cores padrão." },
      { name: "labels", type: "Record<string, string>", description: "Rótulos customizados." },
      { name: "severities", type: "Record<string, severity>", description: "Severidades customizadas." },
    ],
    examples: [
      {
        id: "padrao",
        title: "Ocorrências e ações",
        code: `<StatusBadge status="nova_ocorrencia" />
<StatusBadge status="concluida" variant="acao" />

// Personalizado:
<StatusBadge
  status="aprovado"
  labels={{ aprovado: "Aprovado" }}
  severities={{ aprovado: "success" }}
/>`,
        Component: DemoStatusBadge,
      },
    ],
  },
  {
    slug: "cl-estado-aviso",
    name: "ClEstadoAviso",
    category: "Feedback e estado",
    summary: "Estado vazio, erro ou acesso restrito.",
    description:
      "Painel centralizado para quando a área não tem dados. Erro usa role=\"alert\"; os demais usam role=\"status\".",
    importCode: importar("ClEstadoAviso"),
    props: [
      { name: "tipo", type: "'vazio' | 'erro' | 'sem-permissao'", default: "'vazio'", description: "Define ícone e cor." },
      { name: "titulo", type: "string", description: "Texto principal." },
      { name: "descricao", type: "string", description: "Texto de apoio." },
      { name: "acao", type: "ReactNode", description: "Botão ou link de ação." },
    ],
    examples: [
      {
        id: "tipos",
        title: "Os três tipos",
        code: `<ClEstadoAviso tipo="vazio" titulo="Nenhum registro" />
<ClEstadoAviso tipo="erro" titulo="Falha ao carregar" />
<ClEstadoAviso tipo="sem-permissao" titulo="Acesso restrito" />`,
        Component: DemoEstadoAviso,
      },
    ],
  },
  {
    slug: "cl-tabela-erros",
    name: "ClTabelaErros",
    category: "Feedback e estado",
    summary: "Tabela de erros de validação.",
    description:
      "Tabela paginada com Linha, Campo e Mensagem. Não renderiza nada quando a lista está vazia.",
    importCode: importar("ClTabelaErros"),
    props: [
      { name: "itens", type: "{ linha?, campo?, mensagem }[]", description: "Erros a exibir." },
      { name: "titulo", type: "string", description: "Título acima da tabela." },
      { name: "linhasPorPagina", type: "number", default: "10", description: "Itens por página." },
    ],
    examples: [
      {
        id: "erros",
        title: "Erros de planilha",
        code: `<ClTabelaErros
  titulo="3 erros encontrados"
  itens={[
    { linha: 2, campo: "CPF", mensagem: "CPF inválido." },
    { linha: 5, campo: "Data", mensagem: "Data fora do período." },
  ]}
/>`,
        Component: DemoTabelaErros,
      },
    ],
  },
  {
    slug: "kpi-card",
    name: "KpiCard",
    category: "Feedback e estado",
    summary: "Indicador numérico com ícone.",
    description:
      "Card de indicador com rótulo, valor, ícone e cor. Renderiza button quando recebe onClick; senão, div.",
    importCode: importar("KpiCard"),
    props: [
      { name: "label", type: "string", description: "Rótulo do indicador." },
      { name: "value", type: "number | string", description: "Valor exibido." },
      { name: "icon", type: "ReactNode", description: "Ícone à esquerda." },
      { name: "color", type: "'blue' | 'yellow' | 'green' | 'red'", default: "'blue'", description: "Cor do card." },
      { name: "onClick", type: "() => void", description: "Torna o card clicável." },
    ],
    examples: [
      {
        id: "painel",
        title: "Painel de indicadores",
        code: `<KpiCard label="Colaboradores ativos" value={128} icon={<Users />} color="blue" />
<KpiCard label="Exames pendentes" value={17} icon={<Clock />} color="yellow" />`,
        Component: DemoKpiCard,
      },
    ],
  },

  /* ------------------------- Navegação e estrutura ------------------------ */
  {
    slug: "cl-tabs",
    name: "ClTabs",
    category: "Navegação e estrutura",
    summary: "Abas horizontais acessíveis.",
    description:
      "Abas com navegação por teclado (setas, Home, End). Mantém o conteúdo no chamador.",
    importCode: importar("ClTabs"),
    props: [
      { name: "items", type: "{ id, label }[]", description: "Abas na ordem." },
      { name: "value", type: "string", description: "Id da aba ativa." },
      { name: "onChange", type: "(value: string) => void", description: "Recebe a aba selecionada." },
      { name: "ariaLabel", type: "string", description: "Nome acessível da lista de abas." },
    ],
    examples: [
      {
        id: "abas",
        title: "Abas",
        code: `<ClTabs
  items={[
    { id: "dados", label: "Dados" },
    { id: "exames", label: "Exames" },
  ]}
  value={aba}
  onChange={setAba}
  ariaLabel="Seções do colaborador"
/>`,
        Component: DemoTabs,
      },
    ],
  },
  {
    slug: "cl-side-menu",
    name: "ClSideMenu",
    category: "Navegação e estrutura",
    summary: "Menu de seções lateral.",
    description:
      "Menu de subseções que fica na coluna esquerda em md+ e vira faixa horizontal rolável no mobile. Alvos com 40px de altura.",
    importCode: importar("ClSideMenu"),
    props: [
      { name: "items", type: "{ id, label, icon? }[]", description: "Seções do menu." },
      { name: "value", type: "string", description: "Id da seção ativa." },
      { name: "onChange", type: "(value: string) => void", description: "Recebe a seção selecionada." },
      { name: "ariaLabel", type: "string", description: "Nome acessível da navegação." },
    ],
    examples: [
      {
        id: "secoes",
        title: "Seções",
        code: `<div className="flex flex-col gap-4 md:flex-row">
  <ClSideMenu
    items={[
      { id: "geral", label: "Geral" },
      { id: "exames", label: "Exames" },
    ]}
    value={secao}
    onChange={setSecao}
    ariaLabel="Seções"
  />
  <div className="min-w-0 flex-1">{conteudo}</div>
</div>`,
        Component: DemoSideMenu,
      },
    ],
  },
  {
    slug: "cl-stepper",
    name: "ClStepper",
    category: "Navegação e estrutura",
    summary: "Indicador de etapas.",
    description:
      "Stepper horizontal com estados completed, current e upcoming. Cada etapa é um botão navegável.",
    importCode: importar("ClStepper"),
    props: [
      { name: "items", type: "{ id, label, status }[]", description: "Etapas na ordem." },
      { name: "activeId", type: "number | string", description: "Etapa ativa." },
      { name: "onChange", type: "(id) => void", description: "Recebe a etapa selecionada." },
      { name: "panelId", type: "string", description: "Id do painel controlado." },
    ],
    examples: [
      {
        id: "etapas",
        title: "Etapas",
        code: `<ClStepper
  items={[
    { id: 1, label: "Identificação", status: "completed" },
    { id: 2, label: "Exames", status: "current" },
    { id: 3, label: "Revisão", status: "upcoming" },
  ]}
  activeId={etapa}
  onChange={(id) => setEtapa(Number(id))}
  panelId="painel"
/>`,
        Component: DemoStepper,
      },
    ],
  },
  {
    slug: "cl-divider",
    name: "ClDivider",
    category: "Navegação e estrutura",
    summary: "Divisor de conteúdo.",
    description: "Wrapper de Divider do PrimeReact com margem vertical padrão.",
    importCode: importar("ClDivider"),
    props: [
      { name: "layout", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Orientação do divisor." },
      { name: "type", type: "'solid' | 'dashed' | 'dotted'", default: "'solid'", description: "Estilo da linha." },
    ],
    examples: [
      {
        id: "basico",
        title: "Divisor",
        code: `<p>Conteúdo acima</p>
<ClDivider />
<p>Conteúdo abaixo</p>`,
        Component: DemoDivider,
      },
    ],
  },

  /* --------------------------------- Dados -------------------------------- */
  {
    slug: "cl-data-table",
    name: "ClDataTable",
    category: "Dados",
    summary: "Tabela de dados paginada.",
    description:
      "Wrapper de DataTable + Column do PrimeReact. Striped, hover, scrollable e paginação automática acima de 20 linhas.",
    importCode: importar("ClDataTable, ClColumn"),
    props: [
      { name: "value", type: "T[]", description: "Linhas da tabela." },
      { name: "paginator", type: "boolean", default: "value.length > 20", description: "Liga/desliga a paginação." },
      { name: "rows", type: "number", default: "20", description: "Linhas por página." },
      { name: "loading", type: "boolean", description: "Mostra o estado de carregamento." },
      { name: "emptyMessage", type: "string", default: "'Nenhum registro encontrado.'", description: "Texto quando não há linhas." },
    ],
    examples: [
      {
        id: "basico",
        title: "Tabela simples",
        code: `<ClDataTable value={linhas} dataKey="id">
  <ClColumn field="nome" header="Nome" />
  <ClColumn field="cargo" header="Cargo" />
  <ClColumn field="situacao" header="Situação" />
</ClDataTable>`,
        Component: DemoDataTable,
      },
    ],
  },

  /* ---------------------------- Diálogos e fluxo -------------------------- */
  {
    slug: "cl-dialog",
    name: "ClDialog",
    category: "Diálogos e fluxo",
    summary: "Diálogo modal com confirmação de descarte.",
    description:
      "Wrapper de Dialog do PrimeReact. Defaults: draggable=false, resizable=false, modal=true. Pede confirmação ao fechar com alterações não salvas.",
    importCode: importar("ClDialog"),
    props: [
      { name: "visible", type: "boolean", description: "Controla a exibição." },
      { name: "onHide", type: "() => void", description: "Chamado ao fechar (após confirmação)." },
      { name: "header", type: "ReactNode", description: "Título do diálogo." },
      { name: "footer", type: "ReactNode | (fechar) => ReactNode", description: "Rodapé." },
      { name: "confirmarDescarte", type: "boolean", default: "true", description: "Confirma antes de descartar." },
      { name: "alteracoesPendentes", type: "boolean", description: "Força o estado de alterações." },
    ],
    examples: [
      {
        id: "basico",
        title: "Diálogo com rodapé",
        code: `<ClDialog
  header="Editar colaborador"
  visible={aberto}
  onHide={() => setAberto(false)}
  footer={(solicitarFechamento) => (
    <div className="flex justify-end gap-2">
      <ClButton label="Cancelar" outlined onClick={solicitarFechamento} />
      <ClButton label="Salvar" onClick={() => setAberto(false)} />
    </div>
  )}
>
  <ClInputText value={nome} onChange={...} />
</ClDialog>`,
        Component: DemoDialog,
      },
    ],
  },
  {
    slug: "cl-dialog-etapas",
    name: "ClDialogEtapas",
    category: "Diálogos e fluxo",
    summary: "Diálogo com indicador de etapas.",
    description:
      "Diálogo com lista de etapas no desktop e \"Etapa N de M\" no mobile. Com bloqueado, não fecha por X, Esc ou máscara.",
    importCode: importar("ClDialogEtapas"),
    props: [
      { name: "header", type: "string", description: "Título do diálogo." },
      { name: "visible", type: "boolean", description: "Controla a exibição." },
      { name: "etapas", type: "{ id, rotulo }[]", description: "Etapas na ordem." },
      { name: "etapaAtual", type: "string", description: "Id da etapa atual." },
      { name: "bloqueado", type: "boolean", default: "false", description: "Impede fechar durante processamento." },
    ],
    examples: [
      {
        id: "importacao",
        title: "Importação em etapas",
        code: `<ClDialogEtapas
  header="Importar absenteísmo"
  visible={aberto}
  onHide={() => setAberto(false)}
  etapas={[
    { id: "dados", rotulo: "Dados" },
    { id: "revisao", rotulo: "Revisão" },
  ]}
  etapaAtual={etapa}
  footer={<ClButton label="Avançar" onClick={() => setEtapa("revisao")} />}
>
  Conteúdo da etapa
</ClDialogEtapas>`,
        Component: DemoDialogEtapas,
      },
    ],
  },

  /* --------------------------------- Listas ------------------------------- */
  {
    slug: "cl-sortable-list",
    name: "ClSortableList",
    category: "Listas",
    summary: "Lista reordenável por arrastar ou botões.",
    description:
      "Lista reordenável. Arrastar é complemento; os botões \"Mover para cima/baixo\" são o caminho de teclado e toque.",
    importCode: importar("ClSortableList"),
    props: [
      { name: "items", type: "T[]", description: "Itens na ordem atual." },
      { name: "getKey", type: "(item, indice) => string", description: "Chave estável de cada item." },
      { name: "renderItem", type: "(item, indice) => ReactNode", description: "Conteúdo de cada linha." },
      { name: "onChange", type: "(items: T[]) => void", description: "Recebe a nova ordem." },
      { name: "ariaLabel", type: "string", description: "Nome acessível da lista." },
    ],
    examples: [
      {
        id: "campos",
        title: "Ordem dos campos",
        code: `<ClSortableList
  items={campos}
  getKey={(campo) => campo.id}
  renderItem={(campo) => campo.rotulo}
  onChange={setCampos}
  ariaLabel="Ordem dos campos"
/>`,
        Component: DemoSortableList,
      },
    ],
  },
];
