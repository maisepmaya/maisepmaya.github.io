import WhiteLabelDemo from "../components/WhiteLabelDemo.jsx";
import CaseFooter from "../components/CaseFooter.jsx";
import CaseNav from "../components/CaseNav.jsx";
import CaseProcesso from "../components/CaseProcesso.jsx";
import TelasReais from "../components/TelasReais.jsx";
import Componentes from "../components/Componentes.jsx";
import { img } from "../lib/asset.js";
import { Cursor } from "../components/Assinatura.jsx";
import { useLang } from "../lib/i18n.jsx";
import "../styles/ds.css";
import "../styles/caso.css";

const objetivos = [
  {
    t: { pt: "Negócio", en: "Business" },
    d: {
      pt: "Clientes white label pediam um sistema com cara nova. Um visual consistente, que se adapta à marca de cada cliente, deixa o produto mais fácil de vender e de manter.",
      en: "White label clients were asking for a refreshed system. A consistent look that adapts to each client’s brand makes the product easier to sell and to maintain.",
    },
  },
  {
    t: { pt: "Time", en: "Team" },
    d: {
      pt: "Sem padrão, cada tela era refeita do zero, com retrabalho e bugs visuais. O objetivo era entregar mais rápido com o mesmo time.",
      en: "With no standard, every screen was rebuilt from scratch, with rework and visual bugs. The goal was to ship faster with the same team.",
    },
  },
  {
    t: { pt: "Quem usa", en: "Users" },
    d: {
      pt: "A mesma ação aparecia com nomes e botões diferentes. O objetivo era uma interface previsível, em que aprender uma tela ajuda a usar todas.",
      en: "The same action showed up with different names and buttons. The goal was a predictable interface, where learning one screen helps with all of them.",
    },
  },
];

const restricoes = [
  {
    pt: "Sem acesso direto aos usuários finais.",
    en: "No direct access to end users.",
  },
  {
    pt: "Time de devs que precisava continuar entregando.",
    en: "A development team that had to keep shipping.",
  },
  {
    pt: "Clientes chegam com marcas já consolidadas.",
    en: "Clients arrive with established brands.",
  },
  {
    pt: "A aplicação já usava Vue com Quasar.",
    en: "The app already ran on Vue with Quasar.",
  },
];

const achados = [
  {
    t: { pt: "Inconsistência visual", en: "Visual inconsistency" },
    d: {
      pt: "O mesmo botão mudava de página para página.",
      en: "The same button changed from page to page.",
    },
  },
  {
    t: { pt: "Nomes confusos", en: "Confusing names" },
    d: {
      pt: "A mesma ação aparecia com nomes diferentes.",
      en: "The same action had different names.",
    },
  },
  {
    t: { pt: "Difícil de encontrar", en: "Hard to find" },
    d: {
      pt: "As pessoas não achavam as coisas onde esperavam.",
      en: "People didn’t find things where they expected.",
    },
  },
  {
    t: { pt: "Componentes duplicados", en: "Duplicate components" },
    d: {
      pt: "O time criava peças parecidas umas por cima das outras.",
      en: "The team built similar pieces on top of each other.",
    },
  },
];

const decisoes = [
  {
    t: {
      pt: "Respeitar a marca do cliente em vez de gerar harmonias",
      en: "Respect the client’s brand instead of generating harmonies",
    },
    alt: {
      pt: "Gerar paletas por esquemas como análogo, complementar ou tríade.",
      en: "Generate palettes from schemes like analogous, complementary or triadic.",
    },
    esc: {
      pt: "A cor da marca entra como token e o sistema garante a legibilidade em volta dela. Na versão nova, ele só mexe no tom da marca quando o contraste exige, e o mínimo possível.",
      en: "The brand color comes in as a token and the system ensures legibility around it. In the new version, it only shifts the brand’s shade when contrast requires it, and as little as possible.",
    },
    pq: {
      pt: "Os clientes já chegam com identidade consolidada. Não cabe ao sistema redesenhar a marca deles, e sim fazer qualquer marca funcionar.",
      en: "Clients arrive with an established identity. It isn’t the system’s place to redesign their brand, but to make any brand work.",
    },
  },
  {
    t: {
      pt: "Nomear tokens pelo papel, não pela cor",
      en: "Name tokens by role, not by color",
    },
    alt: {
      pt: "Tokens como “azul-500” ou “cinza-claro”.",
      en: "Tokens like “blue-500” or “light-gray”.",
    },
    esc: {
      pt: "Tokens como “fundo de superfície”, “texto de apoio” e “borda sutil”.",
      en: "Tokens like “surface background”, “supporting text” and “subtle border”.",
    },
    pq: {
      pt: "O tema escuro e a marca do cliente mudam o valor sem mudar o nome. Ninguém precisa reescrever a tela.",
      en: "The dark theme and the client’s brand change the value without changing the name. Nobody has to rewrite the screen.",
    },
  },
  {
    t: { pt: "Seguir a escala do Quasar", en: "Follow Quasar’s scale" },
    alt: {
      pt: "Criar uma escala própria de espaçamento.",
      en: "Create a custom spacing scale.",
    },
    esc: {
      pt: "Espaçamento e tipografia usam as classes que o time já conhecia. As sombras começaram assim e, na versão nova, ganharam uma escala própria de 4 níveis que funciona nos dois temas.",
      en: "Spacing and type use the classes the team already knew. Shadows started that way and, in the new version, got their own 4-level scale that works in both themes.",
    },
    pq: {
      pt: "Menos coisa nova para aprender e menos chance de cada dev usar um valor diferente. Num time pequeno, adoção vale mais que originalidade.",
      en: "Less to learn and less chance of each developer using a different value. In a small team, adoption matters more than originality.",
    },
  },
  {
    t: {
      pt: "Um Input só para vários tipos de campo",
      en: "One Input for many field types",
    },
    alt: {
      pt: "Um componente para cada tipo de campo, fiel ao Atomic Design “puro”.",
      en: "One component per field type, faithful to “pure” Atomic Design.",
    },
    esc: {
      pt: "Um Input cobre texto, senha, e-mail, número, telefone, URL, data, hora, busca e texto longo, com tamanhos, ícones, prefixo e sufixo.",
      en: "One Input covers text, password, email, number, phone, URL, date, time, search and long text, with sizes, icons, prefix and suffix.",
    },
    pq: {
      pt: "É uma peça só para manter e documentar. Usei o Atomic Design como forma de pensar, não como regra de pastas.",
      en: "It’s a single piece to maintain and document. I used Atomic Design as a way of thinking, not a folder rule.",
    },
  },
  {
    t: {
      pt: "Intenção em vez de cor solta",
      en: "Intent instead of loose colors",
    },
    alt: {
      pt: "Cada tela escolhe a cor do alerta ou do botão.",
      en: "Each screen picks the color of its alert or button.",
    },
    esc: {
      pt: "Componentes recebem “positive”, “warning” ou “negative” e resolvem a cor pelo token.",
      en: "Components take “positive”, “warning” or “negative” and resolve the color through the token.",
    },
    pq: {
      pt: "Um erro é vermelho em qualquer tela e qualquer cliente, sem ninguém escolher o tom (consistência e padrões, Nielsen).",
      en: "An error is red on every screen and for every client, with no one picking the shade (consistency and standards, Nielsen).",
    },
  },
  {
    t: {
      pt: "Uma intenção pinta o componente inteiro",
      en: "One intent paints the whole component",
    },
    alt: {
      pt: "Cada componente ter suas próprias props de cor de fundo, borda e texto.",
      en: "Giving each component its own background, border and text color props.",
    },
    esc: {
      pt: "O componente recebe só a intenção e ela vira uma cor local; fundo, borda, texto e o tom suave dos badges saem dela.",
      en: "The component only takes the intent, which becomes one local color; background, border, text and the soft badge tint all come from it.",
    },
    pq: {
      pt: "Adicionar um status novo é mudar um lugar só, e não existe badge verde com borda azul.",
      en: "Adding a new status means changing one place, and a green badge with a blue border can’t happen.",
    },
  },
  {
    t: {
      pt: "A tabela lembra cada pessoa",
      en: "The table remembers each person",
    },
    alt: {
      pt: "Mostrar sempre todas as colunas.",
      en: "Always show every column.",
    },
    esc: {
      pt: "Cada pessoa escolhe as colunas que vê e a escolha fica salva no navegador; as colunas essenciais ficam fixas.",
      en: "Each person picks which columns they see and the choice is saved in the browser; essential columns stay pinned.",
    },
    pq: {
      pt: "Quem atende vê uma coisa, quem gerencia vê outra, e ninguém perde o nome do registro escondendo coluna demais.",
      en: "Agents need one view and managers another, and nobody loses the record’s name by hiding too much.",
    },
  },
  {
    t: {
      pt: "Acessibilidade dentro do componente",
      en: "Accessibility inside the component",
    },
    alt: {
      pt: "Deixar contraste, rótulos e foco a cargo de quem monta a tela.",
      en: "Leave contrast, labels and focus up to whoever builds the screen.",
    },
    esc: {
      pt: "Botões, campos e alertas já saem com rótulo acessível, foco visível, estados de carregando e desabilitado e avisos que o leitor de tela anuncia. Status nunca depende só da cor: tem ícone ou texto junto.",
      en: "Buttons, fields and alerts ship with an accessible label, visible focus, loading and disabled states and alerts that screen readers announce. Status never relies on color alone: there is always an icon or text.",
    },
    pq: {
      pt: "O cuidado não pode depender de quem monta a tela. Na primeira versão, o contraste ainda dependia da cor: texto branco sobre a primária ficava em 1,8:1. Na versão nova, o próprio sistema escolhe a cor do texto e passa a garantir AA.",
      en: "Care can’t depend on whoever builds the screen. In the first version, contrast still depended on the color: white text on the primary sat at 1.8:1. In the new version, the system picks the text color itself and guarantees AA.",
    },
  },
];

const camadas = [
  {
    n: { pt: "Tokens", en: "Tokens" },
    d: {
      pt: "Cores, tipografia, raios e tempos num só lugar. A marca do cliente entra aqui.",
      en: "Colors, type, radii and timing in one place. The client’s brand enters here.",
    },
  },
  {
    n: { pt: "Variáveis CSS", en: "CSS variables" },
    d: {
      pt: "Os tokens viram variáveis na raiz. Ao trocar o tema, só 10 delas mudam (fundo, texto e borda). Para um cliente novo, mudam 2: as cores da marca.",
      en: "Tokens become root variables. Switching theme changes only 10 of them (background, text and border). A new client changes 2: the brand colors.",
    },
  },
  {
    n: { pt: "Ponte com o Quasar", en: "Bridge to Quasar" },
    d: {
      pt: "Cores e raios do framework apontam para as mesmas variáveis.",
      en: "The framework’s colors and radii point to the same variables.",
    },
  },
  {
    n: { pt: "Componentes App*", en: "App* components" },
    d: {
      pt: "Cada componente recebe uma intenção e resolve a cor pelo token.",
      en: "Each component takes an intent and resolves color through the token.",
    },
  },
];

const codigo = [
  {
    t: { pt: "Desenho que já nasce viável", en: "Design that ships as drawn" },
    d: {
      pt: "Cada componente desenhado no Figma já levava em conta o que o Vue e o Quasar fazem bem.",
      en: "Every component I drew in Figma already accounted for what Vue and Quasar do well.",
    },
  },
  {
    t: { pt: "Sem perda no handoff", en: "Nothing lost in handoff" },
    d: {
      pt: "Os 22 componentes validados no Figma com o Diretor de Tecnologia e o Suporte fui eu que construí. O que foi aprovado é o que foi para produção.",
      en: "I built the same 22 components validated in Figma with the CTO and Support. What was approved is what shipped.",
    },
  },
  {
    t: {
      pt: "Uma língua para design e dev",
      en: "One language for design and dev",
    },
    d: {
      pt: "O style guide mostra a equivalência entre token, classe do Quasar e variável CSS. Os tokens são tipados: quem monta a tela tem autocomplete com a descrição de cada um, e um token sem variável CSS ou sem classe nem compila.",
      en: "The style guide maps each token to its Quasar class and CSS variable. Tokens are typed: whoever builds a screen gets autocomplete with each token’s description, and a token missing its CSS variable or class won’t even compile.",
    },
  },
  {
    t: { pt: "IA para escalar a aplicação", en: "AI to scale the rollout" },
    d: {
      pt: "Com o padrão definido por mim, usei o Claude para refatorar as telas antigas para os novos componentes.",
      en: "With the standard I defined, I used Claude to refactor old screens into the new components.",
    },
  },
];

const processo = {
  intro: {
    pt: "O caminho em quatro passos, do pedido de “cara nova” até a versão que ainda vai ser lançada.",
    en: "The path in four steps, from the “fresh look” request to the version still to be launched.",
  },
  passos: [
    {
      t: { pt: "Diagnóstico", en: "Diagnosis" },
      fiz: {
        pt: "Agrupei as reclamações do Suporte, ouvi os devs e listei os componentes que já existiam.",
        en: "I grouped complaints from Support, listened to the developers and listed the components that already existed.",
      },
      vi: {
        pt: "A mesma ação tinha nomes e botões diferentes. Pediam uma cara nova, mas o que faltava era um padrão.",
        en: "The same action had different names and buttons. They asked for a fresh look, but what was missing was a standard.",
      },
      mudou: {
        pt: "Em vez de redesenhar tela por tela, desenhei um sistema.",
        en: "Instead of redesigning screen by screen, I designed a system.",
      },
    },
    {
      t: { pt: "Protótipos no Figma", en: "Figma prototypes" },
      fiz: {
        pt: "Levei os protótipos ao Diretor de Tecnologia e ao Suporte, em ciclos, até o consenso.",
        en: "I took the prototypes to the CTO and Support, in cycles, until we reached consensus.",
      },
      vi: {
        pt: "Os clientes já chegam com marca própria. Gerar paletas novas brigaria com ela.",
        en: "Clients arrive with their own brand. Generating new palettes would clash with it.",
      },
      mudou: {
        pt: "A cor da marca virou um token, e o resto do sistema se ajusta em volta dela.",
        en: "The brand color became a token, and the rest of the system adjusts around it.",
      },
    },
    {
      t: {
        pt: "Primeira versão, em produção",
        en: "First version, in production",
      },
      fiz: {
        pt: "Construí os 22 componentes e levei o sistema a todos os sites.",
        en: "I built the 22 components and brought the system to every site.",
      },
      vi: {
        pt: "A adoção travava por falta de tempo, componentes que faltavam e medo de engessar.",
        en: "Adoption stalled over lack of time, missing components and fear of losing flexibility.",
      },
      mudou: {
        pt: "Encurtei a documentação, abri um canal para pedir componentes e mostrei o ganho numa tela real.",
        en: "I shortened the documentation, opened a channel to request components and showed the gain on a real screen.",
      },
    },
    {
      t: {
        pt: "Versão nova, ainda não lançada",
        en: "New version, not yet launched",
      },
      fiz: {
        pt: "Revisei o contraste da primeira versão.",
        en: "I reviewed the contrast of the first version.",
      },
      vi: {
        pt: "Ele dependia da cor do cliente: texto branco sobre a primária ficava em 1,8:1.",
        en: "It depended on the client’s color: white text on the primary sat at 1.8:1.",
      },
      mudou: {
        pt: "O sistema passou a escolher a cor do texto. As 16 combinações que testei chegaram a 4,5:1 ou mais.",
        en: "The system now picks the text color. All 16 combinations I tested reached 4.5:1 or higher.",
      },
    },
  ],
};

export default function DesignSystem() {
  const { t } = useLang();
  return (
    <>
      <main id="conteudo" tabIndex={-1} className="caso">
        {/* ---------- abertura do case ---------- */}
        <header className="caso-topo">
          <div className="container">
            <p className="sobretitulo">
              Case 01 · Design System · DBX Tecnologia
            </p>
            <h1>
              {t(
                "Um Design System white label que ",
                "A white label Design System ",
              )}
              <em>{t("todo o time", "the whole team")}</em>
              {t(" adotou", " adopted")}
            </h1>
            <p className="caso-lead">
              {t(
                "Os sites da empresa tinham visuais, componentes e nomes diferentes. Desenhei e implementei um sistema único: cada cliente aplica a cor da própria marca e o sistema inteiro acompanha, sem perder a coerência.",
                "The company’s sites had different looks, components and names. I designed and built a single system: each client applies their own brand color and the whole system follows, staying consistent.",
              )}
            </p>
            <dl className="caso-meta">
              <div>
                <dt>{t("Meu papel", "My role")}</dt>
                <dd>
                  {t(
                    "Design e implementação, de ponta a ponta",
                    "End-to-end design and implementation",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Time", "Team")}</dt>
                <dd>
                  {t(
                    "Devs, Diretor de Tecnologia e Suporte",
                    "Developers, CTO and Support",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Prazo", "Timeline")}</dt>
                <dd>
                  {t(
                    "~1 mês para construir, ~2 para aplicar",
                    "~1 month to build, ~2 to roll out",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Ferramentas", "Tools")}</dt>
                <dd>Figma, Vue, Quasar, TypeScript</dd>
              </div>
            </dl>
          </div>
          <div className="container">
            <figure className="caso-capa">
              <Cursor nome="Maíse" className="capa-cursor-1" />
              <Cursor
                nome="Maggie"
                cor="oliva"
                pata
                className="capa-cursor-2"
              />
              <img
                src={img("ds/example-users-claro.webp")}
                alt={t(
                  "Tela de usuários feita só com peças do Design System: busca, filtros, tabela com status e paginação.",
                  "User screen built only from Design System pieces: search, filters, a table with status and pagination.",
                )}
              />
            </figure>
          </div>
        </header>

        <div className="container caso-corpo">
          {/* ---------- resumo ---------- */}
          <section className="caso-resumo" aria-labelledby="t-resumo" data-fade>
            <h2 id="t-resumo" className="sr-only">
              {t("Resumo", "Summary")}
            </h2>
            <div>
              <h3>{t("Problema", "Problem")}</h3>
              <p>
                {t(
                  "Sites da mesma empresa com visual, componentes e nomes diferentes. Retrabalho para o time e confusão para quem usava.",
                  "Sites from the same company with different looks, components and names. Rework for the team and confusion for users.",
                )}
              </p>
            </div>
            <div>
              <h3>{t("O que fiz", "What I did")}</h3>
              <p>
                {t(
                  "Ouvi o Suporte e os devs, auditei o que existia, desenhei no Figma e construí os tokens, os 22 componentes e os dois temas.",
                  "I listened to Support and developers, audited what existed, designed in Figma and built the tokens, 22 components and both themes.",
                )}
              </p>
            </div>
            <div>
              <h3>{t("Resultado", "Outcome")}</h3>
              <p>
                {t(
                  "Todos os sites no mesmo padrão e 100% dos devs usando. Pela minha estimativa, entregas de ~1 mês passaram a ~5 dias.",
                  "Every site on the same standard and 100% of developers using it. By my estimate, ~1 month deliveries came down to ~5 days.",
                )}
              </p>
            </div>
          </section>

          {/* ---------- processo ---------- */}
          <CaseProcesso {...processo}>
            <figure className="processo-versoes">
              <div>
                <div className="processo-versao">
                  <span className="processo-botao" aria-hidden="true">
                    {t("Salvar", "Save")}
                  </span>
                  <p>
                    <b>{t("Primeira versão: 1,8:1", "First version: 1.8:1")}</b>
                    {t("texto sempre branco", "text always white")}
                  </p>
                </div>
                <div className="processo-versao">
                  <span className="processo-botao nova" aria-hidden="true">
                    {t("Salvar", "Save")}
                  </span>
                  <p>
                    <b>{t("Versão nova: 7,8:1", "New version: 7.8:1")}</b>
                    {t(
                      "o sistema escolhe a cor do texto",
                      "the system picks the text color",
                    )}
                  </p>
                </div>
              </div>
              <figcaption>
                {t(
                  "Recriação minha, com a mesma cor de marca nas duas versões.",
                  "My own recreation, with the same brand color in both versions.",
                )}
              </figcaption>
            </figure>
          </CaseProcesso>

          {/* ---------- 1 contexto ---------- */}
          <section className="bloco" aria-labelledby="t-contexto" data-fade>
            <div className="bloco-rotulo">
              <span>01</span>
              {t("Contexto", "Context")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-contexto">
                {t("Um pedido de ", "A request for a ")}
                <em>{t("“cara nova”", "“fresh look”")}</em>
                {t(" que escondia três problemas", " hiding three problems")}
              </h2>
              <p>
                {t(
                  "O pedido chegou a mim pelo Diretor de Tecnologia: os clientes white label queriam um sistema com visual atualizado. Antes de desenhar qualquer tela, separei o que estava em jogo para cada lado.",
                  "The request reached me through the CTO: white label clients wanted a refreshed system. Before drawing any screen, I separated what was at stake for each side.",
                )}
              </p>
              <div className="tres">
                {objetivos.map((o) => (
                  <div key={o.t.pt}>
                    <h3>{t(o.t)}</h3>
                    <p>{t(o.d)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- 2 restrições ---------- */}
          <section className="bloco" aria-labelledby="t-restricoes" data-fade>
            <div className="bloco-rotulo">
              <span>02</span>
              {t("Restrições", "Constraints")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-restricoes">
                {t(
                  "O que o sistema precisava respeitar",
                  "What the system had to respect",
                )}
              </h2>
              <ul className="restricoes">
                {restricoes.map((r) => (
                  <li key={r.pt}>{t(r)}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* ---------- 3 investigação ---------- */}
          <section className="bloco" aria-labelledby="t-investigacao" data-fade>
            <div className="bloco-rotulo">
              <span>03</span>
              {t("Investigação", "Research")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-investigacao">
                {t(
                  "Sem acesso aos usuários, fui a ",
                  "With no access to users, I went to ",
                )}
                <em>
                  {t("quem os ouvia todo dia", "whoever heard them daily")}
                </em>
              </h2>
              <p>
                {t(
                  "Trabalhei com o time de Suporte e agrupei reclamações e dúvidas para achar padrões. Também ouvi os desenvolvedores, que são os usuários internos de um design system, e fiz um inventário dos componentes que já existiam.",
                  "I worked with the Support team and grouped complaints and questions to find patterns. I also listened to developers, who are a design system’s internal users, and inventoried the components that already existed.",
                )}
              </p>
              <div className="achados">
                {achados.map((a) => (
                  <div key={a.t.pt}>
                    <h3>{t(a.t)}</h3>
                    <p>{t(a.d)}</p>
                  </div>
                ))}
              </div>
              <p className="nota-lateral">
                {t(
                  "Validei os protótipos no Figma em ciclos com o Diretor de Tecnologia e o Suporte até chegarmos a um consenso, antes de escrever o primeiro componente.",
                  "I validated the Figma prototypes in cycles with the CTO and Support until we reached consensus, before writing the first component.",
                )}
              </p>
            </div>
          </section>

          {/* ---------- 4 decisões ---------- */}
          <section className="bloco" aria-labelledby="t-decisoes" data-fade>
            <div className="bloco-rotulo">
              <span>04</span>
              {t("Decisões", "Decisions")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-decisoes">
                {t("Oito escolhas e ", "Eight choices and ")}
                <em>{t("o que deixei de lado", "what I set aside")}</em>
              </h2>
              <ol className="decisoes-lista">
                {decisoes.map((d, i) => (
                  <li key={d.t.pt}>
                    <h3>
                      <span aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {t(d.t)}
                    </h3>
                    <dl>
                      <div className="alt">
                        <dt>{t("Considerei", "Considered")}</dt>
                        <dd>{t(d.alt)}</dd>
                      </div>
                      <div className="esc">
                        <dt>{t("Escolhi", "Chose")}</dt>
                        <dd>{t(d.esc)}</dd>
                      </div>
                      <div className="pq">
                        <dt>{t("Por quê", "Why")}</dt>
                        <dd>{t(d.pq)}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- 5 como funciona ---------- */}
          <section className="bloco" aria-labelledby="t-arquitetura" data-fade>
            <div className="bloco-rotulo">
              <span>05</span>
              {t("Arquitetura", "Architecture")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-arquitetura">
                {t(
                  "Quatro camadas, e a marca só entra na primeira",
                  "Four layers, and the brand only enters the first",
                )}
              </h2>
              <ol className="camadas-lista">
                {camadas.map((c, i) => (
                  <li key={c.n.pt}>
                    <span>{i + 1}</span>
                    <b>{t(c.n)}</b>
                    <p>{t(c.d)}</p>
                  </li>
                ))}
              </ol>
              <dl className="camadas-numeros">
                {[
                  ["22", t("componentes", "components")],
                  ["16", t("papéis de cor", "color roles")],
                  ["2", t("temas", "themes")],
                  ["6", t("espaçamentos", "spacing steps")],
                  ["7", t("raios", "radii")],
                  ["7", t("tamanhos de fonte", "font sizes")],
                ].map(([v, r]) => (
                  <div key={r}>
                    <dt>{r}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>

        {/* ---------- 6 entrega (largo) ---------- */}
        <section className="entrega" aria-labelledby="t-entrega" data-fade>
          <div className="container">
            <div className="bloco-rotulo">
              <span>06</span>
              {t("Entrega", "Delivery")}
            </div>
            <h2 id="t-entrega">
              {t(
                "Telas reais, feitas só com peças do sistema",
                "Real screens, built only from system pieces",
              )}
            </h2>
            <p className="caso-lead">
              {t(
                "Exemplos da versão nova do style guide, pronta e ainda não lançada, com dados fictícios. Troque de tela, de tema e de cor da marca, ou abra um componente por vez.",
                "Examples from the new version of the style guide, ready and not yet launched, with dummy data. Switch screens, themes and brand color, or open one component at a time.",
              )}
            </p>
            <TelasReais />
            <div className="entrega-comp">
              <Componentes />
            </div>
          </div>
        </section>

        <div className="container caso-corpo">
          {/* ---------- 7 design + código ---------- */}
          <section className="bloco" aria-labelledby="t-codigo" data-fade>
            <div className="bloco-rotulo">
              <span>07</span>
              {t("Design + código", "Design + code")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-codigo">
                {t(
                  "Por que ter os dois lados na mesma pessoa mudou o resultado",
                  "Why having both sides in one person changed the outcome",
                )}
              </h2>
              <div className="duas-col">
                {codigo.map((c) => (
                  <div key={c.t.pt}>
                    <h3>{t(c.t)}</h3>
                    <p>{t(c.d)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- 8 resultado ---------- */}
          <section className="bloco" aria-labelledby="t-resultado" data-fade>
            <div className="bloco-rotulo">
              <span>08</span>
              {t("Resultado", "Outcome")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-resultado">
                {t("O que foi ", "What was ")}
                <em>{t("medido", "measured")}</em>
                {t(" e o que é estimativa", " and what is an estimate")}
              </h2>
              <div className="numeros-caso">
                <div className="medido">
                  <span className="selo-tipo">{t("medido", "measured")}</span>
                  <b>22</b>
                  <p>
                    {t(
                      "componentes, com tema claro e escuro",
                      "components, with light and dark themes",
                    )}
                  </p>
                </div>
                <div className="medido">
                  <span className="selo-tipo">{t("medido", "measured")}</span>
                  <b>100%</b>
                  <p>
                    {t(
                      "dos devs do time usando o sistema",
                      "of the team’s developers using the system",
                    )}
                  </p>
                </div>
                <div className="medido">
                  <span className="selo-tipo">{t("medido", "measured")}</span>
                  <b>~2 {t("meses", "months")}</b>
                  <p>
                    {t(
                      "para levar o sistema a todos os sites",
                      "to bring the system to every site",
                    )}
                  </p>
                </div>
                <div className="estimado">
                  <span className="selo-tipo">
                    {t("estimativa", "estimate")}
                  </span>
                  <b>
                    ~1 {t("mês", "month")} → ~5 {t("dias", "days")}
                  </b>
                  <p>
                    {t(
                      "por entrega de interface, com um dev só. Não foi medido.",
                      "per interface delivery, with a single developer. Not measured.",
                    )}
                  </p>
                </div>
              </div>
              <p>
                {t(
                  "As reclamações sobre a interface diminuíram, assim como o retrabalho e os bugs visuais, porque o time passou a usar componentes prontos e documentados.",
                  "Interface complaints went down, along with rework and visual bugs, because the team started using ready, documented components.",
                )}
              </p>
              <aside className="aprendizado">
                <h3>
                  {t("O que eu faria diferente", "What I’d do differently")}
                </h3>
                <p>
                  {t(
                    "Definiria as métricas antes de começar: tempo para montar uma tela nova, bugs visuais registrados no Git e reclamações de interface por mês no Suporte. Assim o antes e o depois viram números, não impressão. Também teria checado os tokens desde o início: na primeira versão dava para usar uma variável que não existia e só perceber olhando a tela.",
                    "I’d set the metrics before starting: time to build a new screen, visual bugs logged in Git and interface complaints per month to Support. That way before and after become numbers, not impressions. I’d also add an automated token check: today you can use a variable that doesn’t exist and only notice by looking at the screen.",
                  )}
                </p>
              </aside>
            </div>
          </section>

          {/* ---------- 9 próximo passo ---------- */}
          <section className="bloco" aria-labelledby="t-proximo" data-fade>
            <div className="bloco-rotulo">
              <span>09</span>
              {t("Versão nova", "New version")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-proximo">
                {t(
                  "O cliente escolhe a cor e o sistema cuida do contraste",
                  "The client picks the color and the system handles contrast",
                )}
              </h2>
              <p>
                {t(
                  "Na versão em produção, o cliente escolhe as cores e recebe a recomendação de cuidar do contraste. Na versão nova, pronta e ainda não lançada, o cliente escolhe a primária e a secundária e o sistema faz o resto: escolhe a cor do texto sobre cada uma, cria uma versão para texto e links quando a cor é clara demais e aproxima o tom das cores de status ao da marca. Testei as 8 paletas de exemplo do style guide nos dois temas e as 16 combinações ficaram com contraste igual ou acima de 4,5:1. O protótipo abaixo é uma recriação minha da ideia.",
                  "In the version in production, clients pick their colors and are advised to mind the contrast. In the new version, ready and not yet launched, clients pick a primary and a secondary color and the system does the rest: it picks the text color on each one, creates a text and link version when the color is too light, and pulls the status colors toward the brand’s hue. I tested the style guide’s 8 sample palettes in both themes, and all 16 combinations reached a contrast of 4.5:1 or higher. The prototype below is my own recreation of the idea.",
                )}
              </p>
              <p>
                {t(
                  "A versão nova também passa de 16 para 30 tokens de cor por tema, ganha sombras em 4 níveis, movimento e grid como tokens, e traz 8 regras de interação que toda tela segue, como “remover oferece desfazer” e “tudo funciona pelo teclado”.",
                  "The new version also goes from 16 to 30 color tokens per theme, adds 4-level shadows, motion and grid as tokens, and brings 8 interaction rules every screen follows, such as “removing offers undo” and “everything works from the keyboard”.",
                )}
              </p>
            </div>
          </section>
          <div className="demo-largo">
            <WhiteLabelDemo />
          </div>
          <p className="caso-fonte">
            {t(
              "As telas são da versão nova do style guide, pronta e ainda não lançada, com dados fictícios. O código é da empresa e não está aqui: o diagrama e o protótipo são recriações minhas.",
              "Screens come from the new version of the style guide, ready and not yet launched, with dummy data. The code belongs to the company and isn’t here: the diagram and prototype are my own recreations.",
            )}
          </p>
        </div>
      </main>
      <CaseNav />
      <CaseFooter id="design-system" className="rodape" />
    </>
  );
}
