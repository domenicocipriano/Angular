import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'listanews',
  imports: [CommonModule],
  templateUrl: './listanews.html',
  styleUrl: './listanews.css'
})
export class Listanews {
  listanews = [
    { id: 1, titolo: 'Notizia 1', descrizione: 'Descrizione della notizia 1', data: new Date() },
    { id: 2, titolo: 'Notizia 2', descrizione: 'Descrizione della notizia 2', data: new Date() },
    { id: 3, titolo: 'Notizia 3', descrizione: 'Descrizione della notizia 3', data: new Date() }
  ];

  constructor() {
    // Inizializzazione o logica aggiuntiva se necessaria
  }

}
