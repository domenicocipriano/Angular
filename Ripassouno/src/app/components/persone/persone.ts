import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Dettaglio } from "./dettaglio/dettaglio";

@Component({
  selector: 'app-persone',
  imports: [CommonModule, Dettaglio],
  templateUrl: './persone.html',
  styleUrl: './persone.css'
})
export class Persone {
  persone: any; //array di oggetti
  miaclasse: string;
  miaclasseArray: Array<string> = ['mia-classe', 'mia-classedue'];
  miaclassedue: string
  personaselezionata: any;
  constructor() { 
    this.miaclasse = 'mia-classe';
    this.miaclassedue = 'mia-classedue';
    this.miaclasseArray = ['mia-classe']
    this.persone = [  //
      { id:1,nome: 'Mario', cognome: 'Rossi', eta: 36 },
      { id:2,nome: 'Luigi', cognome: 'Verdi', eta: 25 },
      { id:3,nome: 'Anna', cognome: 'Bianchi', eta: 28 }
    ]

    
  }
  dettaglio(id: number) {
    alert('dettaglio persona ' + id);
  }
  mostraDettaglio(persona: any) {
    this.personaselezionata = this.personaselezionata === persona ? null : persona;
  }
  
  


}
