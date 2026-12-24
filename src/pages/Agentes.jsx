import { useState } from "react";
import CaseFooter from "../components/CaseFooter.jsx";
import CaseNav from "../components/CaseNav.jsx";
import CaseProcesso from "../components/CaseProcesso.jsx";
import CaseResumo from "../components/CaseResumo.jsx";
import { useLang } from "../lib/i18n.jsx";
import "../styles/agentes.css";

const resumo = [
  {
    t: { pt: "O problema", en: "The problem" },
    d: {
      pt: "Clientes montavam o agente de IA conectando blocos, mas não sabiam qual bloco usar nem em que ordem. O agente não funcionava, e o cliente não via valor no produto.",
      en: "Clients built their AI agent by connecting blocks, but didn’t know which block to use or in what order. The agent didn’t work, and the client saw no value in the product.",
    },
  },
  {
    t: { pt: "O que eu fiz", en: "What I did" },
    d: {
      pt: "Transformei as reclamações do suporte em pesquisa, priorizei por frequência, impacto e esforço, redesenhei e reimplementei a tela em etapas e conduzi a troca do dropdown pelo arrastar e soltar.",
      en: "I turned support complaints into research, prioritized by frequency, impact and effort, redesigned and rebuilt the screen in stages, and led the move from dropdown to drag and drop.",
    },
  },
  {
    t: { pt: "O resultado", en: "The result" },
    d: {
      pt: "Pela minha estimativa, as reclamações sobre a tela caíram cerca de 90%. Ela era uma das mais citadas pelo suporte e deixou de ser assunto.",
      en: "By my estimate, complaints about the screen dropped by about 90%. It was one of the most cited by support and stopped coming up.",
    },
  },
];

const dores = [
  {
    n: "01",
    t: { pt: "Qual bloco eu uso?", en: "Which block do I use?" },
    d: {
      pt: "Nomes técnicos e sem descrição. O cliente escolhia pelo nome e errava.",
      en: "Technical names with no description. Clients picked by name and got it wrong.",
    },
  },
  {
    n: "02",
    t: { pt: "Em que ordem?", en: "In what order?" },
    d: {
      pt: "Nada indicava o caminho. Blocos certos na ordem errada também quebravam o agente.",
      en: "Nothing showed the path. The right blocks in the wrong order also broke the agent.",
    },
  },
  {
    n: "03",
    t: { pt: "Por que não funciona?", en: "Why doesn’t it work?" },
    d: {
      pt: "O erro só aparecia depois, testando o agente. Ninguém sabia o que corrigir.",
      en: "Errors only showed up later, when testing the agent. Nobody knew what to fix.",
    },
  },
];

const etapas = [
  {
    t: { pt: "Blocos que se explicam", en: "Blocks that explain themselves" },
    d: {
      pt: "Nomes na língua do cliente e uma descrição curta do que cada bloco faz e de quando usar.",
      en: "Names in the client’s language and a short description of what each block does and when to use it.",
    },
  },
  {
    t: { pt: "Um caminho guiado", en: "A guided path" },
    d: {
      pt: "A montagem passou a sugerir a ordem: começar pelo gatilho, depois instruções, depois a ação.",
      en: "Building now suggests the order: start with the trigger, then instructions, then the action.",
    },
  },
  {
    t: { pt: "Feedback na hora", en: "Instant feedback" },
    d: {
      pt: "Quando algo está errado ou faltando, a tela avisa ali mesmo, por escrito e com ícone, não só com cor.",
      en: "When something is wrong or missing, the screen says so right there, in words and with an icon, not color alone.",
    },
  },
];

const medir = [
  {
    t: { pt: "Agentes concluídos", en: "Agents completed" },
    d: {
      pt: "Quantos agentes começados chegam a funcionar.",
      en: "How many started agents end up working.",
    },
  },
  {
    t: { pt: "Tempo até o primeiro agente", en: "Time to first agent" },
    d: {
      pt: "Do primeiro acesso ao primeiro agente funcionando.",
      en: "From first access to the first working agent.",
    },
  },
  {
    t: { pt: "Chamados por categoria", en: "Tickets by category" },
    d: {
      pt: "Contagem antes e depois, para trocar a estimativa por medida.",
      en: "Counts before and after, to turn the estimate into a measurement.",
    },
  },
];

const BLOCOS = [
  {
    cor: "info",
    icone: "⚡",
    antes: "TRG_IN",
    depois: { pt: "Gatilho", en: "Trigger" },
    desc: {
      pt: "Quando o agente começa: uma mensagem chega.",
      en: "When the agent starts: a message arrives.",
    },
  },
  {
    cor: "primary",
    icone: "✎",
    antes: "LLM_CFG",
    depois: { pt: "Instruções", en: "Instructions" },
    desc: {
      pt: "O que o agente deve saber e como responder.",
      en: "What the agent should know and how to reply.",
    },
  },
  {
    cor: "warning",
    icone: "➤",
    antes: "ACT_OUT",
    depois: { pt: "Ação", en: "Action" },
    desc: {
      pt: "O que acontece no fim: responder, salvar, avisar.",
      en: "What happens at the end: reply, save, notify.",
    },
  },
];

function Construtor() {
  const { t } = useLang();
  const [modo, setModo] = useState("depois");
  const depois = modo === "depois";
  return (
    <figure className="ag-demo">
      <div className="ag-demo-topo">
        <div
          className="ag-alterna"
          role="group"
          aria-label={t("Versão da tela", "Screen version")}
        >
          <button
            type="button"
            aria-pressed={!depois}
            onClick={() => setModo("antes")}
          >
            {t("Antes", "Before")}
          </button>
          <button
            type="button"
            aria-pressed={depois}
            onClick={() => setModo("depois")}
          >
            {t("Depois", "After")}
          </button>
        </div>
        <span className="ag-aviso-recriacao">
          {t(
            "recriação ilustrativa, sem dados da empresa",
            "illustrative recreation, no company data",
          )}
        </span>
      </div>
      <div
        className={`ag-palco ${depois ? "depois" : "antes"}`}
        aria-live="polite"
      >
        {depois ? (
          <>
            <ol
              className="ag-stepper"
              aria-label={t("Caminho sugerido", "Suggested path")}
            >
              {BLOCOS.map((b, i) => (
                <li
                  key={b.antes}
                  className={i === 2 ? "st-alerta" : "st-feito"}
                >
                  <span className="ag-bullet" aria-hidden="true">
                    {i === 2 ? "!" : "✓"}
                  </span>
                  {t(b.depois)}
                  <span className="sr-only">
                    {i === 2
                      ? t(" (incompleto)", " (incomplete)")
                      : t(" (pronto)", " (done)")}
                  </span>
                </li>
              ))}
            </ol>
            <ul className="ag-trilha" role="list">
              {BLOCOS.map((b, i) => (
                <li
                  key={b.antes}
                  className={`ag-bloco ${b.cor} ${i === 2 ? "pendente" : ""}`}
                >
                  <span className="ag-alca" aria-hidden="true">
                    ⠿
                  </span>
                  <span className="ag-icone" aria-hidden="true">
                    {b.icone}
                  </span>
                  <span className="ag-bloco-txt">
                    <b>{t(b.depois)}</b>
                    <small>{t(b.desc)}</small>
                  </span>
                </li>
              ))}
            </ul>
            <div className="ag-alerta" role="note">
              <span className="ag-alerta-icone" aria-hidden="true">
                ⚠
              </span>
              <span>
                <b>{t("Falta uma conexão", "One connection missing")}</b>
                {t(
                  "Conecte a Ação ao bloco de Instruções para o agente funcionar.",
                  "Connect the Action to the Instructions block for the agent to work.",
                )}
              </span>
            </div>
            <p className="ag-dica">
              {t(
                "Arraste um bloco da lateral ou use “+ adicionar” no canto inferior.",
                "Drag a block from the side or use “+ add” in the bottom corner.",
              )}
            </p>
          </>
        ) : (
          <>
            <div
              className="ag-dropdown"
              aria-label={t("Menu de blocos antigo", "Old block menu")}
            >
              <span className="ag-dropdown-topo">
                {t("Adicionar bloco", "Add block")} ▾
              </span>
              <ul>
                {["ACT_OUT", "LLM_CFG", "TRG_IN", "COND_2", "HTTP_X"].map(
                  (n) => (
                    <li key={n}>{n}</li>
                  ),
                )}
              </ul>
            </div>
            <div className="ag-soltos" aria-hidden="true">
              <span className="ag-bloco cinza">ACT_OUT</span>
              <span className="ag-bloco cinza">TRG_IN</span>
            </div>
            <p className="ag-erro">
              {t("Erro ao executar o agente.", "Error running the agent.")}
            </p>
          </>
        )}
      </div>
      <figcaption>
        {depois
          ? t(
              "Depois, montado com peças do Design System do case 01: card arrastável, indicador de passos e alerta. Cada bloco diz o que faz e o aviso aparece na hora, com texto.",
              "After, built from the Design System pieces in case 01: draggable card, step indicator and alert. Each block says what it does and the warning shows up right away, in words.",
            )
          : t(
              "Antes: nomes técnicos num dropdown, sem ordem e com um erro genérico só no fim.",
              "Before: technical names in a dropdown, no order, and a generic error only at the end.",
            )}
      </figcaption>
    </figure>
  );
}

const processo = {
  intro: {
    pt: "O caminho em três passos, da lista de reclamações até a troca do dropdown.",
    en: "The path in three steps, from the list of complaints to replacing the dropdown.",
  },
  passos: [
    {
      t: { pt: "A lista do suporte", en: "The support list" },
      fiz: {
        pt: "Pedi ao CTO os problemas que o suporte mais ouvia e agrupei a lista por tipo.",
        en: "I asked the CTO for the problems support heard most and grouped the list by type.",
      },
      vi: {
        pt: "Três dúvidas se repetiam: qual bloco usar, em que ordem e por que não funciona.",
        en: "Three questions kept coming back: which block to use, in what order and why it doesn’t work.",
      },
      mudou: {
        pt: "Priorizei por frequência, impacto e esforço, e dividi a entrega em três etapas.",
        en: "I prioritized by frequency, impact and effort, and split the work into three releases.",
      },
    },
    {
      t: {
        pt: "Três etapas, validadas uma a uma",
        en: "Three releases, validated one by one",
      },
      fiz: {
        pt: "Antes de cada lançamento, validei com o time interno que testa a aplicação como cliente.",
        en: "Before each launch, I validated with the internal team that tests the application as a client.",
      },
      vi: {
        pt: "A montagem passou a ter menos erro e menos hesitação.",
        en: "Building had fewer errors and less hesitation.",
      },
      mudou: {
        pt: "Os blocos ganharam nomes claros, a ordem ficou guiada e o aviso passou a aparecer na hora.",
        en: "Blocks got clear names, the order became guided and warnings now show up right away.",
      },
    },
    {
      t: { pt: "Do dropdown ao arrastar", en: "From dropdown to dragging" },
      fiz: {
        pt: "Mantivemos as duas formas por cerca de 4 meses e perguntamos aos clientes se já tinham se adaptado.",
        en: "We kept both ways for about 4 months and asked clients whether they had adapted.",
      },
      vi: {
        pt: "Muitos ainda gostavam de um dropdown menor, no canto da tela.",
        en: "Many still liked a smaller dropdown in the corner of the screen.",
      },
      mudou: {
        pt: "O dropdown principal saiu e o menor ficou, mesmo com a teoria pedindo uma forma só.",
        en: "The main dropdown went away and the smaller one stayed, even though theory asks for a single way.",
      },
    },
  ],
};

export default function Agentes() {
  const { t } = useLang();
  return (
    <>
      <main id="conteudo" tabIndex={-1} className="ag">
        <div className="container">
          <div className="ag-topo">
            <div className="ag-kicker">
              case 02 ·{" "}
              {t(
                "ia em produto · pesquisa com o suporte",
                "ai product · research through support",
              )}
            </div>
            <h1>
              {t(
                "Construtor de agentes de IA: montar sem adivinhar",
                "AI agent builder: building without guessing",
              )}
            </h1>
            <p className="ag-lead">
              {t(
                "A plataforma de CRM da DBX deixa cada cliente montar o próprio agente de IA conectando blocos. A tela era uma das mais reclamadas. Redesenhei e reimplementei o construtor a partir do que os usuários diziam ao suporte.",
                "DBX’s CRM platform lets each client build their own AI agent by connecting blocks. The screen was one of the most complained about. I redesigned and rebuilt the builder from what users were telling support.",
              )}
            </p>
          </div>

          <dl className="ag-meta">
            <div>
              <dt>{t("Papel", "Role")}</dt>
              <dd>
                {t(
                  "Pesquisa, design e implementação",
                  "Research, design and implementation",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Empresa", "Company")}</dt>
              <dd>DBX Tecnologia</dd>
            </div>
            <div>
              <dt>{t("Produto", "Product")}</dt>
              <dd>
                {t(
                  "CRM com agentes de IA, white label",
                  "CRM with AI agents, white label",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Time", "Team")}</dt>
              <dd>
                {t(
                  "4 pessoas, com o CTO como ponte para o suporte",
                  "4 people, with the CTO bridging to support",
                )}
              </dd>
            </div>
          </dl>

          <CaseResumo itens={resumo} />

          <section aria-labelledby="t-ag-tela" data-fade>
            <h2 id="t-ag-tela">
              {t("A tela, antes e depois", "The screen, before and after")}
            </h2>
            <p className="ag-intro">
              {t(
                "Troque entre as versões. É uma recriação minha para mostrar a ideia: o produto e o código são da empresa.",
                "Switch between versions. It’s my own recreation to show the idea: the product and the code belong to the company.",
              )}
            </p>
            <Construtor />
          </section>

          <CaseProcesso {...processo} />

          <section aria-labelledby="t-ag-dores" data-fade>
            <h2 id="t-ag-dores">
              {t("O que o suporte ouvia", "What support kept hearing")}
            </h2>
            <p className="ag-intro">
              {t(
                "Trabalho remoto e não tinha contato direto com o suporte. Pedi ao CTO que o time listasse os principais problemas e agrupei a lista por tipo. Três dores apareciam o tempo todo.",
                "I work remotely and had no direct contact with support. I asked the CTO to have the team list the main problems and grouped the list by type. Three pains came up all the time.",
              )}
            </p>
            <div className="ag-dores">
              {dores.map((d) => (
                <div key={d.n}>
                  <span className="ag-num">{d.n}</span>
                  <h3>{t(d.t)}</h3>
                  <p>{t(d.d)}</p>
                </div>
              ))}
            </div>
            <blockquote className="ag-citacao">
              {t(
                "O suporte é pesquisa pronta, com as palavras do usuário.",
                "Support is ready-made research, in the user’s own words.",
              )}
            </blockquote>
          </section>

          <section aria-labelledby="t-ag-alinhar" data-fade>
            <h2 id="t-ag-alinhar">
              {t(
                "Alinhando quem queria coisas diferentes",
                "Aligning people who wanted different things",
              )}
            </h2>
            <div className="ag-duas">
              <p>
                {t(
                  "O suporte queria menos chamados, produto queria funcionalidades novas e o time de desenvolvimento tinha receio do esforço. Levei casos reais do suporte e mostrei o problema como problema de negócio: cliente que não consegue montar o agente não vê valor no produto.",
                  "Support wanted fewer tickets, product wanted new features and the dev team worried about the effort. I brought real support cases and framed it as a business problem: a client who can’t build the agent sees no value in the product.",
                )}
              </p>
              <p>
                {t(
                  "Para caber no prazo, propus entregar em etapas, priorizando por frequência, impacto e esforço. Houve resistência no início por causa do prazo, depois adesão. Aprendi que cada área precisa ver o que ganha com a proposta.",
                  "To fit the timeline, I proposed shipping in stages, prioritized by frequency, impact and effort. There was pushback at first because of the deadline, then buy-in. I learned that each area needs to see what it gains from the proposal.",
                )}
              </p>
            </div>
          </section>

          <section aria-labelledby="t-ag-etapas" data-fade>
            <h2 id="t-ag-etapas">
              {t(
                "Três entregas, uma de cada vez",
                "Three releases, one at a time",
              )}
            </h2>
            <ol className="ag-etapas">
              {etapas.map((e) => (
                <li key={e.t.pt} data-etapa={t("etapa", "stage")}>
                  <h3>{t(e.t)}</h3>
                  <p>{t(e.d)}</p>
                </li>
              ))}
            </ol>
            <p className="ag-nota">
              {t(
                "Antes de cada lançamento, validei com o time interno que testa a aplicação como cliente: conseguir montar sem ajuda e com menos erros. Depois, acompanhei o que chegava ao suporte.",
                "Before each launch, I validated with the internal team that tests the application as a client: building without help and with fewer errors. Afterwards, I followed what reached support.",
              )}
            </p>
          </section>

          <section aria-labelledby="t-ag-migracao" data-fade>
            <h2 id="t-ag-migracao">
              {t(
                "Do dropdown ao arrastar e soltar, sem susto",
                "From dropdown to drag and drop, without a scare",
              )}
            </h2>
            <div className="ag-linha" aria-hidden="true">
              <span className="marco">{t("dropdown", "dropdown")}</span>
              <span className="barra">
                <i>{t("~4 meses com as duas formas", "~4 months with both")}</i>
              </span>
              <span className="marco">
                {t("arrastar e soltar", "drag and drop")}
              </span>
            </div>
            <div className="ag-duas">
              <p>
                {t(
                  "Os blocos passariam a ser arrastados, mas os clientes eram fiéis e já sabiam onde ficava cada coisa no dropdown. Trocar de uma vez ia gerar reclamação. Mantivemos as duas formas funcionando juntas por cerca de 4 meses, perguntamos aos clientes se já tinham se adaptado e só então tiramos o dropdown principal.",
                  "Blocks were going to be dragged, but clients were loyal and already knew where everything was in the dropdown. Switching all at once would cause complaints. We kept both working together for about 4 months, asked clients whether they had adapted, and only then removed the main dropdown.",
                )}
              </p>
              <p>
                {t(
                  <>
                    <b>Uma decisão fora da teoria:</b> muitos ainda gostavam de
                    um dropdown menor, no canto inferior esquerdo. Como ele não
                    atrapalhava o arrastar e soltar, ficou. Pela teoria de
                    design system eu não manteria duas formas de fazer a mesma
                    coisa, mas ouvir quem usa veio primeiro.
                  </>,
                  <>
                    <b>A decision outside the textbook:</b> many still liked a
                    smaller dropdown in the bottom left corner. Since it didn’t
                    get in the way of drag and drop, it stayed. Design system
                    theory says not to keep two ways of doing the same thing,
                    but listening to users came first.
                  </>,
                )}
              </p>
            </div>
          </section>

          <section aria-labelledby="t-ag-resultado" data-fade>
            <h2 id="t-ag-resultado">{t("Resultado", "Result")}</h2>
            <div className="ag-resultado">
              <div className="ag-estimativa">
                <span className="ag-selo">{t("estimativa", "estimate")}</span>
                <b>~90%</b>
                <span>
                  {t(
                    "menos reclamações sobre a tela, pela minha estimativa",
                    "fewer complaints about the screen, by my estimate",
                  )}
                </span>
              </div>
              <p>
                {t(
                  "Antes, o construtor era uma das reclamações mais frequentes. Depois, deixou de ser assunto trazido pelo suporte, e nos testes a montagem passou a ter menos erro e hesitação. Como foi medido: percepção do time a partir do que o suporte repassava, sem contagem formal. Por que não 100%? Sempre há quem reclame de qualquer solução. Escuto todo feedback, mas faço triagem: o que se repete e impede o uso vira prioridade.",
                  "Before, the builder was one of the most frequent complaints. Afterwards, it stopped coming up from support, and in tests building had fewer errors and less hesitation. How it was measured: the team’s perception based on what support relayed, with no formal count. Why not 100%? Some people complain about any solution. I listen to all feedback, but I triage: what repeats and blocks usage becomes a priority.",
                )}
              </p>
            </div>
            <h3 className="ag-sub">
              {t("Como eu mediria hoje", "How I would measure it today")}
            </h3>
            <div className="ag-dores ag-medir">
              {medir.map((d) => (
                <div key={d.t.pt}>
                  <h3>{t(d.t)}</h3>
                  <p>{t(d.d)}</p>
                </div>
              ))}
            </div>
            <p className="ag-fonte">
              {t(
                "Telas recriadas por mim para ilustrar, com nomes e dados fictícios. O produto e o código são da empresa e não estão aqui.",
                "Screens recreated by me for illustration, with fictional names and data. The product and the code belong to the company and aren’t here.",
              )}
            </p>
          </section>
        </div>
      </main>
      <CaseNav />
      <CaseFooter id="construtor-agentes" className="rodape" />
    </>
  );
}
