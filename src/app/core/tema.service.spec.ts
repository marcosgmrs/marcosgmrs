import { TestBed } from '@angular/core/testing';

import { TemaService } from './tema.service';

describe('TemaService', () => {
  const html = document.documentElement;

  beforeEach(() => {
    localStorage.clear();
    html.setAttribute('data-tema', 'escuro');
    html.setAttribute('data-fonte', 'normal');
    html.setAttribute('data-contraste', 'normal');
  });

  it('começa com o tema que o preferencias.js aplicou', () => {
    const tema = TestBed.inject(TemaService);
    expect(tema.tema()).toBe('escuro');
  });

  it('alterna o tema, aplica no <html> e lembra a escolha', () => {
    const tema = TestBed.inject(TemaService);
    tema.alternarTema();
    TestBed.tick();
    expect(html.getAttribute('data-tema')).toBe('claro');
    expect(localStorage.getItem('marcos.tema')).toBe('claro');
  });

  it('muda o tamanho do texto e o contraste', () => {
    const tema = TestBed.inject(TemaService);
    tema.mudarFonte('grande');
    tema.alternarContraste();
    TestBed.tick();
    expect(html.getAttribute('data-fonte')).toBe('grande');
    expect(html.getAttribute('data-contraste')).toBe('alto');
    expect(localStorage.getItem('marcos.contraste')).toBe('alto');
  });
});
