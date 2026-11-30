import { CURRICULO } from './curriculo.data';
import { ehDominioDoCv } from './dominio';

describe('Currículo', () => {
  it('tem contatos com endereço completo', () => {
    expect(CURRICULO.contatos.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    for (const url of [CURRICULO.contatos.site, CURRICULO.contatos.linkedin, CURRICULO.contatos.github]) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it('experiências preenchidas, da mais recente para a mais antiga', () => {
    const anos = CURRICULO.experiencias.map((e) => Number(e.periodo.match(/\d{4}/)?.[0]));
    expect(anos).toEqual([...anos].sort((a, b) => b - a));
    for (const e of CURRICULO.experiencias) {
      expect(e.cargo.length).toBeGreaterThan(3);
      expect(e.onde.length).toBeGreaterThan(3);
    }
  });

  it('projetos com endereço público usam HTTPS', () => {
    for (const p of CURRICULO.projetos) if (p.url) expect(p.url).toMatch(/^https:\/\//);
  });

  it('reconhece o subdomínio do currículo', () => {
    expect(ehDominioDoCv('cv.marc.os.eti.br')).toBe(true);
    expect(ehDominioDoCv('marc.os.eti.br')).toBe(false);
  });
});
