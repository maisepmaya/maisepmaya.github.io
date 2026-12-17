import { useState } from "react";
import { useLang } from "../lib/i18n.jsx";

const EMAIL = "maisepmaya@gmail.com";

export default function CopiarEmail() {
  const { t } = useLang();
  const [aviso, setAviso] = useState("");
  const [carimbo, setCarimbo] = useState(0);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setAviso(t("e-mail copiado ✓", "email copied ✓"));
      // um carimbo novo a cada clique (a key reinicia a animação)
      setCarimbo((n) => n + 1);
    } catch {
      setAviso(
        t(
          "não consegui copiar, mas ele está aqui: ",
          "couldn't copy, but here it is: ",
        ) + EMAIL,
      );
    }
    setTimeout(() => {
      setAviso("");
      setCarimbo(0);
    }, 2600);
  };

  return (
    <div className="email-bloco">
      <button type="button" className="email-grande" onClick={copiar}>
        <span>{EMAIL}</span>
        <span className="email-acao">
          {t("copiar", "copy")}{" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="12" height="12" rx="1" />
            <rect x="9" y="9" width="12" height="12" rx="1" />
          </svg>
          {carimbo > 0 && (
            <span key={carimbo} className="carimbo" aria-hidden="true">
              {t("copiado!", "copied!")}
            </span>
          )}
        </span>
      </button>
      <p
        className={`email-aviso ${carimbo > 0 ? "sr-only" : ""}`}
        aria-live="polite"
      >
        {aviso}
      </p>
    </div>
  );
}
