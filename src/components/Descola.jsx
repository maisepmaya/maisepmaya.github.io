import { useEffect, useRef } from "react";

/*
  Adesivo que descola: o canto de baixo à direita levanta e mostra o verso
  do papel. Sobe no hover (mouse) ou num toque (celular). É só enfeite:
  fica fora da árvore de acessibilidade e não recebe foco.

  Com o mouse também dá para arrastar: ele levanta, acompanha o cursor e
  cola onde for solto. Dois cliques devolvem ao lugar. No toque não arrasta,
  para não travar a rolagem da página.

  peel: quanto descola, em fração do menor lado (0.2 a 0.6 fica bom).
  solo: reage ao próprio hover; sem solo, só descola com .proj:hover.
*/
export default function Descola({ src, className = "", peel = 0.42, solo = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      el.style.setProperty("--w", `${width.toFixed(1)}px`);
      el.style.setProperty("--h", `${height.toFixed(1)}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toque = solo
    ? (e) => {
        if (e.pointerType !== "mouse") ref.current?.classList.toggle("solta");
      }
    : undefined;

  const pos = useRef({ x: 0, y: 0 });
  const inicio = useRef(null);
  const move = (x, y) => {
    pos.current = { x, y };
    ref.current.style.setProperty("--dx", `${x}px`);
    ref.current.style.setProperty("--dy", `${y}px`);
  };
  const pega = (e) => {
    if (e.pointerType !== "mouse" || e.button) return;
    e.preventDefault();
    ref.current.setPointerCapture(e.pointerId);
    inicio.current = {
      x: e.clientX - pos.current.x,
      y: e.clientY - pos.current.y,
    };
    ref.current.classList.remove("colou");
    ref.current.classList.add("arrastando");
  };
  const arrasta = (e) => {
    const i = inicio.current;
    if (i) move(e.clientX - i.x, e.clientY - i.y);
  };
  const solta = () => {
    if (!inicio.current) return;
    inicio.current = null;
    ref.current.classList.remove("arrastando");
    ref.current.classList.add("colou");
  };
  const arrastavel = solo
    ? {
        onPointerDown: pega,
        onPointerMove: arrasta,
        onLostPointerCapture: solta,
        onDoubleClick: () => move(0, 0),
      }
    : {};

  return (
    <span
      ref={ref}
      className={`descola ${solo ? "solo" : ""} ${className}`}
      style={{ "--peel": peel }}
      aria-hidden="true"
      onPointerUp={toque}
      {...arrastavel}
    >
      <img className="descola-frente" src={src} alt="" draggable="false" />
      <span className="descola-sombra">
        <span className="descola-corte">
          <span
            className="descola-verso"
            style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }}
          />
        </span>
      </span>
    </span>
  );
}
