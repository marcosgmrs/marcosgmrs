// Gera os registros TXT do currículo no DNS (dig TXT cv.marc.os.eti.br +short)
// a partir de src/app/dados/curriculo.data.ts, a mesma fonte da página e do curl.
// Uso: npm run cv:dns   → copie cada linha para a Cloudflare (ver docs/DNS.md, seção 3)
//
// Regras do DNS: até 255 caracteres por registro e sem acentos (o dig mostra
// "ã" como \195\163). Um assunto por nome, porque a ordem de vários TXT não é garantida.
import { build } from 'esbuild';

const { outputFiles } = await build({
  entryPoints: ['src/app/dados/curriculo.data.ts'],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  write: false,
});
const { CURRICULO: cv } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].text).toString('base64')
);

const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[–—]/g, '-').replace(/·/g, '|');
const curto = (u) => u.replace(/^https?:\/\//, '');

const registros = {
  'cv.marc': `${cv.nome.replace(' Henriques', '')} | ${cv.cargo} | ${cv.local} | Mais: dig TXT {contato,xp,stack,projetos}.cv.marc.os.eti.br +short | Web/PDF: cv.marc.os.eti.br`,
  'contato.cv.marc': [cv.contatos.email, curto(cv.contatos.site), curto(cv.contatos.linkedin), curto(cv.contatos.github)].join(' | '),
  // Da mais recente para a mais antiga, enquanto couber nos 255 caracteres
  'xp.cv.marc': cv.experiencias
    .map((e) => `${e.periodo.replace(/ /g, '')} ${e.cargo}, ${e.onde.split(' · ')[0]}`)
    .reduce((acc, item) => (semAcento([...acc, item].join(' | ')).length <= 255 ? [...acc, item] : acc), [])
    .join(' | '),
  'stack.cv.marc': cv.competencias.slice(0, 3).map((c) => `${c.grupo}: ${c.itens}`).join(' | '),
  'projetos.cv.marc': cv.projetos.map((p) => `${p.nome} ${p.url ? curto(p.url) : ''}`.trim()).join(' | '),
};

let erro = false;
for (const [nome, valor] of Object.entries(registros)) {
  const txt = semAcento(valor);
  const marca = txt.length > 255 ? '  <-- PASSOU DE 255, encurte nos dados' : '';
  if (marca) erro = true;
  console.log(`TXT  ${nome.padEnd(18)} ${txt}  (${txt.length})${marca}`);
}
process.exit(erro ? 1 : 0);
