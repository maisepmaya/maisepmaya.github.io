import { useEffect, useRef, useState } from "react";
import CopiarEmail from "../components/CopiarEmail.jsx";
import { img, CURRICULO, RESUME_EN } from "../lib/asset.js";
import { useLang } from "../lib/i18n.jsx";
import { track } from "../lib/analytics.js";
import "../styles/home.css";

const EMAIL = "maisepmaya@gmail.com";
const rc = (n) => img(`recortes/${n}.webp`);
const r2 = (n) => img(`r2/${n}.webp`);
const abrir = (id) => () => track("case_opened", { case: id });
const ad = (cls, src) => (
  <img className={`adesivo boil ${cls}`} src={src} alt="" aria-hidden="true" />
);
const adesivosProj = [
  ad("ad-tachinha", rc("tachinha")),
  <img
    className="ad-mao-aberta"
    src={img("r3/mao-acena.webp")}
    alt=""
    aria-hidden="true"
  />,
  null,
  ad("ad-brilhos", rc("brilhos")),
];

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
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calmo) {
      setTxt(palavras[0]);
      return;
    }
    let i = 0,
      n = 0,
      apagando = false,
      id;
    const passo = () => {
      const p = palavras[i % palavras.length];
      n += apagando ? -1 : 1;
      setTxt(p.slice(0, n));
      let espera = apagando ? 45 : 95;
      if (!apagando && n === p.length) {
        apagando = true;
        espera = 1500;
      } else if (apagando && n === 0) {
        apagando = false;
        i++;
        espera = 350;
      }
      id = setTimeout(passo, espera);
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
    const mover = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--mx",
        ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
      );
      el.style.setProperty(
        "--my",
        ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
      );
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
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
      <img className="cl-estrela-lima boil" src={r2("estrela-lima")} alt="" />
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
  const [status, setStatus] = useState("");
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
    <div className={`fcampo ${erros[nome] ? "com-erro" : ""}`}>
      <label htmlFor={`f-${nome}`}>{rotulo}</label>
      {area ? (
        <textarea
          id={`f-${nome}`}
          name={nome}
          rows="4"
          aria-invalid={!!erros[nome]}
          aria-describedby={erros[nome] ? `e-${nome}` : undefined}
        />
      ) : (
        <input
          id={`f-${nome}`}
          name={nome}
          type={tipo}
          autoComplete={nome === "nome" ? "name" : "email"}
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
  const curriculo = lang === "en" ? RESUME_EN : CURRICULO;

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

  const destaques = [
    {
      id: "design-system",
      titulo: t(
        "Um Design System white label que todo o time adotou",
        "A white label Design System the whole team adopted",
      ),
      papel: t(
        "Design e código · DBX Tecnologia",
        "Design and code · DBX Tecnologia",
      ),
      resumo: t(
        "Os sites tinham visuais e componentes diferentes. Desenhei no Figma e construí em Vue um sistema único: cada cliente troca a cor da marca e o resto acompanha.",
        "The sites had different looks and components. I designed in Figma and built in Vue a single system: each client swaps the brand color and everything follows.",
      ),
      fatos: [
        ["22", t("componentes", "components")],
        ["100%", t("dos devs usando", "of devs using it")],
        [
          "~1 mês → ~5 dias",
          t(
            "para criar uma aplicação nova (estimativa)",
            "to build a new app (estimate)",
          ),
        ],
      ],
      capa: (
        <img
          src={img("ds/example-users-claro.webp")}
          alt={t(
            "Tela de lista de usuários feita só com componentes do Design System.",
            "User list screen built only from Design System components.",
          )}
          loading="lazy"
        />
      ),
      fundo: "rosa",
    },
    {
      id: "construtor-agentes",
      titulo: t(
        "Um construtor de agentes de IA que o cliente monta sozinho",
        "An AI agent builder clients set up on their own",
      ),
      papel: t(
        "UX e front-end · DBX Tecnologia",
        "UX and front-end · DBX Tecnologia",
      ),
      resumo: t(
        "Agrupei as reclamações do suporte, priorizei por impacto e esforço e entreguei em 3 etapas.",
        "I grouped support complaints, prioritized by impact and effort and shipped in 3 stages.",
      ),
      fatos: [
        [
          "~90%",
          t("menos reclamações (estimativa)", "fewer complaints (estimate)"),
        ],
      ],
      capa: <MiniAgentes />,
      fundo: "oliva",
    },
    {
      id: "kibo",
      titulo: t(
        "Kibo: comunicação alternativa em que cada pessoa se reconhece",
        "Kibo: alternative communication where everyone sees themselves",
      ),
      papel: t(
        "Mobile e acessibilidade · TCC",
        "Mobile and accessibility · final project",
      ),
      resumo: t(
        "Pictogramas personalizáveis, ajuste de fonte e contraste e leitura por voz.",
        "Customizable pictograms, adjustable font and contrast, and read-aloud.",
      ),
      fatos: [["10", t("nota no TCC", "final grade")]],
      capa: (
        <img
          src={img("kibo-prancha.png")}
          alt={t(
            "Prancha de comunicação do Kibo, com pictogramas.",
            "Kibo communication board with pictograms.",
          )}
          loading="lazy"
        />
      ),
      fundo: "papel",
    },
    {
      id: "hordamaster",
      titulo: t(
        "HordaMaster: um app para mestres de RPG, com ilustrações minhas",
        "HordaMaster: an app for RPG game masters, with my illustrations",
      ),
      papel: t(
        "UI, ilustração e código · pós PUC-Rio",
        "UI, illustration and code · PUC-Rio",
      ),
      resumo: t(
        "Mobile first, alvos de toque grandes e informação que não depende só da cor.",
        "Mobile first, large touch targets and information that doesn’t rely on color alone.",
      ),
      fatos: [],
      capa: (
        <img
          src={img("horda/home.webp")}
          alt={t("Tela inicial do HordaMaster.", "HordaMaster home screen.")}
          loading="lazy"
        />
      ),
      fundo: "tinta",
    },
  ];
  const outros = [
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
    },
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
            className="rasgo-topo rasgo-pendurado"
            src={img("r3/rasgo-creme-papel.webp")}
            alt=""
            aria-hidden="true"
          />
          <img
            className="pj-jornal"
            src={rc("jornal")}
            alt=""
            aria-hidden="true"
          />
          <img
            className="pj-estrela-rosa boil"
            src={r2("estrela-4-rosa")}
            alt=""
            aria-hidden="true"
          />
          <div className="container">
            <h2 id="t-proj" className="titulo-proj barrio" data-revela>
              <span>{t("Projetos", "Recent")}</span>{" "}
              <span>{t("recentes", "projects")}</span>
            </h2>
            <p className="secao-sub">
              {t(
                "Cada case conta o problema, o que eu considerei, o que escolhi e o que aconteceu depois.",
                "Each case tells the problem, what I considered, what I chose and what happened next.",
              )}
            </p>
            <ul className="proj-grade">
              {destaques.map((p, i) => (
                <li key={p.id} className={`proj proj-${i}`} data-revela>
                  {adesivosProj[i]}
                  {i === 0 && (
                    <>
                      <img
                        className="mao-segura tras"
                        src={img("r3/mao-palma.webp")}
                        alt=""
                        aria-hidden="true"
                      />
                      <img
                        className="mao-segura frente"
                        src={img("r3/mao-palma.webp")}
                        alt=""
                        aria-hidden="true"
                      />
                    </>
                  )}
                  <a
                    className="proj-cartao"
                    href={`#${p.id}`}
                    onClick={abrir(p.id)}
                  >
                    <span
                      className={`proj-capa fundo-${p.fundo}`}
                      aria-hidden="true"
                    >
                      {p.capa}
                    </span>
                    <span className="proj-corpo">
                      <span className="proj-papel">{p.papel}</span>
                      <span className="proj-titulo">{p.titulo}</span>
                      <span className="proj-resumo">{p.resumo}</span>
                      {p.fatos.length > 0 && (
                        <span className="proj-fatos">
                          {p.fatos.map(([v, r]) => (
                            <span key={v}>
                              <b>{v}</b> {r}
                            </span>
                          ))}
                        </span>
                      )}
                      <span className="proj-acao">
                        {t("Ler o case", "Read the case")}{" "}
                        <span aria-hidden="true">→</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="outros-titulo">
              {t("Outros projetos", "Other projects")}{" "}
              <img
                className="pj-quebra"
                src={r2("quebra-cabeca")}
                alt=""
                aria-hidden="true"
              />
              <img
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
                    <img src={rc(o.icone)} alt="" aria-hidden="true" />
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
                    {o.href ? (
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
                            " (abre o itch.io em nova aba)",
                            " (opens itch.io in a new tab)",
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
            className="rasgo-topo"
            src={rc("borda-rosa")}
            alt=""
            aria-hidden="true"
          />
          <span className="sb-rasgo-pontos" aria-hidden="true" />
          <img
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
              <img className="sb-gata-img" src={r2("gata-preta")} alt="" />
            </div>
            <div className="sb-bilhete" data-revela>
              <img
                className="sb-bilhete-x"
                src={img("r3/fita-x.webp")}
                alt=""
                aria-hidden="true"
              />
              <p>
                {t(
                  "Sempre fui da arte: desenho, toco piano e violão, faço crochê e me apaixono por qualquer coisa de artesanato (e por gatos).",
                  "I’ve always been into art: I draw, play piano and guitar, crochet, and fall in love with anything handmade (and with cats).",
                )}
              </p>
            </div>
            <a
              className="botao-preto sb-curriculo"
              href={curriculo}
              onClick={() =>
                track("resume_downloaded", { origin: "sobre", language: lang })
              }
            >
              {t("Baixar currículo (PDF)", "Download résumé (PDF)")}{" "}
              <span aria-hidden="true">↓</span>
            </a>
            <div className="sb-papel" data-revela>
              <img
                className="sb-papel-fundo"
                src={img("r3/papel-dobra.webp")}
                alt=""
                aria-hidden="true"
              />
              <img
                className="sb-fita"
                src={r2("fita-verde")}
                alt=""
                aria-hidden="true"
              />
              <img
                className="sb-carinha"
                src={img("r3/carinha.webp")}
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
                  src={img("sobre/maise-adesivo.webp")}
                  alt={t(
                    "Maíse sorrindo, de óculos, roupa preta e bolsa.",
                    "Maíse smiling, wearing glasses, black clothes and a bag.",
                  )}
                  loading="lazy"
                />
              </div>
              <img
                className="sb-canto"
                src={img("r3/canto-nota.webp")}
                alt=""
                aria-hidden="true"
              />
            </div>
            <img
              className="sb-estrela-verde"
              src={img("r3/estrela-verde-reticula.webp")}
              alt=""
              aria-hidden="true"
            />
            <div className="sb-estrelas" aria-hidden="true">
              {[1, 2, 3, 4, 5, 1, 3, 2, 4].map((n, i) => (
                <img
                  key={i}
                  className={`sb-estrela s${i}`}
                  src={img(`r3/estrela-${n}.webp`)}
                  alt=""
                />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- o que eu faço ---------- */}
        <section id="faco" className="filme2" aria-labelledby="t-filme">
          <img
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
              className="fm-fita f1"
              src={img("r3/filme-onda.webp")}
              alt=""
              aria-hidden="true"
            />
            <img
              className="fm-fita f2"
              src={img("r3/filme-onda.webp")}
              alt=""
              aria-hidden="true"
            />
            <img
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
                  key={h.titulo}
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
              <img className="siames" src={img("r3/siames-hq.webp")} alt="" />
              <img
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
            className="rasgo-topo"
            src={img("r3/rasgo-creme-rosa.webp")}
            alt=""
            aria-hidden="true"
          />
          <div className="container contato-grade">
            <div className="contato-texto">
              <img
                className="megafone"
                src={img("r3/megafone.webp")}
                alt=""
                aria-hidden="true"
              />
              <h2 id="t-contato" className="titulo-pincel contato-titulo">
                <span>{t("Bora trabalhar", "Let’s work")}</span>{" "}
                <span className="com-fita">{t("juntos?", "together?")}</span>
              </h2>
              <p>
                {t(
                  "Estou aberta a vagas de Product Designer UI/UX, de dev fullstack e a projetos em que design e código andam juntos. Pode mandar um oi, um link de vaga ou aquela tela que ninguém entende.",
                  "I’m open to UI/UX Product Designer and fullstack roles, and to projects where design and code go together. Send a hello, a job link, or that screen nobody understands.",
                )}
              </p>
              <CopiarEmail />
              <ul className="redes-icones">
                {[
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
                  { id: "cv", nome: t("Currículo", "Résumé"), href: curriculo },
                ].map((r) => (
                  <li key={r.id}>
                    <a
                      className={`rede rede-${r.id}`}
                      href={r.href}
                      {...(r.novaAba
                        ? { target: "_blank", rel: "noreferrer" }
                        : {
                            onClick: () =>
                              track("resume_downloaded", {
                                origin: "contato",
                                language: lang,
                              }),
                          })}
                    >
                      <span
                        className="rede-icone"
                        aria-hidden="true"
                        style={{
                          "--icone": `url("${new URL(img(`icones/${r.id}.png`), document.baseURI).href}")`,
                        }}
                      />
                      <span className="rede-nome">{r.nome}</span>
                      {r.novaAba && (
                        <span className="sr-only">
                          {t(" (abre em nova aba)", " (opens in a new tab)")}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Formulario />
          </div>
        </section>
      </main>

      <footer className="rodape-site">
        <div className="container">
          <img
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
