import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import { CURRICULO, RESUME_EN } from "../lib/asset.js";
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

export default function Header({ caso }) {
  const { lang, t } = useLang();
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const f = () => setRolou(scrollY > 12);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`topo ${rolou ? "rolou" : ""}`}>
      <div className="container">
        <Logo />
        <div className="topo-dir">
          {caso ? (
            <a className="voltar" href="#cases">
              ← {t("todos os cases", "all case studies")}
            </a>
          ) : (
            <nav className="menu" aria-label={t("Principal", "Main")}>
              <a
                href="#cases"
                onClick={() => track("nav_clicked", { item: "cases" })}
              >
                {t("cases", "work")}
              </a>
              <a
                href="#sobre"
                onClick={() => track("nav_clicked", { item: "sobre" })}
              >
                {t("sobre", "about")}
              </a>
              <a
                href="#contato"
                onClick={() => track("nav_clicked", { item: "contato" })}
              >
                {t("contato", "contact")}
              </a>
              <a
                href={lang === "en" ? RESUME_EN : CURRICULO}
                onClick={() =>
                  track("resume_downloaded", { origin: "menu", language: lang })
                }
              >
                {t("currículo", "résumé")}
              </a>{" "}
            </nav>
          )}
          <Idioma />
        </div>
      </div>
    </header>
  );
}
