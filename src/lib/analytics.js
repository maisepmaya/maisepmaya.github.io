import mixpanel from "mixpanel-browser"; // MP

const MP_TOKEN = "d8c6dae2de6d3d2494e63d08b441cfc0"; // MP

export function iniciarAnalytics() {
  // ---------- Mixpanel ---------- // MP
  mixpanel.init(MP_TOKEN, {
    debug: import.meta.env.DEV, // no localhost, mostra cada evento no console
    persistence: "localStorage", // guarda o id anônimo sem cookie
    track_pageview: "track_pageview: false,", // você manda o page view na mão (por causa do #)
    autocapture: false, // só os seus eventos, com nomes claros
    record_sessions_percent: 100, // grava 100% das sessões (Session Replay)
    record_heatmap_data: true, // mapa de calor de cliques
  });
}

export function track(evento, params = {}) {
  window.gtag?.("event", evento, params);
  mixpanel.track(evento, params); // MP
}

export function pageView(rota, titulo) {
  window.gtag?.("event", "page_view", {
    page_title: titulo,
    page_location: window.location.href,
    rota,
  });
  mixpanel.track_pageview({ rota, titulo }); // MP
}

export function definirIdioma(idioma) {
  // MP: superpropriedade
  mixpanel.register({ idioma });
}
