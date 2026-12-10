import { useLang } from "../lib/i18n.jsx";
import { img } from "../lib/asset.js";

export default function Logo() {
  const { t } = useLang();
  return (
    <a className="logo" href="#">
      <img
        src={img("recortes/logo.webp")}
        alt={t("Maíse Maya, página inicial", "Maíse Maya, home page")}
        width="941"
        height="192"
      />
    </a>
  );
}
