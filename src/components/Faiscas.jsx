import { useEffect, useRef } from "react";
import { calmo } from "../lib/calmo.js";

/*
  Cada clique de mouse solta três risquinhos de caneta.
  É só enfeite: não captura o clique e não aparece para leitor de tela.
*/
const ANGULOS = [-125, -90, -55];
const VIDA = 480;

export default function Faiscas() {
  const ref = useRef(null);
  useEffect(() => {
    const estoura = (e) => {
      // no celular, encostar o dedo quase sempre é rolar a página
      if (e.pointerType !== "mouse" || e.button || calmo()) return;
      // dentro de um campo a pessoa está escrevendo, não brincando
      if (e.target.closest?.("input, textarea, select")) return;
      const el = document.createElement("span");
      el.className = e.target.closest?.(".sobre2")
        ? "faisca no-rosa"
        : "faisca";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      for (const a of ANGULOS) {
        const r = document.createElement("i");
        r.style.rotate = `${a}deg`;
        el.append(r);
      }
      ref.current?.append(el);
      setTimeout(() => el.remove(), VIDA);
    };
    window.addEventListener("pointerdown", estoura, { passive: true });
    return () => window.removeEventListener("pointerdown", estoura);
  }, []);
  return <div ref={ref} className="faiscas" aria-hidden="true" />;
}
