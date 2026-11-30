// =====================================================================
//  Cartão de visita para o terminal:  curl marc.os.eti.br
//
//  Middleware da Vercel (roda na borda, antes do site). Mesma ideia do
//  middleware do OPI-RJ: olha o User-Agent e só age para quem interessa.
//  Navegadores seguem para o Angular normalmente (a função não retorna nada).
//
//  Os dados abaixo repetem src/app/site.config.ts e a página de projetos:
//  ao mudar lá, atualize aqui também.
// =====================================================================

// runtime Node.js: o "edge" foi descontinuado pela Vercel.
// O package.json tem "type": "module", então a Vercel carrega este arquivo como está
// (sem converter para CommonJS). Arquivo único de propósito: no runtime Node.js a
// Vercel NÃO empacota imports. Teste: npm run test:middleware (também roda no CI).
export const config = { matcher: '/', runtime: 'nodejs' };

// Terminais que entendem cores ANSI
const TERMINAL = /^(curl|wget|httpie|xh)\//i;
// PowerShell (Invoke-WebRequest / irm): texto puro, o 5.1 não mostra cores
const POWERSHELL = /PowerShell\//i;

function cartao(cores) {
  const c = (codigo, texto) => (cores ? `\x1b[${codigo}m${texto}\x1b[0m` : texto);
  const ouro = (t) => c('38;2;200;181;96', t);
  const forte = (t) => c('1', t);
  const fraco = (t) => c('2', t);
  const linha = (rotulo, valor) => `   ${fraco(rotulo.padEnd(10))}${valor}`;

  return [
    '',
    `   ${forte('marc')}${ouro('.')}${forte('os')}   ${forte('Marcos Guimarães')}`,
    `             Desenvolvedor Full-stack ${fraco('·')} serviço público do RJ`,
    '',
    linha('stack', 'Angular · NestJS · TypeScript · PostgreSQL · Docker'),
    linha('projetos', 'Intranet SEDSODH · OPI-RJ · OPI API · SIME'),
    '',
    linha('site', ouro('https://marc.os.eti.br')),
    linha('e-mail', 'contato@marc.os.eti.br'),
    linha('github', 'https://github.com/marcosgmrs'),
    linha('linkedin', 'https://linkedin.com/in/marcosgmrs'),
    '',
    linha('curioso?', `dig TXT cv.marc.os.eti.br +short`),
    '',
    '',
  ].join('\n');
}

export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';
  const terminal = TERMINAL.test(ua);
  if (!terminal && !POWERSHELL.test(ua)) return; // navegador: segue para o site

  return new Response(cartao(terminal), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'Vary': 'User-Agent',
    },
  });
}
