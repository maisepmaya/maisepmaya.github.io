import { useLang } from "../lib/i18n.jsx";

export default function SkipLink() {
  const { t } = useLang();
  const pular = (e) => {
    e.preventDefault();
    const main = document.getElementById("conteudo");
    main?.focus();
    main?.scrollIntoView();
  };
  return (
    <a className="pular" href="#conteudo" onClick={pular}>
      {t("Pular para o conteúdo", "Skip to content")}
    </a>
  );
}
