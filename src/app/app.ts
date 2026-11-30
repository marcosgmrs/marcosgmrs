import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { SITE } from './site.config';
import { TemaService } from './core/tema.service';
import { Acessibilidade } from './layout/acessibilidade/acessibilidade';
import { ehDominioDoCv } from './dados/dominio';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, Acessibilidade],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  site = SITE
  /** Em cv.marc.os.eti.br o site é só o currículo: sem o menu do portfólio */
  protected readonly ehCv = ehDominioDoCv()
  protected readonly tema = inject(TemaService)

  // Com <base href="/">, um href="#conteudo" levaria para a home; então o foco vai direto pro <main>
  pularParaConteudo(evento: Event) {
    evento.preventDefault()
    document.getElementById('conteudo')?.focus()
  }
}
