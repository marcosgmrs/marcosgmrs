// ARQUIVO GERADO por scripts/gerar-middleware.mjs a partir de src/borda/borda.ts.
// Não edite aqui: mude o .ts e rode `npm run middleware`.
//
// Middleware da Vercel: cartão de visita (curl marc.os.eti.br) e currículo (curl cv.marc.os.eti.br).

// runtime Node.js: o "edge" foi descontinuado pela Vercel (mesma correção do portfólio)
export const config = {
  matcher: ['/', '/cv'],
  runtime: 'nodejs',
};

// src/app/dados/curriculo.data.ts
var CURRICULO = {
  nome: "Marcos Henriques Guimar\xE3es",
  cargo: "Desenvolvedor Full-stack \xB7 Suporte T\xE9cnico",
  local: "S\xE3o Gon\xE7alo, RJ \xB7 aberto a remoto",
  contatos: {
    email: "contato@marc.os.eti.br",
    site: "https://marc.os.eti.br",
    linkedin: "https://linkedin.com/in/marcosgmrs",
    github: "https://github.com/marcosgmrs"
  },
  resumo: "Desenvolvo sistemas full-stack para o servi\xE7o p\xFAblico do Rio de Janeiro, da interface em Angular \xE0 API em NestJS ou FastAPI e ao banco PostgreSQL, com Docker e CI. Venho de mais de 15 anos de suporte t\xE9cnico, infraestrutura e ensino de inform\xE1tica, o que me deu base em redes e Active Directory e a habilidade de explicar tecnologia com clareza. Uso IA no fluxo de trabalho, sempre entendendo e revisando o c\xF3digo que entrego.",
  experiencias: [
    {
      periodo: "2026 \u2013 atual",
      cargo: "Suporte T\xE9cnico e Desenvolvedor Full-stack",
      onde: "SEDSODH-RJ \xB7 Secretaria de Estado de Desenvolvimento Social e Direitos Humanos",
      feitos: [
        "Intranet da secretaria (Angular 22, NestJS, PostgreSQL, Docker): login pelo Active Directory com JWT, m\xF3dulos liberados por grupo do AD, chamados de TI integrados ao GLPI e 17 ferramentas de PDF e imagem que n\xE3o tiram o arquivo da rede.",
        "Painel de Suporte TI: prepara\xE7\xE3o de m\xE1quinas, ativa\xE7\xE3o do Office e instala\xE7\xE3o de impressoras com um comando de PowerShell; dados sens\xEDveis criptografados no navegador (Web Crypto).",
        "Observat\xF3rio da Pessoa Idosa (OPI-RJ): portal em React com mapa dos 92 munic\xEDpios e a OPI API em Python/FastAPI, com coletores agendados no GitHub Actions e snapshots versionados."
      ]
    },
    {
      periodo: "2023 \u2013 2026",
      cargo: "Suporte T\xE9cnico",
      onde: "SEPPENRJ \xB7 Secretaria de Estado de Pol\xEDcia Penal",
      feitos: []
    },
    {
      periodo: "2022 \u2013 2023",
      cargo: "Instrutor de Sistemas",
      onde: "Escola T\xE9cnica San Marino",
      feitos: []
    },
    {
      periodo: "2022",
      cargo: "Instrutor de Inform\xE1tica",
      onde: "Onyou Cursos",
      feitos: []
    },
    {
      periodo: "2016",
      cargo: "Instrutor de Inform\xE1tica Comunit\xE1rio",
      onde: "Prefeitura de S\xE3o Gon\xE7alo",
      feitos: []
    }
  ],
  projetos: [
    {
      nome: "Full-stack na pr\xE1tica",
      descricao: "Full-stack para quem sabe HTML, a partir de sistemas em produ\xE7\xE3o, com decis\xF5es em formato ADR.",
      stack: "Angular 22 \xB7 Vitest \xB7 Vercel",
      url: "https://fullstack.os.eti.br"
    },
    {
      nome: "Vibe Coding",
      descricao: "Material livre sobre criar apps com IA com m\xE9todo; middleware com pr\xE9vias e curl.",
      stack: "Angular 22 \xB7 Vitest \xB7 Vercel",
      url: "https://vibecoding.os.eti.br"
    },
    {
      nome: "Aprenda Angular",
      descricao: "Curso livre de Angular em portugu\xEAs, do terminal ao deploy, com 63 aulas.",
      stack: "Angular 22 \xB7 Markdown \xB7 Vercel",
      url: "https://aprenda-angular.os.eti.br"
    },
    {
      nome: "SIME",
      descricao: "Monitoramento do envelhecimento para a SEIJES-RJ, com mapa e gr\xE1ficos.",
      stack: "Angular \xB7 ApexCharts \xB7 Python",
      url: "https://sime.os.eti.br"
    }
  ],
  competencias: [
    { grupo: "No dia a dia", itens: "TypeScript, Angular, RxJS, HTML, CSS, JavaScript, Git" },
    { grupo: "Back-end e dados", itens: "NestJS, Python, FastAPI, PostgreSQL, Docker" },
    { grupo: "Tamb\xE9m em projetos", itens: "React, Vite, Leaflet, PowerShell" },
    { grupo: "Pr\xE1ticas", itens: "testes (Vitest), CI no GitHub Actions, acessibilidade WCAG, CSP" },
    { grupo: "Infraestrutura", itens: "Windows, Linux, macOS, redes locais, Active Directory" }
  ],
  formacao: [
    { periodo: "em curso", curso: "Geografia, com foco em geotecnologias", onde: "UERJ / FFP" },
    { periodo: "2001 \u2013 2003", curso: "T\xE9cnico em Processamento de Dados", onde: "Col\xE9gio S\xE3o Gon\xE7alo" }
  ],
  idiomas: [
    { idioma: "Portugu\xEAs", nivel: "nativo" },
    { idioma: "Ingl\xEAs", nivel: "intermedi\xE1rio" },
    { idioma: "Espanhol", nivel: "b\xE1sico" }
  ]
};

// src/borda/borda.ts
var TERMINAL = /^(curl|wget|httpie|xh)\//i;
var POWERSHELL = /PowerShell\//i;
function pintor(cores) {
  const c = (codigo, texto) => cores ? `\x1B[${codigo}m${texto}\x1B[0m` : texto;
  return {
    ouro: (t) => c("38;2;200;181;96", t),
    forte: (t) => c("1", t),
    fraco: (t) => c("2", t)
  };
}
function cartao(cores) {
  const { ouro, forte, fraco } = pintor(cores);
  const linha = (rotulo, valor) => `   ${fraco(rotulo.padEnd(10))}${valor}`;
  return [
    "",
    `   ${forte("marc")}${ouro(".")}${forte("os")}   ${forte("Marcos Guimar\xE3es")}`,
    `             Desenvolvedor Full-stack ${fraco("\xB7")} servi\xE7o p\xFAblico do RJ`,
    "",
    linha("stack", "Angular \xB7 NestJS \xB7 TypeScript \xB7 PostgreSQL \xB7 Docker"),
    linha("projetos", "Intranet SEDSODH \xB7 OPI-RJ \xB7 OPI API \xB7 SIME"),
    linha("estudos", "fullstack \xB7 vibecoding \xB7 aprenda-angular .os.eti.br"),
    "",
    linha("site", ouro("https://marc.os.eti.br")),
    linha("e-mail", CURRICULO.contatos.email),
    linha("github", CURRICULO.contatos.github),
    linha("linkedin", CURRICULO.contatos.linkedin),
    "",
    linha("curr\xEDculo", "curl cv.marc.os.eti.br"),
    "",
    ""
  ].join("\n");
}
function quebrar(texto, largura, recuo) {
  const linhas = [];
  let atual = "";
  for (const palavra of texto.split(/\s+/)) {
    if ((atual + " " + palavra).trim().length > largura) {
      linhas.push(atual);
      atual = palavra;
    } else {
      atual = (atual + " " + palavra).trim();
    }
  }
  if (atual) linhas.push(atual);
  return linhas.map((l) => recuo + l).join("\n");
}
function curriculoEmTexto(cores) {
  const { ouro, forte, fraco } = pintor(cores);
  const cv = CURRICULO;
  const titulo = (t) => `   ${ouro(t.toUpperCase())}`;
  const L = 72;
  return [
    "",
    `   ${forte(cv.nome)}`,
    `   ${cv.cargo}`,
    `   ${fraco(cv.local)}`,
    `   ${fraco(`${cv.contatos.email}  \xB7  ${cv.contatos.site.replace("https://", "")}`)}`,
    `   ${fraco(`${cv.contatos.linkedin.replace("https://", "")}  \xB7  ${cv.contatos.github.replace("https://", "")}`)}`,
    "",
    quebrar(cv.resumo, L, "   "),
    "",
    titulo("Experi\xEAncia"),
    ...cv.experiencias.flatMap((e) => [
      "",
      `   ${fraco(e.periodo.padEnd(14))}${forte(e.cargo)}`,
      `   ${" ".repeat(14)}${e.onde}`,
      ...e.feitos.map((f) => quebrar(f, L - 18, " ".repeat(19)).replace(/^ {19}/, `${" ".repeat(17)}\u2022 `))
    ]),
    "",
    titulo("Projetos abertos"),
    ...cv.projetos.map((p) => `   ${forte(p.nome.padEnd(24))}${(p.url ?? "").replace("https://", "")}`),
    "",
    titulo("Compet\xEAncias"),
    ...cv.competencias.map((c) => `   ${fraco(c.grupo.padEnd(20))}${c.itens}`),
    "",
    titulo("Forma\xE7\xE3o"),
    ...cv.formacao.map((f) => `   ${fraco(f.periodo.padEnd(14))}${f.curso} \xB7 ${f.onde}`),
    "",
    titulo("Idiomas"),
    `   ${cv.idiomas.map((i) => `${i.idioma} ${fraco(i.nivel)}`).join("  \xB7  ")}`,
    "",
    `   ${fraco("no navegador, pronto para PDF:")} https://cv.marc.os.eti.br`,
    "",
    ""
  ].join("\n");
}
function responder(request) {
  const ua = request.headers.get("user-agent") || "";
  const terminal = TERMINAL.test(ua);
  if (!terminal && !POWERSHELL.test(ua)) return;
  const url = new URL(request.url);
  const querCv = url.hostname.startsWith("cv.") || url.pathname === "/cv";
  return new Response(querCv ? curriculoEmTexto(terminal) : cartao(terminal), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      Vary: "User-Agent"
    }
  });
}

export default function middleware(request) {
  return responder(request);
}
