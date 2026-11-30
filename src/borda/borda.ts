// =====================================================================
//  Lógica do middleware da Vercel. O /middleware.js da raiz é GERADO a partir
//  daqui por `npm run middleware` (no runtime Node.js a Vercel NÃO empacota
//  imports: foi o que derrubou o vibecoding na primeira publicação).
//
//  curl marc.os.eti.br      → cartão de visita
//  curl cv.marc.os.eti.br   → currículo em texto (também em /cv)
//  Navegadores seguem para o Angular normalmente (a função não retorna nada).
// =====================================================================

import { CURRICULO } from '../app/dados/curriculo.data';

// Terminais que entendem cores ANSI
const TERMINAL = /^(curl|wget|httpie|xh)\//i;
// PowerShell (Invoke-WebRequest / irm): texto puro, o 5.1 não mostra cores
const POWERSHELL = /PowerShell\//i;

function pintor(cores: boolean) {
  const c = (codigo: string, texto: string) => (cores ? `\x1b[${codigo}m${texto}\x1b[0m` : texto);
  return {
    ouro: (t: string) => c('38;2;200;181;96', t),
    forte: (t: string) => c('1', t),
    fraco: (t: string) => c('2', t),
  };
}

export function cartao(cores: boolean): string {
  const { ouro, forte, fraco } = pintor(cores);
  const linha = (rotulo: string, valor: string) => `   ${fraco(rotulo.padEnd(10))}${valor}`;
  return [
    '',
    `   ${forte('marc')}${ouro('.')}${forte('os')}   ${forte('Marcos Guimarães')}`,
    `             Desenvolvedor Full-stack ${fraco('·')} serviço público do RJ`,
    '',
    linha('stack', 'Angular · NestJS · TypeScript · PostgreSQL · Docker'),
    linha('projetos', 'Intranet SEDSODH · OPI-RJ · OPI API · SIME'),
    linha('estudos', 'fullstack · vibecoding · aprenda-angular .os.eti.br'),
    '',
    linha('site', ouro('https://marc.os.eti.br')),
    linha('e-mail', CURRICULO.contatos.email),
    linha('github', CURRICULO.contatos.github),
    linha('linkedin', CURRICULO.contatos.linkedin),
    '',
    linha('currículo', 'curl cv.marc.os.eti.br'),
    '',
    '',
  ].join('\n');
}

/** Quebra um parágrafo em linhas de até `largura` caracteres, com recuo */
function quebrar(texto: string, largura: number, recuo: string): string {
  const linhas: string[] = [];
  let atual = '';
  for (const palavra of texto.split(/\s+/)) {
    if ((atual + ' ' + palavra).trim().length > largura) {
      linhas.push(atual);
      atual = palavra;
    } else {
      atual = (atual + ' ' + palavra).trim();
    }
  }
  if (atual) linhas.push(atual);
  return linhas.map((l) => recuo + l).join('\n');
}

export function curriculoEmTexto(cores: boolean): string {
  const { ouro, forte, fraco } = pintor(cores);
  const cv = CURRICULO;
  const titulo = (t: string) => `   ${ouro(t.toUpperCase())}`;
  const L = 72;
  return [
    '',
    `   ${forte(cv.nome)}`,
    `   ${cv.cargo}`,
    `   ${fraco(cv.local)}`,
    `   ${fraco(`${cv.contatos.email}  ·  ${cv.contatos.site.replace('https://', '')}`)}`,
    `   ${fraco(`${cv.contatos.linkedin.replace('https://', '')}  ·  ${cv.contatos.github.replace('https://', '')}`)}`,
    '',
    quebrar(cv.resumo, L, '   '),
    '',
    titulo('Experiência'),
    ...cv.experiencias.flatMap((e) => [
      '',
      `   ${fraco(e.periodo.padEnd(14))}${forte(e.cargo)}`,
      `   ${' '.repeat(14)}${e.onde}`,
      ...e.feitos.map((f) => quebrar(f, L - 18, ' '.repeat(19)).replace(/^ {19}/, `${' '.repeat(17)}• `)),
    ]),
    '',
    titulo('Projetos abertos'),
    ...cv.projetos.map((p) => `   ${forte(p.nome.padEnd(24))}${(p.url ?? '').replace('https://', '')}`),
    '',
    titulo('Competências'),
    ...cv.competencias.map((c) => `   ${fraco(c.grupo.padEnd(20))}${c.itens}`),
    '',
    titulo('Formação'),
    ...cv.formacao.map((f) => `   ${fraco(f.periodo.padEnd(14))}${f.curso} · ${f.onde}`),
    '',
    titulo('Idiomas'),
    `   ${cv.idiomas.map((i) => `${i.idioma} ${fraco(i.nivel)}`).join('  ·  ')}`,
    '',
    `   ${fraco('no navegador, pronto para PDF:')} https://cv.marc.os.eti.br`,
    '',
    '',
  ].join('\n');
}

export function responder(request: Request): Response | undefined {
  const ua = request.headers.get('user-agent') || '';
  const terminal = TERMINAL.test(ua);
  if (!terminal && !POWERSHELL.test(ua)) return; // navegador: segue para o site

  const url = new URL(request.url);
  const querCv = url.hostname.startsWith('cv.') || url.pathname === '/cv';
  return new Response(querCv ? curriculoEmTexto(terminal) : cartao(terminal), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      Vary: 'User-Agent',
    },
  });
}
