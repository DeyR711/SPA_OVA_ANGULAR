import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ejercicio-ova';
  contador = 0;

  nextComponent() {
    if (this.contador < 4) {
      this.contador++;
    } else {  
      this.contador = 0;
    }
  }

  get boton(): string {
    if (this.contador === 0){
      return 'Mostrar Componente 1';
    }

    if (this.contador < 4) {
      return `Mostrar Componente ${this.contador + 1}`;
    }

    return 'Reiniciar';
  }
}
