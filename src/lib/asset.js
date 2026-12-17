export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`;
export const img = (name) => asset(`img/${name}`);

// Dois currículos, cada um nas duas línguas. Para trocar um PDF, basta
// substituir o arquivo em public/assets/docs mantendo o mesmo nome.
export const CURRICULOS = [
  {
    id: "design",
    nome: { pt: "Product Designer", en: "Product Designer" },
    curto: { pt: "CV Design", en: "CV Design" },
    pt: asset("docs/Maise-Perini-Maya-Curriculo-Product-Designer.pdf"),
    en: asset("docs/Maise-Perini-Maya-Resume-Product-Designer.pdf"),
  },
  {
    id: "dev",
    nome: { pt: "Dev Full Stack", en: "Full Stack Dev" },
    curto: { pt: "CV Dev", en: "CV Dev" },
    pt: asset("docs/Maise-Perini-Maya-Curriculo-Full-Stack.pdf"),
    en: asset("docs/Maise-Perini-Maya-Resume-Full-Stack.pdf"),
  },
];
