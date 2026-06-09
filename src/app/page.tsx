"use client";

import Link from "next/link";
import { useState } from "react";

const pains = [
  [
    "💬",
    "WhatsApp lotado de documentos",
    "Clientes enviam informes, recibos, holerites e comprovantes sem organização.",
  ],
  [
    "📄",
    "Imposto de Renda manual",
    "A equipe perde tempo conferindo documentos, cobrando pendências e montando checklists.",
  ],
  [
    "🔎",
    "Documentos difíceis de localizar",
    "Arquivos ficam espalhados entre conversas, e-mails, pastas e celulares.",
  ],
  [
    "⏳",
    "Cliente perguntando status o tempo todo",
    "O contador precisa responder manualmente se a declaração já está pronta.",
  ],
  [
    "📊",
    "Falta de visão operacional",
    "O gestor não sabe quantos IR estão pendentes, concluídos ou aguardando documentos.",
  ],
  [
    "💰",
    "Retrabalho e perda de produtividade",
    "Tarefas repetitivas consomem tempo que poderia ser usado em serviços de maior valor.",
  ],
];

const modules = [
  [
    "🧾",
    "Central de Imposto de Renda",
    "Recebe documentos, organiza por cliente e gera checklist automático.",
  ],
  [
    "🤖",
    "WhatsApp Inteligente",
    "Responde status, cobra pendências e orienta clientes automaticamente.",
  ],
  [
    "🔎",
    "OCR de Documentos",
    "Lê informes, recibos, comprovantes e dados relevantes dos arquivos.",
  ],
  [
    "✅",
    "Checklist Automático",
    "Mostra documentos recebidos, faltantes e etapas do processo.",
  ],
  [
    "👥",
    "CRM Contábil",
    "Organiza leads, clientes ativos, propostas e renovação de serviços.",
  ],
  [
    "📊",
    "Dashboard Gerencial",
    "Acompanha IRs em andamento, produtividade, pendências e receita.",
  ],
];

export default function Home() {
  const [form, setForm] = useState({
    escritorio: "",
    responsavel: "",
    whatsapp: "",
    cidade: "",
    clientes: "",
    sistema: "",
    dificuldade: "",
    descricao: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviarWhatsApp() {
    const meuWhatsApp = "5519999999999";

    if (!form.escritorio || !form.responsavel || !form.whatsapp) {
      alert("Preencha pelo menos escritório, responsável e WhatsApp.");
      return;
    }

    const mensagem = `
Olá! Tenho interesse em uma demonstração do ContabFlow.

Escritório: ${form.escritorio}
Responsável: ${form.responsavel}
WhatsApp: ${form.whatsapp}
Cidade: ${form.cidade}

Quantidade de clientes: ${form.clientes}
Sistema usado hoje: ${form.sistema}
Principal dificuldade: ${form.dificuldade}

Descrição:
${form.descricao}
`;

    window.open(
      `https://wa.me/${meuWhatsApp}?text=${encodeURIComponent(mensagem)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,#10b98120,transparent_35%),radial-gradient(circle_at_70%_20%,#22c55e20,transparent_30%)]" />

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400 font-black text-slate-950 shadow-lg shadow-emerald-400/30">
              CF
            </div>

            <div>
              <p className="text-xl font-bold">
                Contab<span className="text-emerald-400">Flow</span>
              </p>
              <p className="text-xs text-slate-400">
                Automação para Escritórios Contábeis
              </p>
            </div>
          </Link>

          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#solucoes" className="hover:text-white">
              Soluções
            </a>
            <a href="#recursos" className="hover:text-white">
              Recursos
            </a>
            <a href="#dashboard" className="hover:text-white">
              Dashboard
            </a>
            <a href="#contato" className="hover:text-white">
              Contato
            </a>
          </nav>

          <a
            href="#contato"
            className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-400/20 hover:bg-emerald-300"
          >
            Quero uma demonstração
          </a>
        </div>
      </header>

      <section className="px-6 pb-28 pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
              Plataforma para escritórios contábeis
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Pare de perder horas organizando documentos e{" "}
              <span className="text-emerald-400">respondendo WhatsApp.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Automatize Imposto de Renda, recebimento de documentos,
              checklists, atendimento e gestão operacional do seu escritório
              contábil em um único painel.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contato"
                className="rounded-xl bg-emerald-400 px-7 py-4 text-center font-bold text-slate-950 shadow-lg shadow-emerald-400/25 hover:bg-emerald-300"
              >
                💬 Quero uma demonstração
              </a>

              <Link
                href="/demo"
                className="rounded-xl border border-white/15 px-7 py-4 text-center font-bold text-white hover:bg-white/10"
              >
                Ver painel demo
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-400">
              <span>✓ Menos retrabalho</span>
              <span>✓ Mais produtividade</span>
              <span>✓ Mais controle da operação</span>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-400/20 bg-white/5 p-5 shadow-2xl shadow-emerald-500/20 backdrop-blur">
            <div className="rounded-2xl border border-white/10 bg-slate-950 p-6">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-400 px-3 py-2 font-black text-slate-950">
                    CF
                  </div>
                  <div>
                    <p className="font-bold">ContabFlow</p>
                    <p className="text-sm text-slate-400">Dashboard IR</p>
                  </div>
                </div>

                <span className="rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-300">
                  Temporada IR
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                {[
                  ["IRs em andamento", "184", "+31%"],
                  ["Concluídos", "96", "+18%"],
                  ["Pendentes", "42", "-12%"],
                  ["Clientes ativos", "312", "+9%"],
                ].map(([label, value, info]) => (
                  <div key={label} className="rounded-2xl bg-white/5 p-5">
                    <p className="text-sm text-slate-400">{label}</p>
                    <p className="mt-3 text-3xl font-black text-white">
                      {value}
                    </p>
                    <p className="mt-2 text-sm text-emerald-400">
                      {info} vs mês anterior
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-5">
                  <p className="mb-4 font-bold">Documentos recebidos</p>
                  {[
                    ["Informes bancários", "w-[92%]"],
                    ["Recibos médicos", "w-[76%]"],
                    ["Informes de corretora", "w-[61%]"],
                    ["Comprovantes extras", "w-[48%]"],
                  ].map(([name, width]) => (
                    <div key={name} className="mb-4">
                      <div className="mb-1 flex justify-between text-sm">
                        <span>{name}</span>
                      </div>
                      <div className="h-3 rounded-full bg-slate-800">
                        <div
                          className={`h-3 rounded-full bg-emerald-400 ${width}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white/5 p-5">
                  <p className="mb-4 font-bold">Processos nos últimos 7 dias</p>
                  <div className="flex h-44 items-end gap-3">
                    {[38, 54, 62, 88, 96, 122, 140].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}px` }}
                        className="w-full rounded-t-xl bg-emerald-400/80"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DORES */}
      <section id="solucoes" className="border-t border-white/10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold text-emerald-400">
              Dores da rotina contábil
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Seu escritório perde tempo com tarefas repetitivas?
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pains.map(([icon, title, text]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-xl shadow-black/20"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/10 text-3xl">
                  {icon}
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-4 leading-relaxed text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLUXO */}
        <section
        id="recursos"
        className="border-t border-white/10 bg-slate-900/50 px-6 py-28"
        >
        <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
            <p className="font-semibold text-emerald-400">
                Documentos + WhatsApp + Checklist
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
                O cliente envia documentos pelo WhatsApp. O ContabFlow organiza tudo por
                cliente, identifica pendências e atualiza o painel do escritório.
            </p>
            </div>

            <div className="mt-16 overflow-hidden rounded-[40px] border border-emerald-400/10 bg-white/5 p-4 shadow-[0_0_120px_rgba(52,211,153,0.16)]">
            <img
                src="/fluxo-contabflow.png"
                alt="Fluxo ContabFlow"
                className="w-full rounded-3xl"
            />
            </div>
        </div>
        </section>

      {/* RECURSOS */}
      <section
        id="dashboard"
        className="border-t border-white/10 bg-slate-900/50 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold text-emerald-400">
              Plataforma completa
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Recursos para automatizar seu escritório contábil.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map(([icon, title, text]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-slate-950 p-7"
              >
                <div className="mb-5 text-4xl">{icon}</div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-4 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="border-t border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-semibold text-emerald-400">
              Fale com um especialista
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Agende uma demonstração personalizada.
            </h2>
            <p className="mt-5 text-lg text-slate-300">
              Entenda como o ContabFlow pode reduzir retrabalho, organizar
              documentos e melhorar o atendimento do seu escritório.
            </p>
          </div>

          <form className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                name="escritorio"
                onChange={handleChange}
                placeholder="Nome do escritório"
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              />

              <input
                name="responsavel"
                onChange={handleChange}
                placeholder="Nome do responsável"
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              />

              <input
                name="whatsapp"
                onChange={handleChange}
                placeholder="WhatsApp"
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              />

              <input
                name="cidade"
                onChange={handleChange}
                placeholder="Cidade"
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              />

              <select
                name="clientes"
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              >
                <option value="">Quantidade de clientes</option>
                <option>Até 50</option>
                <option>50 a 150</option>
                <option>150 a 500</option>
                <option>Mais de 500</option>
              </select>

              <select
                name="sistema"
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              >
                <option value="">Sistema usado hoje</option>
                <option>Domínio Sistemas</option>
                <option>Alterdata</option>
                <option>Fortes</option>
                <option>Omie</option>
                <option>Planilhas</option>
                <option>Outro</option>
              </select>

              <select
                name="dificuldade"
                onChange={handleChange}
                className="md:col-span-2 rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              >
                <option value="">Principal dificuldade</option>
                <option>Organizar documentos do IR</option>
                <option>Cobrar documentos faltantes</option>
                <option>Responder clientes no WhatsApp</option>
                <option>Controlar processos internos</option>
                <option>Falta de indicadores</option>
              </select>

              <textarea
                name="descricao"
                onChange={handleChange}
                placeholder="Descreva rapidamente sua rotina atual"
                className="min-h-28 md:col-span-2 rounded-xl border border-white/10 bg-slate-950 p-4 outline-none focus:border-emerald-400"
              />

              <button
                type="button"
                onClick={enviarWhatsApp}
                className="md:col-span-2 rounded-xl bg-emerald-400 p-4 font-black text-slate-950 shadow-lg shadow-emerald-400/20 hover:bg-emerald-300"
              >
                💬 Quero uma demonstração
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}