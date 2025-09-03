import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mi-app');
  //signal('mi-app') 
  //crea un valor reactivo en Angular.

//Se puede leer con title() y actualizar con title.set('nuevo').

//Cuando cambia, Angular actualiza automáticamente la UI que dependa de esa señal.
}
