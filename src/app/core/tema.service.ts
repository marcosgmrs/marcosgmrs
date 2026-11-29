import { DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

export type Tema = 'claro' | 'escuro';
export type TamanhoFonte = 'normal' | 'grande' | 'muito-grande';

// Mesmas chaves usadas por public/preferencias.js
const CHAVE_TEMA = 'marcos.tema';
const CHAVE_FONTE = 'marcos.fonte';
const CHAVE_CONTRASTE = 'marcos.contraste';

function ler(chave: string): string | null {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function gravar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    /* navegação privada: só não lembra a preferência */
  }
}

/**
 * Tema claro/escuro, tamanho do texto e alto contraste.
 * Baseado no TemaService da Intranet SEDSODH e no useA11y do OPI-RJ.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly html = inject(DOCUMENT).documentElement;

  // Começa com o que o preferencias.js já aplicou no <html>
  readonly tema = signal<Tema>(this.html.getAttribute('data-tema') === 'claro' ? 'claro' : 'escuro');
  readonly fonte = signal<TamanhoFonte>((this.html.getAttribute('data-fonte') as TamanhoFonte) || 'normal');
  readonly altoContraste = signal(this.html.getAttribute('data-contraste') === 'alto');

  constructor() {
    effect(() => this.html.setAttribute('data-tema', this.tema()));
    effect(() => this.html.setAttribute('data-fonte', this.fonte()));
    effect(() => this.html.setAttribute('data-contraste', this.altoContraste() ? 'alto' : 'normal'));

    // Sem escolha salva, acompanha o tema do sistema operacional
    const sistema = window.matchMedia?.('(prefers-color-scheme: light)');
    sistema?.addEventListener('change', (e) => {
      if (!ler(CHAVE_TEMA)) this.tema.set(e.matches ? 'claro' : 'escuro');
    });
  }

  alternarTema() {
    this.tema.update((t) => (t === 'claro' ? 'escuro' : 'claro'));
    gravar(CHAVE_TEMA, this.tema());
  }

  mudarFonte(tamanho: TamanhoFonte) {
    this.fonte.set(tamanho);
    gravar(CHAVE_FONTE, tamanho);
  }

  alternarContraste() {
    this.altoContraste.update((v) => !v);
    gravar(CHAVE_CONTRASTE, this.altoContraste() ? 'alto' : 'normal');
  }
}
