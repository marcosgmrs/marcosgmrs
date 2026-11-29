import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { SITE } from './site.config';
import { TemaService } from './core/tema.service';
import { Acessibilidade } from './layout/acessibilidade/acessibilidade';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, Acessibilidade],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  site = SITE
  protected readonly tema = inject(TemaService)

  // Com <base href="/">, um href="#conteudo" levaria para a home; então o foco vai direto pro <main>
  pularParaConteudo(evento: Event) {
    evento.preventDefault()
    document.getElementById('conteudo')?.focus()
  }
}
