// true quando a pessoa pediu menos movimento, no sistema ou no painel do site
export const calmo = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("a11y-calmo");
