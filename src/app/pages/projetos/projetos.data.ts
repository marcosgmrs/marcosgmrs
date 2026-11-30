export interface Projeto {
  nome: string
  descricao: string
  tecnologias: string[]
  // Repositórios privados não têm link público
  github?: string
  // Sistemas internos (rede da secretaria) não têm endereço público
  deploy?: string
  destaque: boolean
}

export const PROJETOS: Projeto[] = [
  {
    nome: 'Intranet SEDSODH',
    descricao: 'Intranet da Secretaria de Estado de Desenvolvimento Social e Direitos Humanos (RJ): notícias com fluxo editorial, portal de sistemas, 17 ferramentas de PDF/imagem que não tiram o arquivo da rede, chamados de TI integrados ao GLPI e módulos liberados por grupo do Active Directory. Roda em servidor próprio da secretaria, com auditoria e acessibilidade (alto contraste, tamanho de fonte, VLibras).',
    tecnologias: ['Angular 22', 'Signals', 'Zoneless', 'NestJS', 'PostgreSQL', 'Drizzle', 'Docker', 'LDAP/AD', 'GLPI'],
    destaque: true
  },
  {
    nome: 'Painel de Suporte TI',
    descricao: 'Alternativa prática à GPO para os técnicos da SEDSODH: preparação de máquina nova (nome e domínio), ativação guiada do Office, instalação da impressora do setor e correção de clones, cada um com um comando de PowerShell. Dados sensíveis criptografados no navegador (Web Crypto) e acesso restrito à rede da secretaria. Hoje integrado à intranet.',
    tecnologias: ['JavaScript', 'Web Crypto', 'PowerShell', 'Vercel Middleware', 'CSP', 'Nginx'],
    destaque: true
  },
  {
    nome: 'OPI-RJ',
    descricao: 'Portal do Observatório da Pessoa Idosa do Rio de Janeiro. Mapa coroplético dos 92 municípios, painel de indicadores por município, comparador lado a lado, lentes de Demanda × Oferta e Presença do Estado no mapa, dados abertos com export CSV/JSON e foco em acessibilidade — tudo lido ao vivo da OPI API.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'Leaflet', 'SVG Charts', 'Acessibilidade'],
    deploy: 'https://opi-rj.os.eti.br',
    destaque: true
  },
  {
    nome: 'OPI API',
    descricao: 'API REST que consolida, versiona e serve os indicadores da população idosa dos 92 municípios do RJ. Coletores agendados no GitHub Actions (IBGE, CAGED, ISP, TSE…), cache com fallback e snapshots versionados.',
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'GitHub Actions', 'ETL'],
    deploy: 'https://opi-api.os.eti.br',
    destaque: true
  },
  {
    nome: 'SIME',
    descricao: 'Sistema de Informações e Monitoramento sobre o Envelhecimento, desenvolvido para a SEIJES-RJ. Dashboard com mapa interativo e gráficos alimentado por um pipeline de dados em Python que consolida planilhas oficiais.',
    tecnologias: ['Angular 21', 'Signals', 'ApexCharts', 'Leaflet', 'Python'],
    deploy: 'https://sime.os.eti.br',
    destaque: true
  },
  {
    nome: 'Full-stack na prática',
    descricao: 'Estudos livres de full-stack para quem sabe HTML e CSS: do primeiro servidor em Node aos sistemas acima, em 12 módulos e 52 aulas, com um resumo "em uma frase" em cada aula. Fundamentos (HTTP, REST, Git, SQL), as decisões da intranet e da OPI API no formato ADR e tendências de mercado (OpenAPI, Playwright, OpenTelemetry, RAG com pgvector).',
    tecnologias: ['Angular 22', 'Signals', 'Zoneless', 'Vitest', 'Vercel Middleware', 'ADR'],
    github: 'https://github.com/marcosgmrs/fullstack',
    deploy: 'https://fullstack.os.eti.br',
    destaque: true
  },
  {
    nome: 'Vibe Coding',
    descricao: 'Material livre sobre criar apps com IA com método (descrever, gerar, revisar): 8 módulos e 75 aulas. Busca com Ctrl+K, progresso salvo no navegador, prévia das aulas no WhatsApp e LinkedIn e leitura pelo terminal com curl, tudo gerado dos mesmos dados.',
    tecnologias: ['Angular 22', 'Signals', 'Zoneless', 'Vitest', 'Vercel Middleware', 'CSP'],
    github: 'https://github.com/marcosgmrs/vibecoding',
    deploy: 'https://vibecoding.os.eti.br',
    destaque: true
  },
  {
    nome: 'Aprenda Angular',
    descricao: 'Curso livre de Angular em português, do terminal ao deploy: 63 aulas em Markdown, glossário, ferramentas e um simulado de entrevista, sempre com o Angular atual (signals, input(), @if/@for, zoneless).',
    tecnologias: ['Angular 22', 'Signals', 'Markdown', 'Vitest', 'Vercel Middleware'],
    github: 'https://github.com/marcosgmrs/aprenda-angular',
    deploy: 'https://aprenda-angular.os.eti.br',
    destaque: true
  },
  {
    nome: 'Estudos Angular',
    descricao: 'Laboratório onde cada página demonstra uma técnica e diz em qual arquivo ela está: login de estudo com guard e interceptor que nunca vaza token para outra origem, resolver, perfil com dados reais da API do GitHub e o diário das aulas.',
    tecnologias: ['Angular 22', 'Signals', 'Guards', 'Interceptors', 'GitHub API'],
    github: 'https://github.com/marcosgmrs/estudos-angular',
    deploy: 'https://meu-app-angular.os.eti.br',
    destaque: true
  },
  {
    nome: 'Mineralogia',
    descricao: 'Catálogo satírico de minerais: o que a geologia comprova e o que o mercado esotérico vende. Busca no endereço, revelação progressiva acessível e um quiz gerado do próprio catálogo.',
    tecnologias: ['Angular 22', 'Signals', 'linkedSignal', 'Vitest', 'Vercel'],
    github: 'https://github.com/marcosgmrs/mineralogia',
    deploy: 'https://mineralogia.os.eti.br',
    destaque: true
  }
]
