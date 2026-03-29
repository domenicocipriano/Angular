import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Persone } from "./components/persone/persone";

import { CommonModule } from '@angular/common';
import { ClientiApp } from './components/clienti/clienti';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Persone,CommonModule,ClientiApp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Ripassouno';
}
