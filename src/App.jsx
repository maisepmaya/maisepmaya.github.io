import { useEffect } from "react";
import { useHashRoute } from "./lib/useHashRoute.js";
import { useReveal } from "./lib/useReveal.js";
import { useLang } from "./lib/i18n.jsx";
import SkipLink from "./components/SkipLink.jsx";
import Header from "./components/Header.jsx";
import Faiscas from "./components/Faiscas.jsx";
import PainelA11y from "./components/PainelA11y.jsx";
import Home from "./pages/Home.jsx";
import DesignSystem from "./pages/DesignSystem.jsx";
import Kibo from "./pages/Kibo.jsx";
import Hordamaster from "./pages/Hordamaster.jsx";
import Agentes from "./pages/Agentes.jsx";
import { pageView } from "./lib/analytics.js";

const ROUTES = {
  "design-system": {
    Page: DesignSystem,
    title: { pt: "Design System white label", en: "White label Design System" },
  },
  "construtor-agentes": {
    Page: Agentes,
    title: { pt: "Construtor de agentes de IA", en: "AI agent builder" },
  },
  kibo: {
    Page: Kibo,
    title: {
      pt: "Kibo · Comunicação Alternativa",
      en: "Kibo · Alternative Communication",
    },
  },
  hordamaster: {
    Page: Hordamaster,
    title: { pt: "HordaMaster", en: "HordaMaster" },
  },
};

export default function App() {
  const { t } = useLang();
  const page = useHashRoute(ROUTES);
  const rota = ROUTES[page];
  useReveal(page);

  useEffect(() => {
    document.title = rota
      ? `${t(rota.title)} · Maíse Perini Maya`
      : "Maíse Perini Maya · Product Designer UI/UX + Fullstack";
  }, [rota, t]);

  // a descrição para buscadores e prévias de link acompanha o idioma
  useEffect(() => {
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        t(
          "Portfólio de Maíse Perini Maya, Product Designer UI/UX e desenvolvedora fullstack. Design Systems, IA em produto, acessibilidade, front-end e back-end.",
          "Portfolio of Maíse Perini Maya, UI/UX Product Designer and fullstack developer. Design Systems, AI in product, accessibility, front-end and back-end.",
        ),
      );
  }, [t]);

  useEffect(() => {
    pageView(page, document.title);
  }, [page]);
  useEffect(() => {
    document.body.classList.toggle("em-case", Boolean(rota));
  }, [rota]);

  return (
    <>
      <SkipLink />
      <Header caso={Boolean(rota)} />
      {rota ? <rota.Page /> : <Home />}
      <PainelA11y />
      <Faiscas />
    </>
  );
}
