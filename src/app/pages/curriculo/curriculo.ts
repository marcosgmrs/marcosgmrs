import { Component } from '@angular/core';
import { CURRICULO } from '../../dados/curriculo.data';

/**
 * Currículo de uma página: em cv.marc.os.eti.br (só ele, sem o menu do portfólio)
 * e em marc.os.eti.br/cv. HTML semântico e texto de verdade, para sistemas de
 * recrutamento (ATS) lerem; "Salvar PDF" usa a impressão do navegador.
 */
@Component({
  selector: 'app-curriculo',
  templateUrl: './curriculo.html',
  styleUrl: './curriculo.css',
})
export class Curriculo {
  protected readonly cv = CURRICULO;

  /** Para exibir sem o https:// */
  protected curto(url: string): string {
    return url.replace(/^https?:\/\//, '');
  }

  protected imprimir() {
    window.print();
  }
}
