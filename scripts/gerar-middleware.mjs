// Gera o /middleware.js da Vercel a partir de src/borda/borda.ts.
//
// Por quê: no runtime Node.js a Vercel NÃO empacota o middleware, só remove os
// tipos. Um `import` de outro arquivo quebra em produção. Então o middleware é
// gerado aqui, já com tudo dentro (inclusive os dados do curso), e vai no commit.
//
// Uso:  npm run middleware            gera o arquivo
//       npm run middleware -- --conferir   falha se o arquivo estiver desatualizado (CI)
import { build } from 'esbuild';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const DESTINO = 'middleware.js';

const { outputFiles } = await build({
  entryPoints: ['src/borda/borda.ts'],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  write: false,
  legalComments: 'none',
});

// O `config` precisa estar escrito literalmente no arquivo: a Vercel lê o matcher sem executar o código
const codigo = `// ARQUIVO GERADO por scripts/gerar-middleware.mjs a partir de src/borda/borda.ts.
// Não edite aqui: mude o .ts e rode \`npm run middleware\`.
//
// Middleware da Vercel: cartão de visita (curl marc.os.eti.br) e currículo (curl cv.marc.os.eti.br).

// runtime Node.js: o "edge" foi descontinuado pela Vercel (mesma correção do portfólio)
export const config = {
  matcher: ['/', '/cv'],
  runtime: 'nodejs',
};

${outputFiles[0].text.replace(/^export \{[^}]*\};\s*$/m, '')}
export default function middleware(request) {
  return responder(request);
}
`;

if (process.argv.includes('--conferir')) {
  const atual = existsSync(DESTINO) ? readFileSync(DESTINO, 'utf-8') : '';
  if (atual !== codigo) {
    console.error(`${DESTINO} está desatualizado. Rode: npm run middleware`);
    process.exit(1);
  }
  console.log(`${DESTINO} está em dia.`);
} else {
  writeFileSync(DESTINO, codigo);
  console.log(`${DESTINO} gerado (${(codigo.length / 1024).toFixed(0)} KB).`);
}
