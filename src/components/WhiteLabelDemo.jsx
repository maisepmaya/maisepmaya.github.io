import { useMemo, useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import {
  hexToRgb,
  rgbToHex,
  contrast,
  preenchimento,
  versaoTexto,
  WHITE_PURO,
} from "../lib/color.js";

// As mesmas 8 cores de exemplo do style guide (só a primária),
// cada uma vestindo uma marca fictícia, como chegaria um cliente.
const PRESETS = [
  { marca: "Prosa", nome: { pt: "Padrão do sistema", en: "System default" }, cor: "#55D0C2" },
  { marca: "Órbita", nome: { pt: "Índigo", en: "Indigo" }, cor: "#6366F1" },
  { marca: "Broto", nome: { pt: "Esmeralda", en: "Emerald" }, cor: "#10B981" },
  { marca: "Brasa", nome: { pt: "Coral", en: "Coral" }, cor: "#FF6B6B" },
  { marca: "Lume", nome: { pt: "Ameixa", en: "Plum" }, cor: "#8B5CF6" },
  { marca: "Barro", nome: { pt: "Terracota", en: "Terracotta" }, cor: "#E07A5F" },
  { marca: "Copa", nome: { pt: "Floresta", en: "Forest" }, cor: "#2F855A" },
  { marca: "Nanquim", nome: { pt: "Grafite", en: "Graphite" }, cor: "#334155" },
];

const TEMAS = {
  claro: {
    fundo: "#EEF1F4", superficie: "#F6F8FA", elevado: "#FFFFFF",
    texto: "#1E293B", suave: "#475569", borda: "#E2E8F0",
  },
  escuro: {
    fundo: "#161C21", superficie: "#1A2127", elevado: "#242E36",
    texto: "#E5EBF2", suave: "#AAB6C5", borda: "rgba(255,255,255,0.08)",
  },
};
const ESCURO = hexToRgb("#1E293B");

export default function WhiteLabelDemo() {
  const { t, lang } = useLang();
  const [cor, setCor] = useState(PRESETS[0].cor);
  const [tema, setTema] = useState("claro");
  const [aviso, setAviso] = useState(true);
  const preset = PRESETS.find((p) => p.cor === cor);
  const marca = preset ? preset.marca : t("Sua marca", "Your brand");
  const num = (v) => (lang === "pt" ? v.toFixed(1).replace(".", ",") : v.toFixed(1));

  const r = useMemo(() => {
    const T = TEMAS[tema];
    const base = hexToRgb(cor);
    const fundos = [T.fundo, T.superficie, T.elevado].map(hexToRgb);
    const p = preenchimento(base, ESCURO);
    const forte = versaoTexto(base, fundos);
    return {
      T,
      fill: rgbToHex(p.cor),
      on: rgbToHex(p.texto),
      onRazao: contrast(p.cor, p.texto),
      fillMudou: rgbToHex(p.cor) !== cor.toUpperCase(),
      forte: rgbToHex(forte),
      forteRazao: Math.min(...fundos.map((f) => contrast(forte, f))),
      forteMudou: rgbToHex(forte) !== cor.toUpperCase(),
      branco: contrast(base, WHITE_PURO),
    };
  }, [cor, tema]);

  const vars = {
    "--fundo": r.T.fundo,
    "--superficie": r.T.elevado,
    "--borda": r.T.borda,
    "--texto-palco": r.T.texto,
    "--texto-suave": r.T.suave,
    "--c500": r.fill,
    "--sobre500": r.on,
    "--c500-texto": r.forte,
  };

  return (
    <div className="demo">
      <div className="demo-controles">
        <label htmlFor="cor">{t("Cor da marca", "Brand color")}</label>
        <input
          id="cor"
          type="color"
          value={cor}
          onChange={(e) => setCor(e.target.value.toUpperCase())}
        />
        <div className="presets" role="group" aria-label={t("Cores de exemplo", "Sample colors")}>
          {PRESETS.map((p) => (
            <button
              key={p.cor}
              type="button"
              aria-label={`${p.marca} · ${t(p.nome)}`}
              title={`${p.marca} · ${t(p.nome)}`}
              aria-pressed={cor === p.cor}
              style={{ background: p.cor }}
              onClick={() => setCor(p.cor)}
            />
          ))}
        </div>
        <div className="tema" role="group" aria-label={t("Tema", "Theme")}>
          {["claro", "escuro"].map((tm) => (
            <button key={tm} type="button" aria-pressed={tema === tm} onClick={() => setTema(tm)}>
              {tm === "claro" ? t("Claro", "Light") : t("Escuro", "Dark")}
            </button>
          ))}
        </div>
      </div>

      <dl className="gerado" aria-live="polite">
        <div>
          <dt>{t("Cor escolhida", "Chosen color")}</dt>
          <dd><i style={{ background: cor }} />{cor}</dd>
          <dd className="gerado-nota"><small className={r.branco >= 4.5 ? "ok" : "ruim"}>
            {t("com texto branco fixo", "with fixed white text")}: {num(r.branco)}:1 {r.branco >= 4.5 ? "✓" : "✗"}
          </small></dd>
        </div>
        <div>
          <dt>{t("Preenchimento", "Fill")}</dt>
          <dd><i style={{ background: r.fill }} />{r.fill}</dd>
          <dd className="gerado-nota"><small className="ok">
            {t("texto", "text")} {r.on === "#FFFFFF" ? t("branco", "white") : t("escuro", "dark")}: {num(r.onRazao)}:1 ✓
            {r.fillMudou ? t(" · tom ajustado", " · shade adjusted") : t(" · sem ajuste", " · no change")}
          </small></dd>
        </div>
        <div>
          <dt>{t("Versão para texto e links", "Text and link version")}</dt>
          <dd><i style={{ background: r.forte }} />{r.forte}</dd>
          <dd className="gerado-nota"><small className="ok">
            {t("sobre os fundos", "on the backgrounds")}: {num(r.forteRazao)}:1 ✓
            {r.forteMudou ? t(" · tom ajustado", " · shade adjusted") : t(" · sem ajuste", " · no change")}
          </small></dd>
        </div>
      </dl>

      <div className="palco" style={vars}>
        <div className="wl-app">
          <div className="wl-topo">
            <span className="wl-logo" aria-hidden="true">{marca.charAt(0)}</span>
            <strong>{marca}</strong>
            <span className="wl-nav" aria-hidden="true">
              <span>{t("Início", "Home")}</span>
              <span className="ativo">{t("Pedidos", "Orders")}</span>
              <span>{t("Clientes", "Clients")}</span>
            </span>
          </div>
          <div className="wl-corpo">
            <div className="cartao">
              <div className="wl-titulo">
                <h3>{t("Novo pedido", "New order")}</h3>
                <span className="wl-selo">{t("Rascunho", "Draft")}</span>
              </div>
              <p>
                {t("Os componentes leem os tokens, não a cor fixa. ", "Components read the tokens, not a fixed color. ")}
                <a href="#t-proximo" onClick={(e) => e.preventDefault()}>{t("Ver detalhes", "See details")}</a>
              </p>
              <div className="wl-progresso" aria-hidden="true"><i /></div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn prim" type="button">{t("Confirmar", "Confirm")}</button>
                <button className="btn sec" type="button">{t("Cancelar", "Cancel")}</button>
              </div>
            </div>
            <div className="cartao">
              <div className="alerta" role="note">
                <span aria-hidden="true">ⓘ</span>
                <span>
                  <b>{t("Tudo certo", "All set")}</b>
                  {t("Seu perfil foi atualizado.", "Your profile was updated.")}
                </span>
              </div>
              <label className="campo">
                {t("Nome do cliente", "Client name")}
                <input type="text" defaultValue={marca} key={marca} />
              </label>
              <button
                type="button"
                role="switch"
                aria-checked={aviso}
                className="wl-chave"
                onClick={() => setAviso(!aviso)}
              >
                <span className="trilho" aria-hidden="true"><i /></span>
                {t("Avisar por e-mail", "Email me updates")}
              </button>
            </div>
          </div>
        </div>
        <div className="wl-compara">
          <div>
            <span className="wl-rot">{t("Cor crua, texto branco fixo", "Raw color, fixed white text")}</span>
            <span
              className="wl-amostra crua"
              style={{ background: cor, color: "#FFFFFF" }}
              data-rotulo={t("Confirmar", "Confirm")}
              role="img"
              aria-label={t("Botão de exemplo com texto branco", "Sample button with white text")}
            />
            <small className={r.branco >= 4.5 ? "ok" : "ruim"}>{num(r.branco)}:1 {r.branco >= 4.5 ? "✓" : "✗"}</small>
          </div>
          <div>
            <span className="wl-rot">{t("Gerado pelo sistema", "Generated by the system")}</span>
            <span className="wl-amostra" style={{ background: r.fill, color: r.on }}>{t("Confirmar", "Confirm")}</span>
            <small className="ok">{num(r.onRazao)}:1 ✓</small>
          </div>
        </div>
      </div>
    </div>
  );
}
