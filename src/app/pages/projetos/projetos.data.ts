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
    nome: 'Vibe Coding',
    descricao: 'Plataforma educacional premium desenvolvida com Angular 18+, focada em performance zoneless, reatividade com Signals e fluxo de trabalho assistido por IA.',
    tecnologias: ['Angular 18+', 'Signals', 'Zoneless', 'IA Assisted', 'TypeScript'],
    github: 'https://github.com/marcosgmrs/vibecoding',
    deploy: 'https://vibecoding.os.eti.br',
    destaque: true
  },
  {
    nome: 'aprenda-angular',
    descricao: 'Aplicação Angular completa, com finalidade educacional, reproduzindo de forma didática minha rotina de estudos.',
    tecnologias: ['Angular 18', 'TypeScript', 'Signals', 'Breadcrumbs'],
    github: 'https://github.com/marcosgmrs/aprenda-angular',
    deploy: 'https://aprenda-angular.os.eti.br',
    destaque: true
  },
  {
    nome: 'meu-app-angular',
    descricao: 'Aplicação Angular completa com autenticação, rotas protegidas por guards, consumo de API REST, formulários reativos e dashboard de perfil com dados reais do GitHub.',
    tecnologias: ['Angular 18', 'TypeScript', 'RxJS', 'GitHub API'],
    github: 'https://github.com/marcosgmrs/estudos-angular',
    deploy: 'https://meu-app-angular.os.eti.br',
    destaque: true
  },
  {
    nome: 'mineralogia',
    descricao: 'Catálogo satírico de minerais comparando propriedades científicas com promessas esotéricas. Inclui quiz interativo e página de detalhe com revelação progressiva.',
    tecnologias: ['Angular 21', 'TypeScript', 'CSS', 'Vercel'],
    github: 'https://github.com/marcosgmrs/mineralogia',
    deploy: 'https://mineralogia.os.eti.br',
    destaque: true
  }
]
