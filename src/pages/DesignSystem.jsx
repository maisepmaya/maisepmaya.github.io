import WhiteLabelDemo from "../components/WhiteLabelDemo.jsx";
import CaseFooter from "../components/CaseFooter.jsx";
import CaseNav from "../components/CaseNav.jsx";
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
      pt: "Éramos 4 devs. Sem padrão, cada tela era refeita do zero, com retrabalho e bugs visuais. O objetivo era entregar mais rápido com o mesmo time.",
      en: "We were 4 developers. With no standard, every screen was rebuilt from scratch, with rework and visual bugs. The goal was to ship faster with the same team.",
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
    pt: "Time de 4 devs, que precisava continuar entregando.",
    en: "A team of 4 developers who had to keep shipping.",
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
      pt: "A cor da marca entra como token e o sistema garante a legibilidade em volta dela.",
      en: "The brand color comes in as a token and the system ensures legibility around it.",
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
      pt: "Espaçamento, sombras e tipografia usam as classes que o time já conhecia.",
      en: "Spacing, shadows and type use the classes the team already knew.",
    },
    pq: {
      pt: "Menos coisa nova para aprender e menos chance de cada dev usar um valor diferente. Num time de 4, adoção vale mais que originalidade.",
      en: "Less to learn and less chance of each developer using a different value. In a team of 4, adoption matters more than originality.",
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
      pt: "Um Input cobre texto, senha, e-mail, número, telefone, data, hora, busca e arquivo, com tamanhos, ícones, prefixo e sufixo.",
      en: "One Input covers text, password, email, number, phone, date, time, search and file, with sizes, icons, prefix and suffix.",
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
      pt: "Acessibilidade dentro do componente",
      en: "Accessibility inside the component",
    },
    alt: {
      pt: "Deixar contraste, rótulos e foco a cargo de quem monta a tela.",
      en: "Leave contrast, labels and focus up to whoever builds the screen.",
    },
    esc: {
      pt: "Botões já saem com rótulo acessível, foco visível e estados de carregando e desabilitado. Nenhuma informação depende só da cor.",
      en: "Buttons ship with an accessible label, visible focus and loading and disabled states. No information relies on color alone.",
    },
    pq: {
      pt: "O cuidado não pode depender da boa vontade de quem usa. WCAG AA vira o padrão, não a exceção.",
      en: "Care can’t depend on whoever uses it. WCAG AA becomes the default, not the exception.",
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
      pt: "Os tokens viram variáveis na raiz e trocam sozinhos entre claro e escuro.",
      en: "Tokens become root variables and switch on their own between light and dark.",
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
      pt: "O style guide mostra a equivalência entre token, classe do Quasar e variável CSS.",
      en: "The style guide maps each token to its Quasar class and CSS variable.",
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
                    "4 devs, Diretor de Tecnologia e Suporte",
                    "4 developers, CTO and Support",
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
                {t("Seis escolhas e ", "Six choices and ")}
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
                "Exemplos do próprio style guide, com dados fictícios. Troque de tela, de tema e de cor da marca, ou abra um componente por vez.",
                "Examples from the style guide itself, with dummy data. Switch screens, themes and brand color, or open one component at a time.",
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
                      "dos 4 devs do time usando o sistema",
                      "of the team’s 4 developers using the system",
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
                    "Definiria as métricas antes de começar: tempo para montar uma tela nova, bugs visuais registrados no Git e reclamações de interface por mês no Suporte. Assim o antes e o depois viram números, não impressão.",
                    "I’d set the metrics before starting: time to build a new screen, visual bugs logged in Git and interface complaints per month to Support. That way before and after become numbers, not impressions.",
                  )}
                </p>
              </aside>
            </div>
          </section>

          {/* ---------- 9 próximo passo ---------- */}
          <section className="bloco" aria-labelledby="t-proximo" data-fade>
            <div className="bloco-rotulo">
              <span>09</span>
              {t("Próximo passo", "Next step")}
            </div>
            <div className="bloco-conteudo">
              <h2 id="t-proximo">
                {t(
                  "O cliente escolhe uma cor e o sistema cuida do contraste",
                  "The client picks one color and the system handles contrast",
                )}
              </h2>
              <p>
                {t(
                  "Hoje o cliente escolhe as cores e recebe a recomendação de cuidar do contraste. A proposta é ele escolher uma cor só: a escala de tons, as cores de apoio e a cor do texto seriam geradas pelo sistema, sempre com contraste AA. Este protótipo, recriado por mim, mostra como seria.",
                  "Today clients pick their colors and are advised to mind the contrast. The proposal is picking just one color: the tonal scale, supporting colors and text color would be generated by the system, always with AA contrast. This prototype, which I recreated, shows how it would work.",
                )}
              </p>
            </div>
          </section>
          <div className="demo-largo">
            <WhiteLabelDemo />
          </div>
          <p className="caso-fonte">
            {t(
              "As telas são do style guide, com dados fictícios. O código é da empresa e não está aqui: o diagrama e o protótipo são recriações minhas.",
              "Screens come from the style guide, with dummy data. The code belongs to the company and isn’t here: the diagram and prototype are my own recreations.",
            )}
          </p>
        </div>
      </main>
      <CaseNav />
      <CaseFooter id="design-system" className="rodape" />
    </>
  );
}
