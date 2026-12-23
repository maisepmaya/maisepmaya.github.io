import { useEffect } from "react";

export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll(
      "[data-revela]:not(.visivel), [data-fade]:not(.visivel)",
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visivel"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    // elementos que o React recria depois (ex.: ao trocar o idioma)
    // também precisam ser observados, senão ficam invisíveis
    const mo = new MutationObserver((mudancas) => {
      for (const m of mudancas)
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          const novos = n.matches("[data-revela], [data-fade]")
            ? [n]
            : n.querySelectorAll("[data-revela], [data-fade]");
          novos.forEach((el) => {
            if (!el.classList.contains("visivel")) io.observe(el);
          });
        }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    // loops infinitos (estrela, borboleta, filme...) pausam quando a seção
    // sai da tela: menos coisa se mexendo e menos trabalho para o celular
    const secoes = document.querySelectorAll("main > section, main > div, footer");
    const pausa = new IntersectionObserver((entradas) => {
      for (const e of entradas)
        e.target.classList.toggle("fora-da-tela", !e.isIntersecting);
    });
    secoes.forEach((el) => pausa.observe(el));
    return () => {
      io.disconnect();
      mo.disconnect();
      pausa.disconnect();
      secoes.forEach((el) => el.classList.remove("fora-da-tela"));
    };
  }, [dep]);
}
