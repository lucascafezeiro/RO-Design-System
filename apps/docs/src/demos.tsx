import { useState } from "react";
import {
  AlertTriangle,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  ClAreaEnvioArquivo,
  ClAutoComplete,
  ClButton,
  ClCalendar,
  ClCheckbox,
  ClCheckboxGroup,
  ClColumn,
  ClDataTable,
  ClDialog,
  ClDialogEtapas,
  ClDivider,
  ClDropdown,
  ClEstadoAviso,
  ClInputText,
  ClRadioGroup,
  ClSideMenu,
  ClSortableList,
  ClStepper,
  ClTabelaErros,
  ClTabs,
  ClTag,
  ClTextarea,
  KpiCard,
  StatusBadge,
} from "@lucascafezeiro/ro-design-system";

/* ------------------------------- Botões ------------------------------- */

export function DemoButton() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ClButton label="Primário" icon="pi pi-check" />
      <ClButton label="Secundário" severity="secondary" />
      <ClButton label="Contorno" outlined />
      <ClButton label="Texto" text />
      <ClButton label="Perigo" severity="danger" />
      <ClButton label="Desabilitado" disabled />
    </div>
  );
}

/* ------------------------------ Formulários --------------------------- */

export function DemoInputText() {
  const [valor, setValor] = useState("");
  return (
    <div className="max-w-sm space-y-1">
      <label htmlFor="demo-nome" className="text-sm font-medium text-zinc-800">
        Nome completo
      </label>
      <ClInputText
        id="demo-nome"
        value={valor}
        onChange={(evento) => setValor(evento.target.value)}
        placeholder="Digite o nome"
      />
    </div>
  );
}

export function DemoTextarea() {
  const [texto, setTexto] = useState("");
  return (
    <div className="max-w-md space-y-1">
      <label htmlFor="demo-obs" className="text-sm font-medium text-zinc-800">
        Observações
      </label>
      <ClTextarea
        id="demo-obs"
        rows={3}
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Escreva as observações"
      />
    </div>
  );
}

export function DemoDropdown() {
  const [valor, setValor] = useState<string | null>(null);
  const opcoes = [
    { label: "Baixa", value: "baixa" },
    { label: "Média", value: "media" },
    { label: "Alta", value: "alta" },
  ];
  return (
    <div className="max-w-sm">
      <ClDropdown
        inputId="demo-prioridade"
        value={valor}
        options={opcoes}
        onChange={(evento) => setValor(evento.value as string | null)}
        placeholder="Selecione a prioridade"
      />
    </div>
  );
}

export function DemoAutoComplete() {
  const itens = [
    "Audiometria",
    "Espirometria",
    "Acuidade visual",
    "Hemograma",
    "Glicemia",
    "Eletrocardiograma",
    "Avaliação clínica",
  ];
  const [valor, setValor] = useState("");
  const [sugestoes, setSugestoes] = useState<string[]>([]);

  function buscar(evento: { query: string }) {
    const termo = evento.query.trim().toLowerCase();
    setSugestoes(
      termo.length === 0
        ? []
        : itens.filter((item) => item.toLowerCase().includes(termo)),
    );
  }

  return (
    <div className="max-w-sm">
      <ClAutoComplete
        inputId="demo-exame"
        value={valor}
        suggestions={sugestoes}
        completeMethod={buscar}
        onChange={(evento) =>
          setValor(typeof evento.value === "string" ? evento.value : "")
        }
        placeholder="Busque um exame"
      />
    </div>
  );
}

export function DemoCalendar() {
  const [data, setData] = useState<Date | null>(null);
  return (
    <div className="max-w-xs">
      <ClCalendar
        inputId="demo-data"
        value={data}
        onChange={(evento) => setData((evento.value as Date | null) ?? null)}
      />
    </div>
  );
}

export function DemoCheckbox() {
  const [marcado, setMarcado] = useState(true);
  return (
    <ClCheckbox
      label="Exame condicionado à idade ou sexo"
      descricao="Define condições de elegibilidade do exame no PCMSO"
      checked={marcado}
      onChange={(evento) => setMarcado(evento.target.checked)}
    />
  );
}

export function DemoCheckboxGroup() {
  const [selecionados, setSelecionados] = useState<string[]>(["audiometria"]);
  const opcoes = [
    { label: "Audiometria", value: "audiometria" },
    { label: "Espirometria", value: "espirometria" },
    { label: "Acuidade visual", value: "acuidade" },
  ];
  return (
    <ClCheckboxGroup
      label="Exames do PCMSO"
      options={opcoes}
      value={selecionados}
      onChange={setSelecionados}
    />
  );
}

export function DemoRadioGroup() {
  const [turno, setTurno] = useState<string | null>("manha");
  const opcoes = [
    { label: "Manhã", value: "manha" },
    { label: "Tarde", value: "tarde" },
    { label: "Noite", value: "noite" },
  ];
  return (
    <ClRadioGroup
      label="Turno"
      options={opcoes}
      value={turno}
      onChange={setTurno}
      orientacao="horizontal"
    />
  );
}

export function DemoAreaEnvioArquivo() {
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  function selecionar(escolhido: File | null) {
    setArquivo(escolhido);
    if (escolhido && escolhido.size > 2 * 1024 * 1024) {
      setErro("O arquivo excede o limite de 2 MB.");
    } else {
      setErro(null);
    }
  }

  return (
    <div className="max-w-lg">
      <ClAreaEnvioArquivo
        id="demo-importacao"
        rotulo="Planilha de importação"
        ajuda="Aceita arquivos .xlsx ou .xls até 2 MB."
        accept=".xlsx,.xls"
        arquivo={arquivo}
        onSelecionar={selecionar}
        erro={erro}
      />
    </div>
  );
}

/* -------------------------- Feedback e estado ------------------------- */

export function DemoTag() {
  return (
    <div className="flex flex-wrap gap-2">
      <ClTag value="Sucesso" severity="success" />
      <ClTag value="Informação" severity="info" />
      <ClTag value="Alerta" severity="warning" />
      <ClTag value="Perigo" severity="danger" />
      <ClTag value="Neutro" severity="secondary" />
    </div>
  );
}

export function DemoStatusBadge() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="nova_ocorrencia" />
      <StatusBadge status="plano_de_acao_definido" />
      <StatusBadge status="nenhuma_acao_requerida" />
      <StatusBadge status="pendente" variant="acao" />
      <StatusBadge status="concluida" variant="acao" />
      <StatusBadge status="cancelada" variant="acao" />
    </div>
  );
}

export function DemoEstadoAviso() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <ClEstadoAviso
        tipo="vazio"
        titulo="Nenhum registro"
        descricao="Crie o primeiro registro para começar."
      />
      <ClEstadoAviso
        tipo="erro"
        titulo="Falha ao carregar"
        descricao="Não foi possível buscar os dados."
        acao={<ClButton label="Tentar novamente" outlined />}
      />
      <ClEstadoAviso
        tipo="sem-permissao"
        titulo="Acesso restrito"
        descricao="Você não tem permissão para ver esta área."
      />
    </div>
  );
}

export function DemoTabelaErros() {
  const itens = [
    { linha: 2, campo: "CPF", mensagem: "CPF inválido." },
    { linha: 5, campo: "Data", mensagem: "Data fora do período permitido." },
    { linha: 9, campo: "Nome", mensagem: "Campo obrigatório." },
  ];
  return <ClTabelaErros itens={itens} titulo="3 erros encontrados na planilha" />;
}

export function DemoKpiCard() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard label="Colaboradores ativos" value={128} icon={<Users />} color="blue" />
      <KpiCard label="Exames pendentes" value={17} icon={<Clock />} color="yellow" />
      <KpiCard label="Exames em dia" value={94} icon={<ShieldCheck />} color="green" />
      <KpiCard label="Vencidos" value={6} icon={<AlertTriangle />} color="red" />
    </div>
  );
}

/* ------------------------ Navegação e estrutura ----------------------- */

export function DemoTabs() {
  const [aba, setAba] = useState("dados");
  return (
    <div>
      <ClTabs
        items={[
          { id: "dados", label: "Dados" },
          { id: "exames", label: "Exames" },
          { id: "historico", label: "Histórico" },
        ]}
        value={aba}
        onChange={setAba}
        ariaLabel="Seções do colaborador"
      />
      <p className="p-4 text-sm text-zinc-600">
        Conteúdo da aba <strong>{aba}</strong>.
      </p>
    </div>
  );
}

export function DemoSideMenu() {
  const [secao, setSecao] = useState("geral");
  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <ClSideMenu
        items={[
          { id: "geral", label: "Geral" },
          { id: "exames", label: "Exames" },
          { id: "docs", label: "Documentos" },
        ]}
        value={secao}
        onChange={setSecao}
        ariaLabel="Seções"
      />
      <div className="min-w-0 flex-1 rounded-lg border border-zinc-200 p-4 text-sm text-zinc-700">
        Conteúdo da seção <strong>{secao}</strong>.
      </div>
    </div>
  );
}

export function DemoStepper() {
  const [etapa, setEtapa] = useState(1);
  const status = (id: number): "completed" | "current" | "upcoming" =>
    id < etapa ? "completed" : id === etapa ? "current" : "upcoming";
  const itens = [
    { id: 1, label: "Identificação", status: status(1) },
    { id: 2, label: "Exames", status: status(2) },
    { id: 3, label: "Revisão", status: status(3) },
  ];
  return (
    <ClStepper
      items={itens}
      activeId={etapa}
      onChange={(id) => setEtapa(Number(id))}
      panelId="demo-stepper"
    />
  );
}

export function DemoDivider() {
  return (
    <div className="max-w-md space-y-2 text-sm text-zinc-600">
      <p>Bloco de conteúdo acima do divisor.</p>
      <ClDivider />
      <p>Bloco de conteúdo abaixo do divisor.</p>
    </div>
  );
}

/* -------------------------------- Dados ------------------------------- */

interface LinhaDemo {
  id: number;
  nome: string;
  cargo: string;
  situacao: string;
}

export function DemoDataTable() {
  const linhas: LinhaDemo[] = [
    { id: 1, nome: "Ana Souza", cargo: "Analista", situacao: "Ativo" },
    { id: 2, nome: "Bruno Lima", cargo: "Técnico", situacao: "Ativo" },
    { id: 3, nome: "Carla Dias", cargo: "Coordenadora", situacao: "Férias" },
    { id: 4, nome: "Diego Alves", cargo: "Assistente", situacao: "Ativo" },
  ];
  return (
    <ClDataTable value={linhas} dataKey="id">
      <ClColumn field="nome" header="Nome" />
      <ClColumn field="cargo" header="Cargo" />
      <ClColumn field="situacao" header="Situação" />
    </ClDataTable>
  );
}

/* --------------------------- Diálogos e fluxo ------------------------- */

export function DemoDialog() {
  const [aberto, setAberto] = useState(false);
  const [nome, setNome] = useState("");
  return (
    <div>
      <ClButton label="Abrir diálogo" icon="pi pi-window-maximize" onClick={() => setAberto(true)} />
      <ClDialog
        header="Editar colaborador"
        visible={aberto}
        onHide={() => setAberto(false)}
        footer={(solicitarFechamento) => (
          <div className="flex flex-wrap justify-end gap-2">
            <ClButton
              label="Cancelar"
              severity="secondary"
              outlined
              onClick={solicitarFechamento}
            />
            <ClButton label="Salvar" onClick={() => setAberto(false)} />
          </div>
        )}
      >
        <div className="space-y-1">
          <label htmlFor="demo-dialog-nome" className="text-sm font-medium text-zinc-800">
            Nome
          </label>
          <ClInputText
            id="demo-dialog-nome"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            placeholder="Nome do colaborador"
          />
        </div>
      </ClDialog>
    </div>
  );
}

export function DemoDialogEtapas() {
  const [aberto, setAberto] = useState(false);
  const [etapa, setEtapa] = useState("dados");
  return (
    <div>
      <ClButton label="Importar planilha" icon="pi pi-upload" onClick={() => setAberto(true)} />
      <ClDialogEtapas
        header="Importar absenteísmo"
        visible={aberto}
        onHide={() => setAberto(false)}
        etapas={[
          { id: "dados", rotulo: "Dados" },
          { id: "revisao", rotulo: "Revisão" },
        ]}
        etapaAtual={etapa}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <ClButton
              label="Fechar"
              severity="secondary"
              outlined
              onClick={() => setAberto(false)}
            />
            <ClButton label="Avançar" onClick={() => setEtapa("revisao")} />
          </div>
        }
      >
        <p className="text-sm text-zinc-700">
          Conteúdo da etapa atual (<strong>{etapa}</strong>).
        </p>
      </ClDialogEtapas>
    </div>
  );
}

/* -------------------------------- Listas ------------------------------ */

interface CampoDemo {
  id: string;
  rotulo: string;
}

export function DemoSortableList() {
  const [campos, setCampos] = useState<CampoDemo[]>([
    { id: "nome", rotulo: "Nome" },
    { id: "cpf", rotulo: "CPF" },
    { id: "data", rotulo: "Data de admissão" },
  ]);
  return (
    <div className="max-w-md">
      <ClSortableList
        items={campos}
        getKey={(campo) => campo.id}
        renderItem={(campo) => campo.rotulo}
        onChange={setCampos}
        ariaLabel="Ordem dos campos"
      />
    </div>
  );
}
