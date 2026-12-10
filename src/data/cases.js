export const cases = [
  {
    id: "design-system",
    num: "01",
    rotulo: {
      pt: "01 · design system · white label",
      en: "01 · design system · white label",
    },
    titulo: {
      pt: "Um padrão para todos os sites",
      en: "One standard for every site",
    },
    resumo: {
      pt: "Desenhei e construí os tokens, os 22 componentes e os temas claro e escuro. Cada cliente aplica a própria cor e o sistema inteiro acompanha.",
      en: "I designed and built the tokens, 22 components and light and dark themes. Each client applies their own color and the whole system follows.",
    },
    curto: { pt: "Design System", en: "Design System" },
  },
  {
    id: "construtor-agentes",
    num: "02",
    rotulo: {
      pt: "02 · ia em produto · pesquisa com o suporte",
      en: "02 · ai product · research through support",
    },
    titulo: {
      pt: "Construtor de agentes de IA: montar sem adivinhar",
      en: "AI agent builder: building without guessing",
    },
    resumo: {
      pt: "Redesenhei a tela onde o cliente monta o agente conectando blocos, a partir das dores que chegavam ao suporte, e migrei do dropdown para o arrastar e soltar sem assustar ninguém.",
      en: "I redesigned the screen where clients build an agent by connecting blocks, based on the pain points reaching support, and moved from a dropdown to drag and drop without scaring anyone.",
    },
    curto: { pt: "Construtor de agentes", en: "Agent builder" },
    novo: true,
  },
  {
    id: "kibo",
    num: "03",
    rotulo: {
      pt: "03 · mobile · acessibilidade",
      en: "03 · mobile · accessibility",
    },
    titulo: {
      pt: "Kibo: comunicação para todas as vozes",
      en: "Kibo: communication for every voice",
    },
    resumo: {
      pt: "App de Comunicação Aumentativa e Alternativa com pictogramas que representam quem usa.",
      en: "An Augmentative and Alternative Communication app with pictograms that represent its users.",
    },
    curto: { pt: "Kibo", en: "Kibo" },
  },
  {
    id: "hordamaster",
    num: "04",
    rotulo: {
      pt: "04 · web app · ilustração",
      en: "04 · web app · illustration",
    },
    titulo: {
      pt: "HordaMaster: combate sem papel",
      en: "HordaMaster: paperless combat",
    },
    resumo: {
      pt: "Controle de combate para mestres de RPG, com todas as ilustrações da interface desenhadas por mim.",
      en: "Combat tracking for tabletop RPG game masters, with every interface illustration drawn by me.",
    },
    curto: { pt: "HordaMaster", en: "HordaMaster" },
  },
];

export const porId = (id) => cases.find((c) => c.id === id);

export const vizinhos = (id) => {
  const i = cases.findIndex((c) => c.id === id);
  return { anterior: cases[i - 1], proximo: cases[i + 1] };
};
