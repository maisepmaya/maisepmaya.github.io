import { useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";
import { CURRICULOS } from "../lib/asset.js";
import { useLang } from "../lib/i18n.jsx";
import { track } from "../lib/analytics.js";

function Idioma() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="idioma" role="group" aria-label={t("Idioma", "Language")}>
      <button
        type="button"
        aria-pressed={lang === "pt"}
        onClick={() => setLang("pt")}
        lang="pt-BR"
        aria-label="PT, Português"
      >
        PT
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        lang="en"
        aria-label="EN, English"
      >
        EN
      </button>
    </div>
  );
}

// "currículo" no menu abre uma lista com as duas versões
function MenuCurriculo() {
  const { lang, t } = useLang();
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  // com mouse, abre ao passar por cima; no toque e no teclado, ao clicar
  const porHover = useRef(false);
  const timer = useRef(0);
  const entrar = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    if (!aberto) porHover.current = true;
    setAberto(true);
  };
  const sair = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      porHover.current = false;
      setAberto(false);
    }, 200);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => {
      if (!ref.current?.contains(e.target)) setAberto(false);
    };
    const tecla = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setAberto(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", tecla, true);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", tecla, true);
    };
  }, [aberto]);
  return (
    <div
      className={`cv-menu ${aberto ? "aberto" : ""}`}
      ref={ref}
      onPointerEnter={entrar}
      onPointerLeave={sair}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget)) setAberto(false);
      }}
    >
      <button
        type="button"
        className="cv-menu-botao"
        aria-expanded={aberto}
        aria-controls="cv-opcoes"
        onClick={() => {
          // se o mouse acabou de abrir, o clique não fecha
          if (porHover.current) porHover.current = false;
          else setAberto((v) => !v);
        }}
      >
        {t("currículo", "résumé")}
        <svg className="cv-seta" viewBox="0 0 12 8" aria-hidden="true">
          <path d="M1 1.5 6 6.5 11 1.5" />
        </svg>
      </button>
      <ul id="cv-opcoes" className="cv-opcoes" hidden={!aberto}>
        {CURRICULOS.map((c) => (
          <li key={c.id}>
            <a
              href={c[lang]}
              onClick={() => {
                track("resume_downloaded", {
                  origin: "menu",
                  language: lang,
                  version: c.id,
                });
                setAberto(false);
              }}
            >
              {t(c.nome)}
              <span className="cv-pdf">PDF</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header({ caso }) {
  const { lang, t } = useLang();
  const [rolou, setRolou] = useState(false);
  const [atual, setAtual] = useState("");
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    if (!aberto) return;
    const esc = (e) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);
  useEffect(() => {
    if (caso) return;
    const ids = ["trabalho", "sobre", "faco", "contato"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtual(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [caso]);
  useEffect(() => {
    const f = () => setRolou(scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`topo ${rolou ? "rolou" : ""}`}>
      <div className="container">
        <Logo />
        <div className="topo-dir">
          {caso ? (
            <a className="voltar" href="#trabalho">
              ← {t("todos os cases", "all case studies")}
            </a>
          ) : (
            <>
              <button
                type="button"
                className="menu-botao"
                aria-expanded={aberto}
                aria-controls="menu-principal"
                onClick={() => setAberto((v) => !v)}
              >
                <span className="menu-risco" aria-hidden="true" />
                {aberto ? t("fechar", "close") : "menu"}
              </button>
              <nav
                id="menu-principal"
                className={`menu ${aberto ? "aberto" : ""}`}
                aria-label={t("Principal", "Main")}
                onClick={(e) => {
                  if (e.target.closest("a")) setAberto(false);
                }}
              >
                <a
                  href="#trabalho"
                  aria-current={atual === "trabalho" ? "location" : undefined}
                  onClick={() => track("nav_clicked", { item: "trabalho" })}
                >
                  {t("projetos", "projects")}
                </a>
                <a
                  href="#sobre"
                  aria-current={atual === "sobre" ? "location" : undefined}
                  onClick={() => track("nav_clicked", { item: "sobre" })}
                >
                  {t("sobre", "about")}
                </a>
                <a
                  href="#faco"
                  aria-current={atual === "faco" ? "location" : undefined}
                  onClick={() => track("nav_clicked", { item: "faco" })}
                >
                  {t("o que eu faço", "what I do")}
                </a>
                <a
                  href="#contato"
                  aria-current={atual === "contato" ? "location" : undefined}
                  onClick={() => track("nav_clicked", { item: "contato" })}
                >
                  {t("contato", "contact")}
                </a>
                <MenuCurriculo />
              </nav>
            </>
          )}
          <Idioma />
        </div>
      </div>
    </header>
  );
}
