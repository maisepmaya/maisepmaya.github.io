import { useLang } from "../lib/i18n.jsx";
import "../styles/processo.css";

/*
  Processo do case: como cheguei ao resultado, um passo por vez.
  Cada passo diz o que foi feito, o que apareceu e o que mudou por causa disso.
  children: figura opcional depois dos passos (ex.: comparação entre versões).
*/
export default function CaseProcesso({ intro, passos, children }) {
  const { t } = useLang();
  return (
    <section className="processo" aria-labelledby="t-processo" data-fade>
      <h2 id="t-processo">{t("Como cheguei aqui", "How I got here")}</h2>
      <p className="processo-intro">{t(intro)}</p>
      <ol className="processo-passos">
        {passos.map((p) => (
          <li key={p.t.pt}>
            <h3>{t(p.t)}</h3>
            <dl>
              <div>
                <dt>{t("O que fiz", "What I did")}</dt>
                <dd>{t(p.fiz)}</dd>
              </div>
              <div>
                <dt>{t("O que percebi", "What I noticed")}</dt>
                <dd>{t(p.vi)}</dd>
              </div>
              <div className="processo-mudou">
                <dt>{t("O que mudou", "What changed")}</dt>
                <dd>{t(p.mudou)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}
