// Aplica tema, tamanho do texto e contraste ANTES de a página aparecer,
// para não piscar o tema errado. Fica num arquivo (e não inline no index.html)
// para funcionar com a Content-Security-Policy do vercel.json (script-src 'self').
// As mesmas chaves são lidas e gravadas pelo TemaService (src/app/core/tema.service.ts).
(function () {
  var html = document.documentElement;
  function ler(chave) {
    try { return localStorage.getItem(chave); } catch (e) { return null; }
  }
  var tema = ler('marcos.tema');
  if (tema !== 'claro' && tema !== 'escuro') {
    tema = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro';
  }
  html.setAttribute('data-tema', tema);
  html.setAttribute('data-fonte', ler('marcos.fonte') || 'normal');
  html.setAttribute('data-contraste', ler('marcos.contraste') === 'alto' ? 'alto' : 'normal');
})();
