import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Metro } from '../metro/metro';


@Component({
  selector: 'treni',
  standalone: true,
  imports: [CommonModule, Metro],
  templateUrl: './treni.html',
  styleUrls: ['./treni.css']
})
export class Treni {
  //miaclasse:string;
  miaclasse:Array<string>;
  listametro=[
    {idt:"ASD",linea:"Rossa",numchatting:32,tempo:0},
    {idt:"ASF",linea:"Blu",numchatting:3,tempo:12000},
    {idt:"ASG",linea:"Verde",numchatting:1,tempo:6000}
  ]
  now: number;
  trenoselezionato!:Metro;
  constructor() {
    //this.miaclasse = "mc";
    this.miaclasse = ["mc","mc1"];
    this.now = new Date().getTime();
  }
  dettaglio(linea:string) {
    alert("Hai cliccato su: " + linea);
  }
  
 
  
  //isDisabled=true;

  //currentItems="telefono";
  //oggetti=["telefono","pc","tablet"];
  /*
  listaOggetti=[
    {id:1,nome:"Telefono",descrizione:"Telefono cellulare",prezzo:1000},
    {id:2,nome:"PC",descrizione:"Computer portatile",prezzo:1500},
    {id:3,nome:"Tablet",descrizione:"Tablet con penna",prezzo:800}
  ]
  */


}
