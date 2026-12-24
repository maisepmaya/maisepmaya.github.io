import { useEffect, useRef, useState } from "react";
import CopiarEmail from "../components/CopiarEmail.jsx";
import Descola from "../components/Descola.jsx";
import Gata from "../components/Gata.jsx";
import Sequestro from "../components/Sequestro.jsx";
import { img, CURRICULOS } from "../lib/asset.js";
import { principais, outrosCases } from "../data/cases.js";
import { useLang } from "../lib/i18n.jsx";
import { calmo } from "../lib/calmo.js";
import { track } from "../lib/analytics.js";
import "../styles/home.css";

const EMAIL = "maisepmaya@gmail.com";
const rc = (n) => img(`recortes/${n}.webp`);
const r2 = (n) => img(`r2/${n}.webp`);
// Onde ficam os olhos recortados da foto (ver components/Gata.jsx)
const OLHOS_SIAMESA = [
  {
    src: img("r3/olho-azul-1.webp"),
    x: 22.6,
    y: 40.8,
    w: 12.4,
    h: 9.6,
    iris: 118,
  },
  {
    src: img("r3/olho-azul-2.webp"),
    x: 54.9,
    y: 46.9,
    w: 14.4,
    h: 10.1,
    iris: 118,
  },
];
// Clicar no papel dá uma balançadinha, como quem encosta num mural
const balanca = (e) => {
  if (calmo() || !getSelection().isCollapsed) return;
  e.currentTarget.animate(
    {
      transform: [
        "none",
        "rotate(0.9deg)",
        "rotate(-0.6deg)",
        "rotate(0.3deg)",
        "none",
      ],
    },
    { duration: 420, easing: "ease-out" },
  );
};
// altura da tela (0 a 1) em que o projeto entra em foco ao rolar
const FOCO = 0.52;

const abrir = (id) => () => track("case_opened", { case: id });

function Terminal() {
  const { t } = useLang();
  const palavras = [
    "UI/UX",
    t("design system", "design system"),
    "front-end",
    "back-end",
    "fullstack",
    t("acessível", "accessible"),
  ];
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const calmo =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-calmo");
    if (calmo) {
      setTxt(palavras[0]);
      return;
    }
    // embaralha: cada palavra nasce de caracteres aleatórios que vão
    // se acertando da esquerda para a direita
    const SINAIS = "#$%&*+=/\\<>_01█▓▒░";
    const sorteia = () => SINAIS[Math.floor(Math.random() * SINAIS.length)];
    let i = 0,
      quadro = 0,
      id;
    const passo = () => {
      // o modo calmo pode ser ligado depois (ou só agora pelo painel)
      if (document.documentElement.classList.contains("a11y-calmo")) {
        setTxt(palavras[0]);
        return;
      }
      const p = palavras[i % palavras.length];
      const certos = Math.floor(quadro / 2);
      setTxt(
        [...p]
          .map((c, k) => (k < certos || c === " " ? c : sorteia()))
          .join(""),
      );
      quadro++;
      if (certos >= p.length) {
        quadro = 0;
        i++;
        id = setTimeout(passo, 1700);
      } else id = setTimeout(passo, 55);
    };
    id = setTimeout(passo, 600);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);
  return (
    <svg className="terminal" viewBox="0 0 421 347" aria-hidden="true">
      <g transform="matrix(0.8 -0.1 0.1 1 100 29)">
        <text x="16" y="46">
          C:\&gt;
        </text>
        <text x="16" y="78">
          {txt}
          <tspan className="caret">_</tspan>
        </text>
      </g>
    </svg>
  );
}

function Mancha() {
  const [calmo, setCalmo] = useState(false);
  useEffect(() => {
    setCalmo(
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.classList.contains("a11y-calmo"),
    );
  }, []);
  return (
    <img
      className="cl-fumaca"
      src={r2(calmo ? "fumaca-parada" : "fumaca")}
      alt=""
    />
  );
}

function Colagem() {
  const ref = useRef(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const el = ref.current;
    if (!el || mq.matches || !matchMedia("(pointer: fine)").matches) return;
    let quadro = 0;
    let mouse;
    // no máximo uma vez por quadro, e só com a colagem na tela
    const aplica = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.setProperty(
        "--mx",
        ((mouse.x - r.left) / r.width - 0.5).toFixed(3),
      );
      el.style.setProperty(
        "--my",
        ((mouse.y - r.top) / r.height - 0.5).toFixed(3),
      );
    };
    const mover = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      if (!quadro) quadro = requestAnimationFrame(aplica);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("pointermove", mover);
    };
  }, []);
  // a estrela e a borboleta se mexem só no começo; depois descansam
  // e voltam quando o mouse passa pela colagem (o título fica com o foco)
  useEffect(() => {
    const id = setTimeout(() => ref.current?.classList.add("quieta"), 8000);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className="colagem" ref={ref} aria-hidden="true">
      <Mancha />
      <img className="cl-mao-cima" src={img("r3/mao-cima-tinta.webp")} alt="" />
      <img
        className="cl-mao-baixo"
        src={img("r3/mao-baixo-tinta.webp")}
        alt=""
      />
      <div className="cl-pc">
        <img src={r2("computador-limpo")} alt="" />
        <Terminal />
      </div>
      <img className="cl-estrela8" src={r2("estrela-8")} alt="" />
      <img className="cl-borboleta" src={r2("borboleta")} alt="" />
      <Descola
        className="cl-estrela-lima boil"
        src={r2("estrela-lima")}
        peel={0.55}
      />
    </div>
  );
}

function MiniAgentes() {
  const { t } = useLang();
  const blocos = [
    { n: 1, nome: t("Gatilho", "Trigger") },
    { n: 2, nome: t("Instruções", "Instructions") },
    {
      n: 3,
      nome: t("Ação", "Action"),
      aviso: t("Falta escolher o funil", "Pick a pipeline first"),
    },
  ];
  return (
    <div className="mini-ag" aria-hidden="true">
      {blocos.map((b) => (
        <div
          key={b.n}
          className={`mini-ag-bloco ${b.aviso ? "com-aviso" : ""}`}
        >
          <span className="mini-ag-n">{b.n}</span>
          <b>{b.nome}</b>
          {b.aviso && <em>{b.aviso}</em>}
        </div>
      ))}
    </div>
  );
}

function Formulario() {
  const { t } = useLang();
  const [erros, setErros] = useState({});
  const [certos, setCertos] = useState({});
  const [status, setStatus] = useState("");
  const regras = {
    nome: (v) => (v ? "" : t("Me conta seu nome.", "Tell me your name.")),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : t("Esse e-mail parece incompleto.", "That email looks incomplete."),
    mensagem: (v) =>
      v ? "" : t("Escreve pelo menos um oi.", "Write at least a hello."),
  };
  // confere um campo: ao sair dele (se tiver algo escrito) e, enquanto
  // estiver com erro, a cada tecla, para o aviso sumir assim que corrigir
  const confere = (campo, valor) => {
    const erro = regras[campo](valor.trim());
    setErros((e) => {
      const n = { ...e };
      if (erro) n[campo] = erro;
      else delete n[campo];
      if (!Object.keys(n).length) setStatus("");
      return n;
    });
    setCertos((c) => ({ ...c, [campo]: !erro }));
  };
  const aoSair = (campo) => (e) => {
    if (e.target.value.trim()) confere(campo, e.target.value);
  };
  const aoDigitar = (campo) => (e) => {
    const v = e.target.value.trim();
    // com um tanto já escrito e certo, confere sem esperar sair do campo
    const pronto = v.length > 9 && !regras[campo](v);
    if (erros[campo] || certos[campo] || pronto) confere(campo, v);
  };
  const enviar = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") || "").trim();
    const email = String(f.get("email") || "").trim();
    const msg = String(f.get("mensagem") || "").trim();
    const novos = {};
    if (!nome) novos.nome = t("Me conta seu nome.", "Tell me your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      novos.email = t(
        "Esse e-mail parece incompleto.",
        "That email looks incomplete.",
      );
    if (!msg)
      novos.mensagem = t(
        "Escreve pelo menos um oi.",
        "Write at least a hello.",
      );
    setErros(novos);
    const n = Object.keys(novos).length;
    setStatus(
      n
        ? t(
            `Falta ajustar ${n === 1 ? "1 campo" : n + " campos"}.`,
            `${n === 1 ? "1 field needs" : n + " fields need"} fixing.`,
          )
        : t(
            "Abrindo o seu app de e-mail com a mensagem pronta…",
            "Opening your email app with the message ready…",
          ),
    );
    if (n) {
      e.currentTarget
        .querySelector(`[name="${Object.keys(novos)[0]}"]`)
        ?.focus();
      return;
    }
    track("contact_form", {});
    const assunto = encodeURIComponent(
      t(`Oi, Maíse! Aqui é ${nome}`, `Hi Maíse, it's ${nome}`),
    );
    const corpo = encodeURIComponent(`${msg}\n\n${nome} · ${email}`);
    location.href = `mailto:${EMAIL}?subject=${assunto}&body=${corpo}`;
  };
  const campo = (nome, rotulo, tipo = "text", area = false) => (
    <div
      className={`fcampo ${erros[nome] ? "com-erro" : certos[nome] ? "certo" : ""}`}
    >
      <label htmlFor={`f-${nome}`}>{rotulo}</label>
      {area ? (
        <textarea
          id={`f-${nome}`}
          name={nome}
          rows="4"
          onBlur={aoSair(nome)}
          onInput={aoDigitar(nome)}
          aria-invalid={!!erros[nome]}
          aria-describedby={erros[nome] ? `e-${nome}` : undefined}
        />
      ) : (
        <input
          id={`f-${nome}`}
          name={nome}
          type={tipo}
          autoComplete={nome === "nome" ? "name" : "email"}
          onBlur={aoSair(nome)}
          onInput={aoDigitar(nome)}
          aria-invalid={!!erros[nome]}
          aria-describedby={erros[nome] ? `e-${nome}` : undefined}
        />
      )}
      {erros[nome] && (
        <p className="erro" id={`e-${nome}`}>
          {erros[nome]}
        </p>
      )}
    </div>
  );
  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {certos.nome && certos.email && certos.mensagem && (
        <img
          loading="lazy"
          className="form-recorte"
          src={img("r3/carinha.webp")}
          alt=""
          aria-hidden="true"
        />
      )}
      {campo("nome", t("Seu nome", "Your name"))}
      {campo("email", t("Seu e-mail", "Your email"), "email")}
      {campo("mensagem", t("Mensagem", "Message"), "text", true)}
      <button type="submit" className="botao-preto">
        {t("Enviar", "Send")} <span aria-hidden="true">→</span>
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
      <p className="form-dica">
        {t(
          "Ao enviar, seu app de e-mail abre com a mensagem pronta.",
          "Sending opens your email app with the message ready.",
        )}
      </p>
    </form>
  );
}

export default function Home() {
  const { lang, t } = useLang();
  const [ativo, setAtivo] = useState(0);
  const lista = useRef(null);

  const pilha = useRef(null);

  // ao rolar, entra em foco o projeto mais perto do meio da tela
  useEffect(() => {
    const el = lista.current;
    const larga = matchMedia("(min-width: 961px)");
    let quadro = 0;
    const escolhe = () => {
      quadro = 0;
      if (!larga.matches || el.querySelector(":focus-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const longe = [...el.children].map((li) => {
        const c = li.getBoundingClientRect();
        return Math.abs(c.top + c.height / 2 - window.innerHeight * FOCO);
      });
      setAtivo(longe.indexOf(Math.min(...longe)));
    };
    const rolou = () => {
      if (!quadro) quadro = requestAnimationFrame(escolhe);
    };
    window.addEventListener("scroll", rolou, { passive: true });
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", rolou);
    };
  }, []);

  // a mão vai até o projeto em foco, sem passar do fim da lista
  useEffect(() => {
    const el = pilha.current;
    const mesa = el.parentElement;
    const alinha = () => {
      const item = lista.current.children[ativo].getBoundingClientRect();
      const m = mesa.getBoundingClientRect();
      const meio = item.top + item.height / 2 - m.top;
      const fim = m.height - el.offsetHeight;
      const y = Math.max(0, Math.min(fim, meio - el.offsetHeight / 2));
      el.style.setProperty("--pilha-y", `${Math.round(y)}px`);
    };
    alinha();
    const ro = new ResizeObserver(alinha);
    ro.observe(mesa);
    return () => ro.disconnect();
  }, [ativo]);

  const habilidades = [
    {
      titulo: t("UX e produto", "UX and product"),
      texto: t(
        "Do problema à tela: ouço quem fala com o usuário, priorizo por impacto e esforço e entrego em etapas.",
        "From problem to screen: I listen to whoever talks to users, prioritize by impact and effort, and ship in stages.",
      ),
    },
    {
      titulo: t("UI e Design System", "UI & Design System"),
      texto: t(
        "Telas acessíveis e componentes que o time usa de verdade.",
        "Accessible screens and components the team actually uses.",
      ),
    },
    {
      titulo: "Fullstack",
      texto: t(
        "Front: React, Vue e TypeScript. Back: Node, NestJS e PostgreSQL.",
        "Front: React, Vue and TypeScript. Back: Node, NestJS and PostgreSQL.",
      ),
    },
  ];

  // textos dos cards ficam em src/data/cases.js; aqui só a imagem de capa
  const capas = {
    "design-system": (
      <img
        src={img("ds/example-users-claro.webp")}
        alt={t(
          "Tela de lista de usuários feita só com componentes do Design System.",
          "User list screen built only from Design System components.",
        )}
        loading="lazy"
      />
    ),
    "construtor-agentes": <MiniAgentes />,
    kibo: (
      <img
        src={img("kibo-prancha.png")}
        alt={t(
          "Prancha de comunicação do Kibo, com pictogramas.",
          "Kibo communication board with pictograms.",
        )}
        loading="lazy"
      />
    ),
    hordamaster: (
      <img
        src={img("horda/home.webp")}
        alt={t("Tela inicial do HordaMaster.", "HordaMaster home screen.")}
        loading="lazy"
      />
    ),
  };
  // legenda escrita à mão embaixo de cada foto da pilha
  const legendas = {
    "design-system": "Design System",
    "construtor-agentes": t("Agentes de IA", "AI agents"),
    kibo: "Kibo",
    hordamaster: "HordaMaster",
  };
  const destaques = principais.map((c) => ({
    id: c.id,
    titulo: t(c.card.titulo),
    papel: t(c.card.papel),
    resumo: t(c.card.resumo),
    fatos: c.card.fatos.map((f) => [t(f.v), t(f.r)]),
    capa: capas[c.id],
    fundo: c.card.fundo,
  }));
  // cases que saíram dos destaques abrem a própria página;
  // os demais são links externos ou só texto
  const outros = [
    ...outrosCases.map((c) => ({
      id: c.id,
      titulo: t(c.curto),
      sub: t(c.outro.sub),
      lugar: t(c.outro.lugar),
      icone: c.outro.icone,
      interno: `#${c.id}`,
    })),
    {
      id: "microdigo",
      titulo: "Microdigo Code",
      sub: t(
        "Front-end React de uma plataforma de ensino de STEM, com acessibilidade validada com pessoas com deficiência.",
        "React front-end for a STEM learning platform, with accessibility validated with disabled users.",
      ),
      lugar: "Digo Maker",
      icone: "estrela-verde",
    },
    {
      id: "atari",
      titulo: "SUPER Atari Conquest",
      sub: t(
        "Jogo em Unity feito em equipe de 4 para a competição UniGames 2023.",
        "Unity game made by a team of 4 for the UniGames 2023 contest.",
      ),
      lugar: "itch.io",
      icone: "gato-pixel",
      href: "https://maisemaya.itch.io/super-atari-conquest",
      site: "itch.io",
    },
  ];

  const redes = [
    {
      id: "linkedin",
      nome: "LinkedIn",
      href: "https://www.linkedin.com/in/maisemaya/",
      novaAba: true,
    },
    {
      id: "github",
      nome: "GitHub",
      href: "https://github.com/maisepmaya",
      novaAba: true,
    },
    {
      id: "itchio",
      nome: "itch.io",
      href: "https://maisemaya.itch.io",
      novaAba: true,
    },
    ...CURRICULOS.map((c) => ({
      id: `cv-${c.id}`,
      icone: "cv",
      versao: c.id,
      nome: t(c.curto),
      // o nome curto cabe no ícone; o leitor de tela ouve o completo
      detalhe: ` (${t("currículo de", "résumé,")} ${t(c.nome)}, PDF)`,
      href: c[lang],
    })),
  ];

  return (
    <>
      <main id="conteudo" tabIndex={-1} className="home">
        {/* ---------- abertura ---------- */}
        <section className="abertura" aria-labelledby="titulo">
          <div className="container abertura-grade">
            <div className="abertura-texto">
              <p className="sobretitulo">
                {t(
                  "// product designer ui/ux + fullstack · recife",
                  "// ui/ux product designer + fullstack · recife",
                )}
              </p>
              <h1 id="titulo" className="titulo-abertura">
                {t("Desenho produtos que ", "I design products that ")}
                <strong className="marca">
                  {t("ninguém precisa pensar", "nobody has to think about")}
                </strong>
                {t(" para usar", " to use")}
                <span className="ponto">.</span>
              </h1>
              <p className="abertura-lead">
                {t(
                  "Sou Maíse, Product Designer UI/UX e desenvolvedora fullstack, com mais de 4 anos entre o Figma e o código. Pesquiso, desenho e construo do banco de dados à interface: design systems, ferramentas com IA e telas acessíveis.",
                  "I’m Maíse, a UI/UX Product Designer and fullstack developer with 4+ years between Figma and code. I research, design and build from the database to the interface: design systems, AI tools and accessible screens.",
                )}
              </p>
              <div className="acoes">
                <a className="botao-preto" href="#contato">
                  {t("Contato", "Contact")}
                </a>
                <a className="link-sublinhado" href="#trabalho">
                  {t("ver projetos", "see projects")}{" "}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <Colagem />
          </div>
        </section>

        {/* ---------- projetos ---------- */}
        <section id="trabalho" className="projetos" aria-labelledby="t-proj">
          <img
            loading="lazy"
            className="rasgo-topo rasgo-pendurado"
            src={img("r3/rasgo-creme-papel.webp")}
            alt=""
            aria-hidden="true"
          />
          <Descola
            className="pj-estrela-rosa boil"
            src={r2("estrela-4-rosa")}
            peel={0.5}
          />
          <div className="container pj-mesa">
            <div className="pj-coluna">
              <h2 id="t-proj" className="titulo-proj barrio" data-revela>
                <span>{t("Projetos", "Recent")}</span>{" "}
                <span>{t("recentes", "projects")}</span>
              </h2>
              <p className="secao-sub">
                {t(
                  "Cada case conta o problema, o caminho até a solução e o que mudou em cada versão.",
                  "Each case tells the problem, the path to the solution and what changed in each version.",
                )}
              </p>
              <ul className="pj-lista" ref={lista}>
                {destaques.map((p, i) => (
                  <li key={p.id}>
                    <a
                      className={`pj-item ${i === ativo ? "ativo" : ""}`}
                      href={`#${p.id}`}
                      onClick={abrir(p.id)}
                      onPointerMove={(e) => {
                        // só quando o mouse anda: rolar a página não conta
                        if (e.movementX || e.movementY) setAtivo(i);
                      }}
                      onFocus={() => setAtivo(i)}
                    >
                      <span
                        className={`pj-foto-solta fundo-${p.fundo}`}
                        aria-hidden="true"
                      >
                        {p.capa}
                      </span>
                      <span className="proj-papel">{p.papel}</span>
                      <span className="pj-titulo">
                        {p.titulo} <span aria-hidden="true">→</span>
                      </span>
                      <span className="pj-resumo">{p.resumo}</span>
                      {p.fatos.length > 0 && (
                        <span className="pj-fatos">
                          {p.fatos.map(([v, r], k) => (
                            <span key={k}>
                              <b>{v}</b> {r}
                            </span>
                          ))}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* a pilha repete as capas da lista: é só reforço visual */}
            <a
              ref={pilha}
              className="pj-pilha"
              href={`#${destaques[ativo].id}`}
              onClick={abrir(destaques[ativo].id)}
              tabIndex={-1}
              aria-hidden="true"
            >
              {destaques.map((p, i) => (
                <span
                  key={p.id}
                  className={`pj-foto o${(i - ativo + destaques.length) % destaques.length}`}
                >
                  <span className={`pj-foto-capa fundo-${p.fundo}`}>
                    {p.capa}
                  </span>
                  <span className="pj-legenda">{legendas[p.id]}</span>
                </span>
              ))}
              <img
                loading="lazy"
                className="pj-mao tras"
                src={img("r3/mao-palma.webp")}
                alt=""
              />
              <img
                loading="lazy"
                className="pj-mao frente"
                src={img("r3/mao-palma.webp")}
                alt=""
              />
            </a>
          </div>
          <div className="container">
            <h3 className="outros-titulo">
              {t("Outros projetos", "Other projects")}{" "}
              <img
                loading="lazy"
                className="pj-quebra"
                src={r2("quebra-cabeca")}
                alt=""
                aria-hidden="true"
              />
              <img
                loading="lazy"
                className="pj-amassadas boil"
                src={r2("estrelas-amassadas")}
                alt=""
                aria-hidden="true"
              />
            </h3>
            <ul className="outros-grade">
              {outros.map((o) => {
                const conteudo = (
                  <>
                    <img
                      loading="lazy"
                      src={rc(o.icone)}
                      alt=""
                      aria-hidden="true"
                    />
                    <span>
                      <span className="proj-papel">{o.lugar}</span>
                      <span className="outro-titulo">
                        {o.titulo}
                        {o.href && <span aria-hidden="true"> ↗</span>}
                      </span>
                      <span className="outro-sub">{o.sub}</span>
                    </span>
                  </>
                );
                return (
                  <li key={o.id} data-revela>
                    {o.interno ? (
                      <a
                        className="outro"
                        href={o.interno}
                        onClick={abrir(o.id)}
                      >
                        {conteudo}
                      </a>
                    ) : o.href ? (
                      <a
                        className="outro"
                        href={o.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={abrir(o.id)}
                      >
                        {conteudo}
                        <span className="sr-only">
                          {t(
                            ` (abre o ${o.site} em nova aba)`,
                            ` (opens ${o.site} in a new tab)`,
                          )}
                        </span>
                      </a>
                    ) : (
                      <div className="outro">{conteudo}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- sobre ---------- */}
        <section id="sobre" className="sobre2" aria-labelledby="t-sobre">
          <img
            loading="lazy"
            className="rasgo-topo"
            src={rc("borda-rosa")}
            alt=""
            aria-hidden="true"
          />
          <img
            loading="lazy"
            className="tira-jornal"
            src={img("r3/tira-jornal.webp")}
            alt=""
            aria-hidden="true"
          />
          <div className="sb-palco">
            <h2 id="t-sobre" className="titulo-pincel sb-titulo" data-revela>
              <span>{t("Um pouco", "A little")}</span>
              <span>{t("sobre mim", "about me")}</span>
            </h2>
            <div className="sb-gata" aria-hidden="true">
              <img className="sb-scraps" src={r2("scraps-verdes")} alt="" />
              <img
                loading="lazy"
                className="sb-gata-img"
                src={r2("gata-preta")}
                alt=""
              />
            </div>
            <div className="sb-bilhete" data-revela>
              <Descola
                className="sb-bilhete-x"
                src={img("r3/fita-x.webp")}
                peel={0.45}
              />
              <p>
                {t(
                  "Sempre fui da arte: desenho, toco piano e violão, faço crochê e me apaixono por qualquer coisa de artesanato (e por gatos).",
                  "I’ve always been into art: I draw, play piano and guitar, crochet, and fall in love with anything handmade (and with cats).",
                )}
              </p>
            </div>
            <div className="sb-papel" onClick={balanca}>
              <img
                loading="lazy"
                className="sb-papel-fundo"
                src={img("r3/papel-dobra.webp")}
                alt=""
                aria-hidden="true"
              />
              <img
                loading="lazy"
                className="sb-fita"
                src={r2("fita-verde")}
                alt=""
                aria-hidden="true"
              />
              <div className="sb-texto">
                <p>
                  {t(
                    "Na Ciência da Computação, descobri que tecnologia também é arte: criar algo humano, que as pessoas entendem e que resolve o que elas realmente precisam.",
                    "In Computer Science, I found that technology is art too: making something human, that people understand and that solves what they really need.",
                  )}
                </p>
                <p>
                  {t(
                    "É isso que eu busco em cada interface. Fora da tela, jogo e sou mestra de RPG, com a Mystra e a Maggie no QA felino.",
                    "That’s what I look for in every interface. Off screen, I play games and run RPG campaigns, with Mystra and Maggie on feline QA.",
                  )}
                </p>
              </div>
              <div className="sb-foto-recorte">
                <img
                  className="sb-foto"
                  src={img("sobre/maise-adesivo-rasgo.webp")}
                  alt={t(
                    "Maíse sorrindo, de óculos, roupa preta e bolsa.",
                    "Maíse smiling, wearing glasses, black clothes and a bag.",
                  )}
                  loading="lazy"
                />
              </div>
              <img
                loading="lazy"
                className="sb-canto"
                src={img("r3/canto-nota.webp")}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* ---------- o que eu faço ---------- */}
        <section id="faco" className="filme2" aria-labelledby="t-filme">
          <img
            loading="lazy"
            className="rasgo-topo"
            src={img("r3/rasgo-preto-filme.webp")}
            alt=""
            aria-hidden="true"
          />
          <span
            className="rasgo-topo rasgo-pontos"
            aria-hidden="true"
            style={{
              "--rasgo": `url("${new URL(img("r3/rasgo-preto-filme.webp"), document.baseURI).href}")`,
              "--pontos": `url("${new URL(img("r2/respingos.webp"), document.baseURI).href}")`,
            }}
          />
          <div className="fm-palco">
            <img
              loading="lazy"
              className="fm-fita f1"
              src={img("r3/filme-onda.webp")}
              alt=""
              aria-hidden="true"
            />
            <img
              loading="lazy"
              className="fm-fita f2"
              src={img("r3/filme-onda.webp")}
              alt=""
              aria-hidden="true"
            />
            <img
              loading="lazy"
              className="fm-fita f3"
              src={img("r3/filme-onda.webp")}
              alt=""
              aria-hidden="true"
            />
            <h2
              id="t-filme"
              className="titulo-pincel claro fm-titulo"
              data-revela
            >
              <span>{t("O que", "What")}</span>
              <span className="contorno">{t("eu faço", "I do")}</span>
            </h2>
            <ul className="fm-quadros">
              {habilidades.map((h, i) => (
                <li
                  key={i}
                  className={`fm-quadro q${i}`}
                  data-revela
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <h3 className="barrio">{h.titulo}</h3>
                  <p>{h.texto}</p>
                </li>
              ))}
            </ul>
            <div className="fm-gata" aria-hidden="true">
              <Gata
                className="siames"
                src={img("r3/siames-sem-olhos.webp")}
                olhos={OLHOS_SIAMESA}
              />
              <img
                loading="lazy"
                className="explosao"
                src={img("r3/explosao-hq.webp")}
                alt=""
              />
            </div>
          </div>
        </section>

        {/* ---------- contato ---------- */}
        <section id="contato" className="contato" aria-labelledby="t-contato">
          <img
            loading="lazy"
            className="rasgo-topo"
            src={img("r3/rasgo-creme-rosa.webp")}
            alt=""
            aria-hidden="true"
          />
          <div className="container contato-grade">
            <div className="contato-texto">
              <img
                loading="lazy"
                className="megafone"
                src={img("r3/megafone.webp")}
                alt=""
                aria-hidden="true"
              />
              <h2 id="t-contato" className="titulo-pincel contato-titulo">
                <span>
                  <Sequestro texto={t("Bora trabalhar", "Let’s work")} />
                </span>{" "}
                <span className="com-fita">{t("juntos?", "together?")}</span>
              </h2>
              <p>
                {t(
                  "Gosto de conversar sobre design, código e aquela tela que ninguém entende. Pode mandar um oi.",
                  "I love talking about design, code and that screen nobody understands. Feel free to say hi.",
                )}
              </p>
              <CopiarEmail />
              {/* faixa que passa em loop e para com o mouse ou o foco;
                  a segunda cópia só existe para o loop não ter emenda */}
              <div className="redes-trilho">
                <div className="redes-faixa">
                  {[false, true].map((copia) => (
                    <ul
                      key={String(copia)}
                      className={`redes-icones ${copia ? "redes-copia" : ""}`}
                      aria-hidden={copia || undefined}
                    >
                      {redes.map((r) => (
                        <li key={r.id}>
                          <a
                            className={`rede rede-${r.id}`}
                            href={r.href}
                            // na cópia o link funciona com o mouse, mas fica
                            // fora do Tab e do leitor de tela
                            tabIndex={copia ? -1 : undefined}
                            {...(r.novaAba
                              ? { target: "_blank", rel: "noreferrer" }
                              : {
                                  onClick: () =>
                                    track("resume_downloaded", {
                                      origin: "contato",
                                      language: lang,
                                      version: r.versao,
                                    }),
                                })}
                          >
                            <span
                              className="rede-icone"
                              aria-hidden="true"
                              style={{
                                "--icone": `url("${new URL(img(`icones/${r.icone || r.id}.png`), document.baseURI).href}")`,
                              }}
                            />
                            <span className="rede-nome">{r.nome}</span>
                            {r.detalhe && (
                              <span className="sr-only">{r.detalhe}</span>
                            )}
                            {r.novaAba && (
                              <span className="sr-only">
                                {t(
                                  " (abre em nova aba)",
                                  " (opens in a new tab)",
                                )}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
            <Formulario />
          </div>
        </section>
      </main>

      <footer className="rodape-site">
        <div className="container">
          <img
            loading="lazy"
            className="rodape-logo"
            src={rc("logo")}
            alt=""
            aria-hidden="true"
          />
          <p>
            © {new Date().getFullYear()} Maíse Perini Maya ·{" "}
            {t(
              "Desenhado e programado por mim, em React. Testado pela equipe de QA felina.",
              "Designed and coded by me, in React. Tested by the feline QA team.",
            )}
          </p>
        </div>
      </footer>
    </>
  );
}
