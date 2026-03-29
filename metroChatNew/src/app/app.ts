import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Treni } from './components/treni/treni';
import { Menu } from './components/menu/menu';
import { Listanews } from './components/listanews/listanews';
import { Prova } from './components/prova/prova';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Treni,Menu,Prova],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'metroChatNew';
  persone = [
    { id: 1, nome: 'Mario', cognome: 'Rossi', eta: 30 },
    { id: 2, nome: 'Luigi', cognome: 'Verdi', eta: 25 },
    { id: 3, nome: 'Anna', cognome: 'Bianchi', eta: 28 }
  ]
  
}
