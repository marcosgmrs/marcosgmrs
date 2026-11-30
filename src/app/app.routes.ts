import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Projetos } from './pages/projetos/projetos';
import { Habilidades } from './pages/habilidades/habilidades';
import { Sobre } from './pages/sobre/sobre';
import { Contato } from './pages/contato/contato';
import { ehDominioDoCv } from './dados/dominio';

const curriculo = () => import('./pages/curriculo/curriculo').then((m) => m.Curriculo);

export const routes: Routes = [
  // Em cv.marc.os.eti.br, a raiz é o currículo (canMatch escolhe a rota pelo domínio)
  { path: '', canMatch: [() => ehDominioDoCv()], loadComponent: curriculo, title: 'Currículo · Marcos Guimarães' },
  { path: '', component: Home },
  { path: 'cv', loadComponent: curriculo, title: 'Currículo · Marcos Guimarães' },
  { path: 'projetos', component: Projetos },
  { path: 'habilidades', component: Habilidades },
  { path: 'sobre', component: Sobre },
  { path: 'contato', component: Contato }
]
