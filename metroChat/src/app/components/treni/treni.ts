import { CommonModule } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { Metro } from '../model/metro.model';
import { LISTAMETRO } from '../dati/metroremoti';




@Component({
  selector: 'treni',
  imports: [CommonModule],
  templateUrl: './treni.html',
  styleUrl: './treni.css'
})
export class Treni {
  miaclasse:Array<string>;
  /*
  listametro: Metro[]=[];
  
  listametro = [
    {idt:"ASD",linea:"ROSSA",numchatting:2,tempo:0},
    {idt:"ASF",linea:"BLU",numchatting:3,tempo:12000},
    {idt:"ASG",linea:"VERDE",numchatting:1,tempo:6000}
  ];
  */
  listametro: Metro[];
  constructor() {
    this.miaclasse = ["mc","mc1"];
    this.listametro = LISTAMETRO;
    /*
    this.listametro.push(new Metro("ASD", "ROSSA", 2, 0));
    this.listametro.push(new Metro("ASF", "BLU", 3, 12000));
    this.listametro.push(new Metro("ASG", "VERDE", 1, 6000));
    */
   
  }
  
  
}
