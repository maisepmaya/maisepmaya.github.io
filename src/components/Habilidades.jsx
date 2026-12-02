import { useLang } from '../lib/i18n.jsx'

const frentes = [
  {
    id: 'design',
    rotulo: { pt: '// design', en: '// design' },
    titulo: { pt: 'Product Design · UX/UI', en: 'Product Design · UX/UI' },
    texto: {
      pt: 'Da pesquisa à interface final: entendo quem usa, testo hipóteses e entrego telas que funcionam para todo mundo.',
      en: 'From research to the final interface: I understand who uses it, test hypotheses and ship screens that work for everyone.',
    },
    grupos: [
      { nome: { pt: 'Pesquisa e estratégia', en: 'Research & strategy' }, itens: ['Discovery', { pt: 'Entrevistas', en: 'Interviews' }, 'Personas', { pt: 'Jornadas', en: 'Journey maps' }, { pt: 'Testes de usabilidade', en: 'Usability testing' }] },
      { nome: { pt: 'Interface', en: 'Interface' }, itens: ['Figma', 'Wireframes', { pt: 'Protótipos', en: 'Prototypes' }, 'Design Systems', 'Design tokens'] },
      { nome: { pt: 'Acessibilidade', en: 'Accessibility' }, itens: ['WCAG 2.1', { pt: 'Design inclusivo', en: 'Inclusive design' }, { pt: 'Leitores de tela', en: 'Screen readers' }, { pt: 'Contraste e foco', en: 'Contrast & focus' }] },
    ],
  },
  {
    id: 'dev',
    rotulo: { pt: '// desenvolvimento', en: '// development' },
    titulo: { pt: 'Full Stack · foco em front-end', en: 'Full Stack · front-end focus' },
    texto: {
      pt: 'Pós-graduada em Desenvolvimento Full Stack. Construo o que desenho, do componente à API e ao banco de dados.',
      en: 'Postgraduate in Full Stack Development. I build what I design, from the component to the API and the database.',
    },
    grupos: [
      { nome: { pt: 'Front-end', en: 'Front-end' }, itens: ['React', 'React Native', 'Vue 3', 'TypeScript', 'JavaScript', { pt: 'HTML e CSS', en: 'HTML & CSS' }, 'Tailwind', 'Vite'] },
      { nome: { pt: 'Back-end', en: 'Back-end' }, itens: ['Node.js', 'AdonisJS', 'APIs REST', 'GraphQL', { pt: 'Microsserviços', en: 'Microservices' }] },
      { nome: { pt: 'Dados e infra', en: 'Data & infra' }, itens: ['PostgreSQL', 'NoSQL', 'Docker', 'CI/CD', { pt: 'Git e GitHub', en: 'Git & GitHub' }] },
    ],
  },
]

export default function Habilidades() {
  const { t } = useLang()
  return (
    <section className="secao habilidades" id="habilidades" aria-labelledby="titulo-habilidades">
      <div className="container">
        <div className="rotulo" data-revela>// {t('o que eu faço', 'what i do')}</div>
        <h2 id="titulo-habilidades"><span className="leve">{t('Design ', 'Design ')}</span>{t('e código', '& code')}</h2>
        <p className="intro">
          {t('Duas frentes que se completam: desenho a experiência e também desenvolvo, então o que vai para produção é o que foi pensado.',
            'Two sides that complete each other: I design the experience and I also build it, so what ships is what was designed.')}
        </p>
        <div className="frentes">
          {frentes.map((f) => (
            <article key={f.id} className={`frente frente-${f.id}`} data-revela>
              <div className="frente-topo">
                <span className="rotulo">{t(f.rotulo)}</span>
                <h3>{t(f.titulo)}</h3>
                <p>{t(f.texto)}</p>
              </div>
              {f.grupos.map((g) => (
                <div key={g.nome.pt} className="grupo">
                  <h4>{t(g.nome)}</h4>
                  <ul>
                    {g.itens.map((i) => { const txt = typeof i === 'string' ? i : t(i); return <li key={txt}>{txt}</li> })}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
