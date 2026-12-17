// Lista única dos cases: define a ordem da home, a navegação
// "case anterior / próximo case" e o que aparece em cada card.
//
// grupo: "principal" → card grande em "Projetos recentes"
//        "outros"    → item menor em "Outros projetos", com link para o case
// Para mandar um case para "Outros projetos", troque o grupo dele para
// "outros". A ordem desta lista é a ordem em que eles aparecem.
// (Lembrete: o número "case 0X" no topo de cada página ainda é escrito
// à mão em src/pages/<Case>.jsx.)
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
    grupo: "principal",
    card: {
      titulo: {
        pt: "Um Design System white label que todo o time adotou",
        en: "A white label Design System the whole team adopted",
      },
      papel: {
        pt: "Design e código · DBX Tecnologia",
        en: "Design and code · DBX Tecnologia",
      },
      resumo: {
        pt: "Os sites tinham visuais e componentes diferentes. Desenhei no Figma e construí em Vue um sistema único: cada cliente troca a cor da marca e o resto acompanha.",
        en: "The sites had different looks and components. I designed in Figma and built in Vue a single system: each client swaps the brand color and everything follows.",
      },
      // valor e rótulo de cada destaque; "estimativa" vai sempre no rótulo
      fatos: [
        { v: "22", r: { pt: "componentes", en: "components" } },
        { v: "100%", r: { pt: "dos devs usando", en: "of devs using it" } },
        {
          v: { pt: "~1 mês → ~5 dias", en: "~1 month → ~5 days" },
          r: {
            pt: "para criar uma aplicação nova (estimativa)",
            en: "to build a new app (estimate)",
          },
        },
      ],
      fundo: "rosa",
    },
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
    grupo: "principal",
    card: {
      titulo: {
        pt: "Um construtor de agentes de IA que o cliente monta sozinho",
        en: "An AI agent builder clients set up on their own",
      },
      papel: {
        pt: "UX e front-end · DBX Tecnologia",
        en: "UX and front-end · DBX Tecnologia",
      },
      resumo: {
        pt: "Agrupei as reclamações do suporte, priorizei por impacto e esforço e entreguei em 3 etapas.",
        en: "I grouped support complaints, prioritized by impact and effort and shipped in 3 stages.",
      },
      fatos: [
        {
          v: "~90%",
          r: {
            pt: "menos reclamações (estimativa)",
            en: "fewer complaints (estimate)",
          },
        },
      ],
      fundo: "oliva",
    },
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
    grupo: "principal",
    card: {
      titulo: {
        pt: "Kibo: comunicação alternativa em que cada pessoa se reconhece",
        en: "Kibo: alternative communication where everyone sees themselves",
      },
      papel: {
        pt: "Mobile e acessibilidade · TCC",
        en: "Mobile and accessibility · final project",
      },
      resumo: {
        pt: "Pictogramas personalizáveis, ajuste de fonte e contraste e leitura por voz.",
        en: "Customizable pictograms, adjustable font and contrast, and read-aloud.",
      },
      // Sem destaque numérico: ainda não há resultado de teste com usuários.
      // TODO: quando houver (quantas pessoas, o que foi observado, o que
      // mudou), entra aqui e no case.
      fatos: [],
      fundo: "papel",
    },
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
    // Vai para "outros" quando o case novo com teste de usabilidade entrar.
    grupo: "principal",
    card: {
      titulo: {
        pt: "HordaMaster: um app para mestres de RPG, com ilustrações minhas",
        en: "HordaMaster: an app for RPG game masters, with my illustrations",
      },
      papel: {
        pt: "UI, ilustração e código · pós PUC-Rio",
        en: "UI, illustration and code · PUC-Rio",
      },
      resumo: {
        pt: "Mobile first, alvos de toque grandes e informação que não depende só da cor.",
        en: "Mobile first, large touch targets and information that doesn’t rely on color alone.",
      },
      fatos: [],
      fundo: "tinta",
    },
    // como ele aparece quando estiver em "Outros projetos"
    outro: {
      lugar: { pt: "Pós PUC-Rio", en: "PUC-Rio" },
      sub: {
        pt: "App para mestres de RPG, com ilustrações minhas. Mobile first, alvos de toque grandes e informação que não depende só da cor.",
        en: "An app for RPG game masters, with my illustrations. Mobile first, large touch targets and information that doesn’t rely on color alone.",
      },
      icone: "estrela-verde",
    },
  },
];

export const principais = cases.filter((c) => c.grupo === "principal");
export const outrosCases = cases.filter((c) => c.grupo === "outros");

export const porId = (id) => cases.find((c) => c.id === id);

export const vizinhos = (id) => {
  const i = cases.findIndex((c) => c.id === id);
  return { anterior: cases[i - 1], proximo: cases[i + 1] };
};
