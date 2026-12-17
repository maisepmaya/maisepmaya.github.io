import { useEffect, useRef } from "react";

/*
  Adesivo que descola: o canto de baixo à direita levanta e mostra o verso
  do papel. Sobe no hover (mouse) ou num toque (celular). É só enfeite:
  fica fora da árvore de acessibilidade e não recebe foco.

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

  return (
    <span
      ref={ref}
      className={`descola ${solo ? "solo" : ""} ${className}`}
      style={{ "--peel": peel }}
      aria-hidden="true"
      onPointerUp={toque}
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
