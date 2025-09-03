import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Contacto } from './paginas/contacto/contacto';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'contacto', component: Contacto }
];
