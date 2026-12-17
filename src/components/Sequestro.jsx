import { useEffect, useRef } from "react";

/*
  Letras de carta de sequestro: no hover (ou na primeira vez que aparece,
  no celular) cada letra troca de recorte, uma de cada vez, e depois volta.
  O texto de verdade fica num .sr-only; as letras são só enfeite.
*/
const ESTILOS = 5;
const calmo = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("a11y-calmo");

export default function Sequestro({ texto }) {
  const ref = useRef(null);
  const timers = useRef([]);

  const limpa = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const letras = () => [...(ref.current?.querySelectorAll(".rn") ?? [])];

  const embaralha = () => {
    if (calmo()) return;
    limpa();
    letras().forEach((el, i) => {
      timers.current.push(
        setTimeout(() => {
          let n = 1 + Math.floor(Math.random() * ESTILOS);
          if (`rn-${n}` === el.dataset.v) n = (n % ESTILOS) + 1;
          // umas letras ficam como estão, para parecer colado à mão
          el.dataset.v = Math.random() < 0.22 ? "" : `rn-${n}`;
        }, i * 55),
      );
    });
  };
  const volta = () => {
    limpa();
    letras()
      .reverse()
      .forEach((el, i) =>
        timers.current.push(setTimeout(() => (el.dataset.v = ""), i * 40)),
      );
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(hover: hover)").matches) return limpa;
    if (!("IntersectionObserver" in window)) return limpa;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        embaralha();
        timers.current.push(setTimeout(volta, 1800));
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      limpa();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texto]);

  return (
    <span className="sequestro" onPointerEnter={embaralha} onPointerLeave={volta}>
      <span className="sr-only">{texto}</span>
      <span ref={ref} aria-hidden="true">
        {texto.split(" ").map((palavra, p) => (
          // cada palavra fica inteira: a linha só quebra entre palavras
          <span key={`${texto}-${p}`} className="rn-palavra">
            {p > 0 && " "}
            <span className="rn-junto">
              {[...palavra].map((c, i) => (
                <span key={i} className="rn" data-v="">
                  {c}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
