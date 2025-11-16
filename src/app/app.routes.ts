import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Equipos } from './components/equipos/equipos';
import { Jugadores } from './components/jugadores/jugadores';
import { DatosEquipoComponent } from './components/datos-equipo/datos-equipo';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'equipos/:idequipo', component: Equipos },
  { path: 'jugadores/:search', component: Jugadores },
  { path: 'equiposdelay/:idequipo', component: DatosEquipoComponent },
];
