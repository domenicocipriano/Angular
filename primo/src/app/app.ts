import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Listanews } from './components/listanews/listanews';
import { Treni } from './components/treni/treni';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Listanews,Treni],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'primo';
}
