import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { TamanhoFonte, TemaService } from '../../core/tema.service';

interface OpcaoFonte {
  valor: TamanhoFonte
  rotulo: string
  amostra: number
}

/** Botão com painel de tamanho do texto e alto contraste (inspirado no A11yMenu do OPI-RJ). */
@Component({
  selector: 'app-acessibilidade',
  imports: [],
  templateUrl: './acessibilidade.html',
  styleUrl: './acessibilidade.css'
})
export class Acessibilidade {
  protected readonly tema = inject(TemaService);
  private readonly host = inject(ElementRef<HTMLElement>);

  protected readonly aberto = signal(false);

  protected readonly fontes: OpcaoFonte[] = [
    { valor: 'normal', rotulo: 'Padrão', amostra: 12 },
    { valor: 'grande', rotulo: 'Grande', amostra: 14 },
    { valor: 'muito-grande', rotulo: 'Muito grande', amostra: 16 },
  ]

  protected alternar() {
    this.aberto.update((v) => !v);
  }

  @HostListener('document:click', ['$event'])
  protected fecharAoClicarFora(evento: MouseEvent) {
    if (this.aberto() && !this.host.nativeElement.contains(evento.target as Node)) {
      this.aberto.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected fecharComEsc() {
    this.aberto.set(false);
  }
}
