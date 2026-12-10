import mixpanel from "mixpanel-browser";

const MP_TOKEN = "d8c6dae2de6d3d2494e63d08b441cfc0";

export function iniciarAnalytics() {
  mixpanel.init(MP_TOKEN, {
    debug: import.meta.env.DEV,
    persistence: "localStorage",
    track_pageview: false,
    autocapture: false,
    record_sessions_percent: 100,
    record_heatmap_data: true,
  });
}

export function track(evento, params = {}) {
  window.gtag?.("event", evento, params);
  mixpanel.track(evento, params);
}

export function pageView(rota, titulo) {
  window.gtag?.("event", "page_view", {
    page_title: titulo,
    page_location: window.location.href,
    rota,
  });
  mixpanel.track_pageview({ rota, titulo });
}

export function definirIdioma(idioma) {
  mixpanel.register({ idioma });
}
