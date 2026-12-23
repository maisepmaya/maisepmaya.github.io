// O Mixpanel é a maior parte do JavaScript do site. Ele só é baixado depois
// que a página abre; as chamadas feitas antes disso ficam numa fila.
const MP_TOKEN = "d8c6dae2de6d3d2494e63d08b441cfc0";

let mp = null;
const fila = [];

function comMixpanel(fn) {
  if (mp) fn(mp);
  else fila.push(fn);
}

export function iniciarAnalytics() {
  const carregar = () =>
    import("mixpanel-browser")
      .then(({ default: mixpanel }) => {
        mixpanel.init(MP_TOKEN, {
          debug: import.meta.env.DEV,
          persistence: "localStorage",
          track_pageview: false,
          autocapture: false,
          record_sessions_percent: 100,
          record_heatmap_data: true,
        });
        mp = mixpanel;
        fila.splice(0).forEach((fn) => fn(mp));
      })
      // bloqueador de anúncios: o site segue sem as métricas
      .catch(() => {});
  if ("requestIdleCallback" in window)
    requestIdleCallback(carregar, { timeout: 3000 });
  else setTimeout(carregar, 1500);
}

export function track(evento, params = {}) {
  window.gtag?.("event", evento, params);
  comMixpanel((m) => m.track(evento, params));
}

export function pageView(rota, titulo) {
  window.gtag?.("event", "page_view", {
    page_title: titulo,
    page_location: window.location.href,
    rota,
  });
  comMixpanel((m) => m.track_pageview({ rota, titulo }));
}

export function definirIdioma(idioma) {
  comMixpanel((m) => m.register({ idioma }));
}
