"use client";

import Link from "next/link";
import { useState } from "react";

const menu = [
  "Dashboard",
  "Imposto de Renda",
  "Documentos",
  "Checklists",
  "Clientes",
  "WhatsApp",
  "Relatórios",
  "Configurações",
];

const icons: Record<string, string> = {
  Dashboard: "🏠",
  "Imposto de Renda": "🧾",
  Documentos: "📄",
  Checklists: "✅",
  Clientes: "👥",
  WhatsApp: "💬",
  Relatórios: "📊",
  Configurações: "⚙️",
};

export default function DemoPage() {
  const [active, setActive] = useState("Dashboard");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-white/10 bg-slate-950 p-6 lg:block">
          <Link href="/" className="text-3xl font-black">
            Contab<span className="text-emerald-400">Flow</span>
          </Link>

          <p className="mt-2 text-sm text-slate-400">
            Plataforma para Escritórios Contábeis
          </p>

          <nav className="mt-10 space-y-2">
            {menu.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
                  active === item
                    ? "bg-emerald-400 text-slate-950"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <span>{icons[item]}</span>
                <span className="font-semibold">{item}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5">
            <p className="text-sm font-bold text-emerald-300">Demo comercial</p>
            <p className="mt-2 text-sm text-slate-300">
              Dados simulados para apresentação.
            </p>
          </div>
        </aside>

        <section className="w-full lg:ml-72">
          <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 px-8 py-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black">{active}</h1>
                <p className="text-slate-400">
                  Demonstração visual da plataforma ContabFlow
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  href="/"
                  className="rounded-xl border border-white/10 px-5 py-3 hover:bg-white/10"
                >
                  Voltar
                </Link>

                <a
                  href="/#contato"
                  className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
                >
                  Quero esse painel
                </a>
              </div>
            </div>
          </header>

          <div className="p-8">
            {active === "Dashboard" && <DashboardView />}
            {active === "Imposto de Renda" && <IRView />}
            {active === "Documentos" && <DocumentosView />}
            {active === "Checklists" && <ChecklistsView />}
            {active === "Clientes" && <ClientesView />}
            {active === "WhatsApp" && <WhatsAppView />}
            {active === "Relatórios" && <RelatoriosView />}
            {active === "Configurações" && <ConfiguracoesView />}
          </div>
        </section>
      </div>
    </main>
  );
}

function DashboardView() {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-4">
        {[
          ["IRs em andamento", "184", "+31% vs ano passado", "text-white"],
          ["Concluídos", "96", "Declarações finalizadas", "text-emerald-400"],
          ["Pendentes", "42", "Aguardando documentos", "text-yellow-400"],
          ["Receita prevista", "R$87k", "Temporada IR", "text-emerald-400"],
        ].map(([title, value, desc, color]) => (
          <div
            key={title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <p className="text-slate-400">{title}</p>
            <h3 className={`mt-4 text-5xl font-black ${color}`}>{value}</h3>
            <p className="mt-2 text-emerald-400">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
        <Panel title="Clientes e Processos">
          <Table
            headers={["Cliente", "Status", "Documentos", "Situação"]}
            rows={[
              ["João Silva", "IR 2025", "100%", "Concluído"],
              ["Maria Santos", "IR 2025", "85%", "Aguardando"],
              ["Carlos Lima", "IR 2025", "60%", "Pendente"],
            ]}
          />
        </Panel>

        <Resumo />
      </div>
    </>
  );
}

function IRView() {
  return (
    <Panel title="Central de Imposto de Renda">
      <Table
        headers={["Cliente", "Ano", "Etapa", "Responsável", "Status"]}
        rows={[
          ["João Silva", "2025", "Revisão final", "Ana", "Concluído"],
          ["Maria Santos", "2025", "Aguardando Nubank", "Carlos", "Pendente"],
          ["Carlos Lima", "2025", "Separando documentos", "Ana", "Em análise"],
          ["Fernanda Rocha", "2025", "Checklist inicial", "Marcos", "Novo"],
        ]}
      />
    </Panel>
  );
}

function DocumentosView() {
  return (
    <Panel title="Documentos Recebidos">
      <div className="grid gap-4">
        {[
          ["Informe Itaú 2025.pdf", "João Silva", "OCR 98%", "Identificado"],
          ["Informe XP Investimentos.pdf", "João Silva", "OCR 96%", "Identificado"],
          ["Recibos médicos.jpg", "Maria Santos", "OCR 88%", "Revisar"],
          ["Informe Nubank.pdf", "Carlos Lima", "OCR 94%", "Identificado"],
        ].map(([file, client, ocr, status]) => (
          <div
            key={file}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900 p-5"
          >
            <div>
              <p className="font-bold">{file}</p>
              <p className="text-sm text-slate-400">{client}</p>
            </div>

            <div className="flex gap-3 text-sm">
              <span className="rounded-full bg-emerald-400/10 px-3 py-2 text-emerald-300">
                {ocr}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-2">
                {status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ChecklistsView() {
  return (
    <Panel title="Checklists Automáticos">
      <div className="grid gap-6 md:grid-cols-2">
        {[
          ["João Silva", ["✓ Informe Itaú", "✓ Informe XP", "✓ Recibos médicos", "✓ Comprovantes extras"]],
          ["Maria Santos", ["✓ Informe Itaú", "✓ Recibos médicos", "✕ Informe Nubank", "✕ Informe corretora"]],
          ["Carlos Lima", ["✓ Informe Nubank", "✕ Recibos médicos", "✕ Informe XP", "✕ Comprovantes extras"]],
          ["Fernanda Rocha", ["✓ Informe bancário", "✓ Recibo odontológico", "✓ Informe corretora", "✕ Dependentes"]],
        ].map(([client, items]) => (
          <div
            key={client as string}
            className="rounded-3xl border border-white/10 bg-slate-900 p-6"
          >
            <h3 className="text-xl font-bold">{client}</h3>
            <div className="mt-5 space-y-3">
              {(items as string[]).map((item) => (
                <p key={item} className="rounded-xl bg-white/5 p-3">
                  {item}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ClientesView() {
  return (
    <Panel title="Clientes">
      <Table
        headers={["Cliente", "Tipo", "Cidade", "Serviço", "Status"]}
        rows={[
          ["João Silva", "Pessoa Física", "Indaiatuba", "IRPF", "Ativo"],
          ["Maria Santos", "Pessoa Física", "Campinas", "IRPF", "Pendente"],
          ["Empresa Alfa", "PJ", "Americana", "Mensalidade", "Ativo"],
          ["Carlos Lima", "Pessoa Física", "Sumaré", "IRPF", "Em análise"],
        ]}
      />
    </Panel>
  );
}

function WhatsAppView() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Panel title="Conversa Automatizada">
        <div className="space-y-4">
          <div className="ml-auto max-w-md rounded-2xl bg-emerald-400 p-4 text-slate-950">
            Olá, segue meus documentos do Imposto de Renda.
          </div>

          <div className="max-w-md rounded-2xl bg-slate-900 p-4">
            Recebido, João! ✅
            <br />
            Identifiquei seus informes do Itaú e XP.
            <br />
            Ainda falta o informe do Nubank.
          </div>

          <div className="ml-auto max-w-md rounded-2xl bg-emerald-400 p-4 text-slate-950">
            Certo, vou enviar agora.
          </div>
        </div>
      </Panel>

      <Panel title="Automações Ativas">
        <div className="space-y-4">
          {[
            "Cobrança automática de documentos faltantes",
            "Resposta de status do IR",
            "Confirmação de recebimento",
            "Aviso de declaração concluída",
          ].map((item) => (
            <div key={item} className="rounded-2xl bg-slate-900 p-5">
              ✅ {item}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function RelatoriosView() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Panel title="Relatório da Temporada">
        <div className="rounded-2xl bg-slate-900 p-6 text-lg leading-8">
          <p>🧾 IRs em andamento: 184</p>
          <p>✅ Concluídos: 96</p>
          <p>⚠️ Pendentes: 42</p>
          <p>📄 Documentos recebidos: 218</p>
          <p>💰 Receita prevista: R$ 87.450</p>
        </div>
      </Panel>

      <Panel title="Indicadores">
        <FakeBar label="Documentos identificados por OCR" value="92%" width="w-[92%]" />
        <FakeBar label="Clientes sem pendência" value="68%" width="w-[68%]" />
        <FakeBar label="Declarações concluídas" value="52%" width="w-[52%]" />
      </Panel>
    </div>
  );
}

function ConfiguracoesView() {
  return (
    <Panel title="Configurações">
      <div className="grid gap-4 md:grid-cols-2">
        {[
          "Integração WhatsApp",
          "Pastas automáticas por cliente",
          "Checklist de IRPF",
          "OCR de documentos",
          "Mensagens automáticas",
          "Relatórios do gestor",
        ].map((item) => (
          <div key={item} className="rounded-2xl bg-slate-900 p-5">
            ✅ {item}
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h2 className="text-3xl font-black">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-white/10 text-left text-slate-400">
          {headers.map((h) => (
            <th key={h} className="pb-3">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("-")} className="border-b border-white/10">
            {row.map((cell) => (
              <td key={cell} className="py-4">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Resumo() {
  return (
    <section className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-6">
      <h2 className="text-3xl font-black">Resumo automático</h2>
      <p className="mt-5 text-lg leading-relaxed">
        Hoje foram recebidos 218 documentos. Existem 42 clientes aguardando
        pendências. 96 declarações já foram concluídas.
      </p>

      <div className="mt-6 space-y-4">
        <div className="rounded-xl bg-slate-950 p-4">📄 218 documentos recebidos</div>
        <div className="rounded-xl bg-slate-950 p-4">⚠️ 42 pendências</div>
        <div className="rounded-xl bg-slate-950 p-4">✅ 96 IRs concluídos</div>
      </div>

      <button className="mt-8 w-full rounded-xl bg-emerald-400 py-4 font-bold text-slate-950">
        Enviar resumo no WhatsApp
      </button>
    </section>
  );
}

function FakeBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="text-emerald-300">{value}</span>
      </div>
      <div className="h-3 rounded-full bg-slate-800">
        <div className={`h-3 rounded-full bg-emerald-400 ${width}`} />
      </div>
    </div>
  );
}