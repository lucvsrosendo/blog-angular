import { Post } from '../models/post.model';

export const MOCK_POSTS: readonly Post[] = [
  {
    id: 1,
    title: 'Como estruturar componentes Angular para portfolio',
    excerpt:
      'Organize telas, componentes reutilizaveis e servicos para criar uma base facil de evoluir.',
    content: [
      'Uma boa estrutura separa componentes de pagina, componentes de interface e servicos de dominio. Essa divisao ajuda voce a encontrar codigo rapidamente e reduz acoplamento entre responsabilidades.',
      'No Angular moderno, componentes standalone deixam o projeto mais direto: cada componente declara suas dependencias no proprio arquivo, tornando a leitura mais local e previsivel.',
      'Para portfolio, clareza conta tanto quanto funcionalidade. Nomeie arquivos pelo que eles entregam, mantenha templates focados e deixe regras de negocio em servicos.'
    ],
    author: 'Equipe Angular Blog',
    publishedAt: '2026-05-10',
    readingTime: 5,
    category: 'Angular',
    tags: ['standalone', 'componentes', 'clean code'],
    accentClass: 'from-cyan-500 to-emerald-500'
  },
  {
    id: 2,
    title: 'Busca reativa com RxJS e FormControl',
    excerpt:
      'Use streams para transformar o texto digitado em uma lista filtrada sem subscriptions espalhadas.',
    content: [
      'RxJS combina muito bem com formularios porque a entrada do usuario ja nasce como um fluxo de valores. Com valueChanges, debounceTime e distinctUntilChanged, a tela reage sem estado manual desnecessario.',
      'O componente fica responsavel por orquestrar a view, enquanto o servico conhece a regra de filtragem. Essa fronteira facilita testes e evita duplicacao de logica.',
      'O async pipe completa o ciclo: ele assina o observable no template e encerra a assinatura automaticamente quando o componente e destruido.'
    ],
    author: 'Equipe Angular Blog',
    publishedAt: '2026-05-15',
    readingTime: 4,
    category: 'Frontend',
    tags: ['rxjs', 'forms', 'ux'],
    accentClass: 'from-fuchsia-500 to-rose-500'
  },
  {
    id: 3,
    title: 'Service layer: simulando API sem travar a evolucao',
    excerpt:
      'Um servico mock bem desenhado permite trocar dados locais por HTTP real com poucas mudancas.',
    content: [
      'Mesmo usando dados mockados, vale modelar o servico como se ele fosse conversar com uma API. Retornar Observables desde o inicio prepara o projeto para HttpClient depois.',
      'Outra pratica importante e expor metodos com nomes de caso de uso, como getPosts e getPostById. Quem usa o servico nao precisa conhecer detalhes da fonte dos dados.',
      'Quando o projeto crescer, a mesma camada pode receber cache, tratamento de erro e loading states sem espalhar esses detalhes pela interface.'
    ],
    author: 'Equipe Angular Blog',
    publishedAt: '2026-05-18',
    readingTime: 6,
    category: 'Arquitetura',
    tags: ['services', 'api', 'mock'],
    accentClass: 'from-amber-400 to-orange-500'
  },
  {
    id: 4,
    title: 'Tema claro e escuro com estado centralizado',
    excerpt:
      'Veja como um pequeno AppStateService evita props em cascata e melhora a experiencia.',
    content: [
      'Estado global deve ser usado com criterio. Um tema visual e um bom exemplo, porque varias partes da aplicacao dependem da mesma decisao de interface.',
      'Ao centralizar esse estado em um servico, o header pode alternar o tema e o restante do app recebe a mudanca por classe global no documento.',
      'Persistir a escolha no localStorage melhora a sensacao de produto acabado e mostra atencao aos detalhes esperados em uma entrega de portfolio.'
    ],
    author: 'Equipe Angular Blog',
    publishedAt: '2026-05-22',
    readingTime: 3,
    category: 'Frontend',
    tags: ['estado', 'tema', 'tailwind'],
    accentClass: 'from-violet-500 to-sky-500'
  },
  {
    id: 5,
    title: 'Como apresentar projetos Angular em entrevistas',
    excerpt:
      'Transforme uma aplicacao simples em uma conversa tecnica sobre escolhas, trade-offs e qualidade.',
    content: [
      'Um bom projeto de portfolio nao precisa ser enorme. Ele precisa mostrar que voce entende separacao de responsabilidades, fluxo de dados e experiencia de usuario.',
      'Prepare uma narrativa curta: problema, decisao tecnica, resultado e proximos passos. Isso ajuda quem entrevista a enxergar seu raciocinio alem da tela final.',
      'Inclua detalhes como rotas, estados vazios, responsividade e acessibilidade. Sao pequenos sinais de maturidade tecnica.'
    ],
    author: 'Equipe Angular Blog',
    publishedAt: '2026-05-25',
    readingTime: 5,
    category: 'Carreira',
    tags: ['portfolio', 'entrevista', 'boas praticas'],
    accentClass: 'from-lime-500 to-teal-500'
  }
];
