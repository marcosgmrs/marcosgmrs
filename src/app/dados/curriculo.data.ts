// =====================================================================
//  Currículo: fonte ÚNICA para três saídas.
//  1. A página web (cv.marc.os.eti.br e marc.os.eti.br/cv), pronta para imprimir/PDF
//  2. O cartão no terminal: curl cv.marc.os.eti.br (src/borda/borda.ts)
//  3. Os registros TXT do DNS: dig TXT cv.marc.os.eti.br (npm run cv:dns gera o texto)
//  Dados puros, sem imports do Angular. Conferidos por curriculo.spec.ts.
// =====================================================================

export interface Experiencia {
  periodo: string;
  cargo: string;
  onde: string;
  /** O que foi feito, em frases curtas. Só fatos confirmados: vazio é melhor que inventado */
  feitos: string[];
}

export interface ProjetoCv {
  nome: string;
  descricao: string;
  stack: string;
  /** Endereço público, quando existe (sistemas internos não têm) */
  url?: string;
}

export const CURRICULO = {
  nome: 'Marcos Henriques Guimarães',
  cargo: 'Desenvolvedor Full-stack · Suporte Técnico',
  local: 'São Gonçalo, RJ · aberto a remoto',
  contatos: {
    email: 'contato@marc.os.eti.br',
    site: 'https://marc.os.eti.br',
    linkedin: 'https://linkedin.com/in/marcosgmrs',
    github: 'https://github.com/marcosgmrs',
  },

  resumo:
    'Desenvolvo sistemas full-stack para o serviço público do Rio de Janeiro, da interface em Angular à API em NestJS ou FastAPI e ao banco PostgreSQL, com Docker e CI. Venho de mais de 15 anos de suporte técnico, infraestrutura e ensino de informática, o que me deu base em redes e Active Directory e a habilidade de explicar tecnologia com clareza. Uso IA no fluxo de trabalho, sempre entendendo e revisando o código que entrego.',

  experiencias: [
    {
      periodo: '2026 – atual',
      cargo: 'Suporte Técnico e Desenvolvedor Full-stack',
      onde: 'SEDSODH-RJ · Secretaria de Estado de Desenvolvimento Social e Direitos Humanos',
      feitos: [
        'Intranet da secretaria (Angular 22, NestJS, PostgreSQL, Docker): login pelo Active Directory com JWT, módulos liberados por grupo do AD, chamados de TI integrados ao GLPI e 17 ferramentas de PDF e imagem que não tiram o arquivo da rede.',
        'Painel de Suporte TI: preparação de máquinas, ativação do Office e instalação de impressoras com um comando de PowerShell; dados sensíveis criptografados no navegador (Web Crypto).',
        'Observatório da Pessoa Idosa (OPI-RJ): portal em React com mapa dos 92 municípios e a OPI API em Python/FastAPI, com coletores agendados no GitHub Actions e snapshots versionados.',
      ],
    },
    {
      periodo: '2023 – 2026',
      cargo: 'Suporte Técnico',
      onde: 'SEPPENRJ · Secretaria de Estado de Polícia Penal',
      feitos: [],
    },
    {
      periodo: '2022 – 2023',
      cargo: 'Instrutor de Sistemas',
      onde: 'Escola Técnica San Marino',
      feitos: [],
    },
    {
      periodo: '2022',
      cargo: 'Instrutor de Informática',
      onde: 'Onyou Cursos',
      feitos: [],
    },
    {
      periodo: '2016',
      cargo: 'Instrutor de Informática Comunitário',
      onde: 'Prefeitura de São Gonçalo',
      feitos: [],
    },
  ] satisfies Experiencia[],

  projetos: [
    {
      nome: 'Full-stack na prática',
      descricao: 'Full-stack para quem sabe HTML, a partir de sistemas em produção, com decisões em formato ADR.',
      stack: 'Angular 22 · Vitest · Vercel',
      url: 'https://fullstack.os.eti.br',
    },
    {
      nome: 'Vibe Coding',
      descricao: 'Material livre sobre criar apps com IA com método; middleware com prévias e curl.',
      stack: 'Angular 22 · Vitest · Vercel',
      url: 'https://vibecoding.os.eti.br',
    },
    {
      nome: 'Aprenda Angular',
      descricao: 'Curso livre de Angular em português, do terminal ao deploy, com 63 aulas.',
      stack: 'Angular 22 · Markdown · Vercel',
      url: 'https://aprenda-angular.os.eti.br',
    },
    {
      nome: 'SIME',
      descricao: 'Monitoramento do envelhecimento para a SEIJES-RJ, com mapa e gráficos.',
      stack: 'Angular · ApexCharts · Python',
      url: 'https://sime.os.eti.br',
    },
  ] satisfies ProjetoCv[],

  competencias: [
    { grupo: 'No dia a dia', itens: 'TypeScript, Angular, RxJS, HTML, CSS, JavaScript, Git' },
    { grupo: 'Back-end e dados', itens: 'NestJS, Python, FastAPI, PostgreSQL, Docker' },
    { grupo: 'Também em projetos', itens: 'React, Vite, Leaflet, PowerShell' },
    { grupo: 'Práticas', itens: 'testes (Vitest), CI no GitHub Actions, acessibilidade WCAG, CSP' },
    { grupo: 'Infraestrutura', itens: 'Windows, Linux, macOS, redes locais, Active Directory' },
  ],

  formacao: [
    { periodo: 'em curso', curso: 'Geografia, com foco em geotecnologias', onde: 'UERJ / FFP' },
    { periodo: '2001 – 2003', curso: 'Técnico em Processamento de Dados', onde: 'Colégio São Gonçalo' },
  ],

  idiomas: [
    { idioma: 'Português', nivel: 'nativo' },
    { idioma: 'Inglês', nivel: 'intermediário' },
    { idioma: 'Espanhol', nivel: 'básico' },
  ],
};
