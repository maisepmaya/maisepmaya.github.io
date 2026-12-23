export const hexToRgb = (h) => {
  const v = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
};

export const rgbToHex = (c) =>
  "#" +
  c
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();

export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export const luminance = (c) => {
  const [r, g, b] = c.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a, b) => {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

export const WHITE = [255, 255, 255];
export const BLACK = [22, 22, 29];

const STEPS = [
  ["50", WHITE, 0.9],
  ["100", WHITE, 0.78],
  ["200", WHITE, 0.58],
  ["300", WHITE, 0.38],
  ["400", WHITE, 0.18],
  ["500", null, 0],
  ["600", BLACK, 0.18],
  ["700", BLACK, 0.36],
  ["800", BLACK, 0.54],
];

export function scale(hex) {
  const base = hexToRgb(hex);
  return Object.fromEntries(
    STEPS.map(([k, alvo, t]) => [k, alvo ? mix(base, alvo, t) : base]),
  );
}

export const bestText = (bg) =>
  contrast(bg, WHITE) >= contrast(bg, BLACK) ? WHITE : BLACK;

// ---- ajustes de contraste para o protótipo (recriação própria) ----
export function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

export function hslToRgb([h, s, l]) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    t = (t + 1) % 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}

const comLuz = (rgb, delta) => {
  const [h, s, l] = rgbToHsl(rgb);
  return hslToRgb([h, s, Math.min(1, Math.max(0, l + delta))]);
};

// Menor mudança de luminosidade que deixa um texto (branco ou escuro) legível sobre a cor.
export function preenchimento(rgb, escuro, alvo = 4.5) {
  for (let passo = 0; passo <= 200; passo++) {
    for (const dir of passo === 0 ? [0] : [1, -1]) {
      const cor = comLuz(rgb, dir * passo * 0.005);
      if (contrast(WHITE_PURO, cor) >= alvo) return { cor, texto: WHITE_PURO };
      if (contrast(escuro, cor) >= alvo) return { cor, texto: escuro };
    }
  }
  return { cor: rgb, texto: escuro };
}

// Versão da cor para texto e links sobre os fundos dados.
export function versaoTexto(rgb, fundos, alvo = 4.5) {
  const ok = (c) => Math.min(...fundos.map((f) => contrast(c, f))) >= alvo;
  if (ok(rgb)) return rgb;
  const claro = fundos.reduce((a, f) => a + luminance(f), 0) / fundos.length >= 0.18;
  for (let passo = 1; passo <= 200; passo++) {
    const cor = comLuz(rgb, (claro ? -1 : 1) * passo * 0.005);
    if (ok(cor)) return cor;
  }
  return claro ? [0, 0, 0] : [255, 255, 255];
}

export const WHITE_PURO = [255, 255, 255];
