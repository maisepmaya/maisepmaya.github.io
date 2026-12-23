import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import { calmo } from "../lib/calmo.js";

/*
  A gata acompanha o cursor com os olhos e a cabeça, e responde
  quando alguém clica nela.
  Fica dentro de um bloco aria-hidden: é brincadeira, não informação.

  Os olhos ficam embaixo da foto, que tem os olhos recortados. Cada olho:
    src    imagem do olho
    x, y   centro do buraco, em % da foto
    w, h   tamanho do fundo branco atrás do buraco, em % da foto
    iris   largura do olho, em % da largura do fundo
  passo: até onde a íris anda, em % do próprio tamanho [lado, altura]

  O olho é tratado como uma bola: quando a íris vai para o lado ela também
  achata naquela direção, e o brilho quase não sai do lugar.
*/
const GIRO = 0.66; // seno do giro máximo, uns 41 graus
// Movimento de colagem: o olho pula entre poucas posições, sem deslizar
const RITMO = 110; // ms entre um pulo e outro
const POSICOES = 3; // paradas do centro até cada lado
const encaixa = (v) => Math.round(v * POSICOES) / POSICOES;
const CABECA = 3; // graus que a cabeça vira para cada lado
const PERTO = 80; // px em volta da gata em que a cabeça para e só o olho segue
const DISTANCIA = 90; // px até o olho chegar perto do limite

function useOlhar(ref, ativo, [passoX, passoY]) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !ativo) return;
    // no toque não existe cursor: ela olha para o meio da tela até o 1º toque
    let alvo = matchMedia("(hover: none)").matches
      ? { x: innerWidth / 2, y: innerHeight / 2 }
      : null;
    let espera = 0;
    let ultimo = 0;
    let visivel = false;
    let atual = "";
    const mira = () => {
      if (!alvo || calmo()) return [0, 0];
      const r = el.getBoundingClientRect();
      const dx = alvo.x - (r.left + r.width / 2);
      const dy = alvo.y - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) + DISTANCIA;
      return [dx / d, dy / d];
    };
    // mede o bloco de fora, que não gira junto com a cabeça
    const perto = () => {
      if (!alvo || calmo()) return false;
      const r = el.parentElement.getBoundingClientRect();
      return (
        alvo.x > r.left - PERTO &&
        alvo.x < r.right + PERTO &&
        alvo.y > r.top - PERTO &&
        alvo.y < r.bottom + PERTO
      );
    };
    const olha = () => {
      espera = 0;
      if (!visivel) return;
      const [x, y] = mira().map(encaixa);
      if (`${x},${y}` === atual) return;
      atual = `${x},${y}`;
      ultimo = performance.now();
      const seno = Math.min(1, Math.hypot(x, y)) * GIRO;
      const st = el.style;
      st.setProperty("--olha-x", `${(x * passoX).toFixed(2)}%`);
      st.setProperty("--olha-y", `${(y * passoY).toFixed(2)}%`);
      st.setProperty("--olha-lado", `${Math.atan2(y, x).toFixed(3)}rad`);
      st.setProperty("--olha-achata", Math.sqrt(1 - seno ** 2).toFixed(3));
      if (!perto()) st.rotate = `${(x * CABECA).toFixed(2)}deg`;
    };
    const pede = () => {
      if (!visivel || espera) return;
      const falta = RITMO - (performance.now() - ultimo);
      espera = setTimeout(olha, Math.max(0, falta));
    };
    const segue = (e) => {
      alvo = { x: e.clientX, y: e.clientY };
      pede();
    };
    const naTela = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      pede();
    });
    naTela.observe(el);
    window.addEventListener("pointermove", segue, { passive: true });
    window.addEventListener("pointerdown", segue, { passive: true });
    window.addEventListener("scroll", pede, { passive: true });
    return () => {
      clearTimeout(espera);
      naTela.disconnect();
      window.removeEventListener("pointermove", segue);
      window.removeEventListener("pointerdown", segue);
      window.removeEventListener("scroll", pede);
    };
  }, [ref, ativo, passoX, passoY]);
}

export default function Gata({ className, src, olhos = [], passo = [22, 17] }) {
  const { t } = useLang();
  const [fala, setFala] = useState(null);
  const vez = useRef(0);
  const timer = useRef(0);
  const corpo = useRef(null);
  useOlhar(corpo, olhos.length > 0, passo);
  useEffect(() => () => clearTimeout(timer.current), []);
  const falas = [
    t("miau!", "meow!"),
    t("prrrr", "purrr"),
    t("aprovado!", "approved!"),
  ];
  const responde = () => {
    clearTimeout(timer.current);
    const n = vez.current++;
    setFala({ n, i: n % falas.length });
    timer.current = setTimeout(() => setFala(null), 1600);
  };
  return (
    <span className={`gata ${className}`} onClick={responde}>
      <span className="gata-corpo" ref={corpo}>
        {olhos.map((o) => (
          <span
            key={o.src}
            className="gata-olho"
            style={{
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: `${o.w}%`,
              height: `${o.h}%`,
            }}
          >
            <img
              loading="lazy"
              src={o.src}
              alt=""
              draggable="false"
              style={{ width: `${o.iris}%` }}
            />
            <i className="gata-brilho" />
          </span>
        ))}
        <img
          loading="lazy"
          className="gata-foto"
          src={src}
          alt=""
          draggable="false"
        />
      </span>
      {fala && (
        <span key={fala.n} className="gata-fala barrio">
          {falas[fala.i]}
        </span>
      )}
    </span>
  );
}
