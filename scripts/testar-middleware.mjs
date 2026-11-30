// Teste de fumaça do middleware.js: carrega o arquivo como a Vercel carrega
// (módulo ES no Node, sem empacotar nada) e confere as três respostas.
// Uso: node scripts/testar-middleware.mjs   (roda no CI a cada push)
import assert from 'node:assert/strict';
import middleware, { config } from '../middleware.js';

const pedir = (ua, url = 'https://marc.os.eti.br/') =>
  middleware(new Request(url, { headers: { 'user-agent': ua } }));

assert.equal(config.runtime, 'nodejs', 'o runtime "edge" foi descontinuado pela Vercel');

// Navegador: o middleware não responde nada e o Angular segue normalmente
assert.equal(pedir('Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537.36'), undefined);

// curl: cartão em texto, com cores ANSI
const curl = pedir('curl/8.5.0');
assert.equal(curl.status, 200);
assert.match(curl.headers.get('content-type'), /text\/plain/);
const cartao = await curl.text();
assert.match(cartao, /Marcos Guimarães/);
assert.match(cartao, /\x1b\[/, 'o curl deveria receber cores ANSI');

// PowerShell: o mesmo cartão, sem cores (o 5.1 não mostra ANSI)
const ps = await pedir('Mozilla/5.0 (Windows NT; Windows NT 10.0) WindowsPowerShell/5.1').text();
assert.match(ps, /Marcos Guimarães/);
assert.doesNotMatch(ps, /\x1b\[/);

// Currículo: no subdomínio cv. e em /cv
for (const url of ['https://cv.marc.os.eti.br/', 'https://marc.os.eti.br/cv']) {
  const cv = await pedir('curl/8.5.0', url).text();
  assert.match(cv, /EXPERIÊNCIA/, `currículo em ${url}`);
  assert.match(cv, /SEDSODH/);
}
assert.equal(pedir('Mozilla/5.0 Chrome/140', 'https://cv.marc.os.eti.br/'), undefined);

console.log('middleware.js ok: navegador, curl, PowerShell e currículo');
